// Keep reminder time independent of whether the calendar panel is mounted.
function createStore(ctx) {
    const subscribers = new Set()
    const getSnapshot = () => state
    const subscribe = fn => { subscribers.add(fn); return () => subscribers.delete(fn) }
    let state = { events: [], alerts: [], now: Date.now(), ready: false, issue: '' }
    let current, clock, retry, stopped = false, revision = '', failures = 0

    function publish(patch) {
        if (stopped) return
        const now = Date.now()
        state = { ...state, ...patch, now, alerts: reminders(patch.events ?? state.events, now) }
        for (const fn of subscribers) fn()
    }
    function tick() {
        clearTimeout(clock)
        if (stopped) return
        publish({})
        clock = setTimeout(tick, 60020 - Date.now() % 60000)
    }
    async function call(endpoint, payload, signal) {
        const result = await ctx.connection.rpc.call('/quiet-calendar', endpoint, payload, signal)
        if (!result.ok) throw new Error(result.error.message)
        return result.value
    }
    function applySnapshot(result) {
        if (result.events) {
            revision = result.revision
            publish({ events: result.events, issue: '', ready: true })
        } else if (state.issue) publish({ issue: '' })
    }
    async function watch() {
        if (stopped) return
        clearTimeout(retry)
        current?.abort()
        const controller = current = new AbortController()
        while (!controller.signal.aborted) {
            try {
                const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(35000)])
                const result = await call('watch', { revision }, signal)
                if (controller.signal.aborted) return
                applySnapshot(result)
                failures = 0
            } catch (error) {
                if (controller.signal.aborted) return
                publish({ issue: error.message })
                retry = setTimeout(watch, Math.min(30000, 1000 * 2 ** failures++))
                return
            }
        }
    }
    async function change(request) {
        const result = await call('change', request, AbortSignal.timeout(15000))
        current?.abort()
        applySnapshot(result)
        watch()
        return result.event
    }
    function resume() {
        if (document.visibilityState === 'hidden') return
        tick()
        watch()
    }
    ctx.effect(() => {
        tick()
        watch()
        window.addEventListener('focus', resume)
        document.addEventListener('visibilitychange', resume)
        return () => {
            stopped = true
            current?.abort()
            clearTimeout(clock)
            clearTimeout(retry)
            window.removeEventListener('focus', resume)
            document.removeEventListener('visibilitychange', resume)
        }
    })
    return { useCalendar: () => useSyncExternalStore(subscribe, getSnapshot), change, refresh: resume }
}
