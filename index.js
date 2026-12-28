import { randomUUID } from 'node:crypto'
import { createCalendar } from './calendar.js'

export const inject = ['tools', 'storage', 'storage.backend.json', 'connection', 'webServer']

// A single outstanding read per open page. Only changes carry calendar data.
export function calendarChannel(calendar) {
    const listeners = new Set()
    let revision = randomUUID()
    const changed = () => {
        revision = randomUUID()
        for (const wake of listeners) wake()
    }
    const unsubscribe = calendar.subscribe(changed)
    function wait(signal) {
        return new Promise(resolve => {
            const timer = setTimeout(wake, 25000)
            function wake() {
                clearTimeout(timer)
                signal.removeEventListener('abort', wake)
                listeners.delete(wake)
                resolve()
            }
            listeners.add(wake)
            signal.addEventListener('abort', wake, { once: true })
            if (signal.aborted) wake()
        })
    }
    async function handle(endpoint, payload, signal, peer) {
        if (peer.principal.kind !== 'owner') return { ok: false, error: { code: 'calendar/access', message: '仅限当前配置的所有者使用', details: {} } }
        try {
            let event
            if (endpoint === 'watch') {
                if (payload.revision === revision) await wait(signal)
                if (signal.aborted || payload.revision === revision) return { ok: true, value: { revision } }
            } else if (endpoint === 'change') {
                event = (await calendar.run(payload, signal)).event
            } else throw new Error('不支持的日历操作')
            const cursor = revision
            const { events } = await calendar.run({ action: 'list' })
            return { ok: true, value: { revision: cursor, events, ...(event && { event }) } }
        } catch (error) {
            return { ok: false, error: { code: 'calendar/request', message: error.message, details: {} } }
        }
    }
    return { handle, dispose() { unsubscribe(); changed() } }
}

export function apply(ctx) {
    const calendar = createCalendar(ctx)
    const channel = calendarChannel(calendar)
    ctx.effect(() => channel.dispose)
    ctx.connection.rpc.handle('/quiet-calendar', channel.handle)
}
