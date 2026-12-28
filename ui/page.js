function createPage(ctx, store, lang) {
    const { t, zh, pretty, relative, lunarText, lunarDay, lunarMonth } = lang
    const { Editor, Detail } = createEditor(lang)
    const toChat = () => ctx.layout.selectPanel(null)
    const header = (title, action) => h('div', { className: 'qc-line qc-section' }, h('h3', null, title), action)

    function dateLabels(date) {
        const { lunar, festivals, term } = almanac(date)
        const lunarLabel = lunar ? `${t('lunar')}${zh() ? '' : ' '}${lunarText(lunar)}` : ''
        const names = [...festivals]
        if (term && term !== '清明') names.push(term)
        return { lunar, lunarLabel, names, festivalCount: festivals.length }
    }
    function Month({ selected, pick, first, day, entries, create, gridRef }) {
        const cells = calendarDays(first)
        const groups = Object.groupBy(entries, item => item.date)
        const move = step => pick(shiftMonth(first, step))
        const [choosing, choose] = useState(false)
        return h('div', { className: 'qc-month' },
            h('div', { className: 'qc-line qc-tools' },
                choosing ? h('input', { type: 'month', value: first.slice(0, 7), min: '1901-01', max: '2099-12', 'aria-label': t('month'), autoFocus: true,
                    onBlur: () => choose(false), onChange: e => { const value = e.target.value; if (value && e.target.validity.valid) pick(value + '-01') } })
                    : btn(t('month'), () => choose(true), 'qc-month-title', pretty(first, { month: 'long', year: 'numeric' })),
                h('div', { className: 'qc-actions' }, actionIcon('prev', t('prev'), () => move(-1), { disabled: first <= '1901-01-01' }),
                    btn(t('today'), () => pick(day), 'qc-outline'), actionIcon('next', t('next'), () => move(1), { disabled: first >= '2099-12-01' }))),
            h('div', { className: 'qc-week' }, listOf(7, i => h('span', { key: i }, pretty(cells[i], { weekday: zh() ? 'narrow' : 'short' })))),
            h('div', { ref: gridRef, className: 'qc-grid', style: { '--qc-weeks': cells.length / 7 } }, cells.map(date => {
                const items = (groups[date] ?? []).toSorted((a, b) => Number(a.done) - Number(b.done)
                    || Number(b.event.kind === 'exam') - Number(a.event.kind === 'exam'))
                const { lunar, lunarLabel, names, festivalCount } = dateLabels(date)
                const other = startOfMonth(date) !== first
                const isToday = day === date
                const hint = [pretty(date, { dateStyle: 'full' }), lunarLabel, ...names, ...items.map(({ event: e }) => [e.time, e.title, e.location].filter(Boolean).join(' '))].filter(Boolean).join('\n')
                return h('button', { type: 'button', key: date, className: 'qc-cell', 'aria-current': isToday ? 'date' : undefined,
                    'aria-pressed': date === selected, 'data-fade': other, title: hint, 'aria-label': hint,
                    onClick: () => pick(date), onDoubleClick: () => create({ date }),
                    onKeyDown: e => {
                        const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key]
                        if (!step) return
                        e.preventDefault()
                        const next = addDays(date, step)
                        const grid = e.currentTarget.parentElement
                        pick(next)
                        requestAnimationFrame(() => grid.querySelector('[aria-pressed=true]')?.focus())
                    }, tabIndex: date === selected ? 0 : -1 },
                    h('span', { className: 'qc-number' }, h('b', null, Number(date.slice(-2))),
                        lunar && h('small', null, lunar.day === 1 ? (lunar.leap ? (zh() ? '闰' : 'L') : '') + lunarMonth(lunar.month) : lunarDay(lunar.day))),
                    names.length > 0 && h('span', { className: 'qc-festival' }, names.map((name, i) =>
                        h('span', { key: name, 'data-festive': i < festivalCount }, name))),
                    h('span', { className: 'qc-strips' }, items.slice(0, items.length > 2 ? 1 : 2).map(({ event, done }) =>
                        h('span', { key: event.id, style: color(event.kind), 'data-done': done }, event.title)), items.length > 2 && h('small', null, '+', items.length - 1)),
                    h('span', { className: 'qc-dots' }, ...items.filter(x => !x.done).slice(0, 4).map(x => dot(x.event.kind))))
            })),
            h('div', { className: 'qc-legend' }, Object.keys(DEFAULTS).map(k => h('span', { key: k }, dot(k), t(k)))))
    }

    function CalendarPage() {
        const { events, alerts, now, ready, issue } = store.useCalendar()
        const gridRef = useRef(null)
        const day = today(now)
        const [chosen, choose] = useState(null)
        const selected = chosen ?? day
        const first = startOfMonth(selected)
        const [view, setView] = useState('month')
        const [query, search] = useState('')
        const [modal, setModal] = useState(null)
        const [busy, setBusy] = useState(false)
        const [error, setError] = useState('')
        const [notice, setNotice] = useState('')
        const [limit, setLimit] = useState(8)
        const needle = query.trim().toLowerCase()
        const pick = date => { choose(date === day ? null : date); setLimit(8) }
        const open = next => { if (!busy) { setError(''); setModal(next) } }
        const edit = draft => open({ draft })
        const close = () => open(null)
        const add = () => edit(view === 'days' ? { date: day, kind: 'birthday', repeat: 'yearly' } : { date: selected })
        const show = item => open({ item })
        const entries = useMemo(() => {
            const cells = calendarDays(first)
            return occurrences(events, cells[0], cells.at(-1))
        }, [events, first])
        const coming = useMemo(() => occurrences(events, day, addDays(day, 366)).filter(x => !x.done), [events, day])
        const examList = coming.filter(x => x.event.kind === 'exam' && expiresAt(x) > now)
        const todayList = entries.filter(x => x.date === selected)
        const matches = useMemo(() => upcomingDates(events.filter(e => needle ? [e.title, e.notes, e.location, e.date].some(v => v.toLowerCase().includes(needle)) : e.kind === 'birthday' || e.repeat === 'yearly'), day), [needle, events, day])
        const alertKeys = new Set(alerts.map(keyFor))
        const nextList = coming.filter(x => x.date !== selected && expiresAt(x) > now && !alertKeys.has(keyFor(x)))
        const selectedEvent = modal?.item && events.find(e => e.id === modal.item.event.id)
        const current = selectedEvent && occurrences([selectedEvent], modal.item.date, modal.item.date)[0]
        useEffect(() => { if (modal?.item && !current) setModal(null) }, [current, modal])
        useEffect(() => {
            if (!notice) return
            const timer = setTimeout(() => setNotice(''), 2400)
            return () => clearTimeout(timer)
        }, [notice])
        async function save(request) {
            if (busy) return
            setBusy(true)
            setError('')
            try {
                const event = await store.change(request)
                if (request.event && view === 'month') {
                    if (!request.id || !occurrences([event], selected, selected).length) pick(upcomingDates([event], day)[0]?.date ?? event.date)
                    search('')
                }
                setModal(null)
                setNotice(t(({ delete: 'deleted', complete: 'done', reopen: 'restored', ack: 'acked' })[request.action] ?? 'saved'))
            } catch (err) { setError(err.message) } finally { setBusy(false) }
        }
        function row(item, mode = '') {
            const { event: e, date, done } = item
            const delta = daysBetween(day, date)
            const active = alertKeys.has(keyFor(item))
            const when = mode === 'day' ? '' : Math.abs(delta) < 2 ? relative(delta) : pretty(date, date.slice(0, 4) !== day.slice(0, 4) ? { dateStyle: 'medium' } : undefined)
            const subtitle = [when, timeFor(e, t), e.location, e.lunar && t('lunar') + ' ' + lunarText(e.lunar)].filter(Boolean)
            const detail = mode === 'special' && delta >= 0 ? relative(delta) : active && icon('bell', 14)
            const conflict = conflictFor(item, mode === 'day' ? entries : coming)
            return h('div', { className: 'qc-row', key: keyFor(item), style: color(e.kind), 'data-done': done },
                h('button', { type: 'button', onClick: () => show(item), className: 'qc-row-main' },
                    h('span', { className: 'qc-stem' }), h('span', { className: 'qc-row-body' },
                        h('strong', null, e.title), h('small', null, subtitle.join(' · ')),
                        e.kind === 'exam' && e.notes && h('small', null, e.notes),
                        conflict && h('small', { className: 'qc-error' }, t('conflict'))),
                    mode !== 'alarm' && h('span', { className: 'qc-count' }, done ? icon('check') : detail)),
                mode === 'alarm' && btn(t('ack'), () => save({ action: 'ack', id: e.id, date }), 'qc-text', undefined, { disabled: busy, title: t('readHint') }))
        }
        const empty = (title, hint, action) => h('div', { className: 'qc-empty' }, icon(view === 'days' ? 'heart' : 'calendar', 28),
            h('strong', null, title), hint && h('p', null, hint), action)
        const chat = btn(t('inChat'), toChat, 'qc-text', h(React.Fragment, null, icon('chat'), t('inChat')))
        const selectedInfo = dateLabels(selected)
        const chosenTitle = [selected === day && t('today'), pretty(selected, { month: 'short', day: 'numeric', weekday: 'short' })].filter(Boolean).join(' · ')
        const listView = needle || view === 'days'
        return h('div', { className: 'qc-page qc-theme' }, h('style', null, styles),
            h('div', { className: 'qc-sheet' },
                h('header', { className: 'qc-line' },
                    h('div', { className: 'qc-actions' }, h('h1', null, t('calendar')), h('div', { className: 'qc-switch' }, ['month', 'days'].map(v =>
                        btn(t(v), () => { setView(v); search('') }, '', t(v), { key: v, 'aria-pressed': v === view && !needle })))),
                    h('div', { className: 'qc-actions' }, h('div', { className: 'qc-search' }, icon('search'), h('input', { type: 'search', 'aria-label': t('search'), placeholder: t('search'), value: query, onChange: e => search(e.target.value) })),
                        btn(t(view === 'days' ? 'addBirthday' : 'add'), add, 'qc-primary', h(React.Fragment, null, icon('add'), t(view === 'days' ? 'addBirthday' : 'add')), { disabled: !ready }))),
                issue && h('div', { className: 'qc-error qc-line', role: 'alert' }, t('offline'), ' · ', issue, btn(t('retry'), store.refresh, 'qc-outline')),
                error && !modal && h('div', { className: 'qc-error', role: 'alert' }, error),
                !ready && !issue && h('progress', { 'aria-label': t('syncing') }),
                ready && (listView ? h('section', { className: 'qc-special' },
                    header(needle ? t('search') : t('daysHint'), needle && btn(t('back'), () => search(''), 'qc-text')),
                    matches.length ? matches.map(x => row(x, 'special')) : needle ? empty(t('noResults')) : empty(t('emptyDays'), t('daysHelp'), chat)) :
                    h('div', { className: 'qc-layout' }, h('div', { className: 'qc-left' },
                        h(Month, { selected, pick, first, day, entries, create: edit, gridRef }),
                        examList.length > 0 && h('section', { className: 'qc-exams' }, header(t('exams'), examList.length),
                            examList.map(item => row(item, 'special')))),
                    h('aside', null,
                        !!alerts.length && h('section', { className: 'qc-alarms' }, header(t('reminders'), alerts.length), alerts.map(item => row(item, 'alarm'))),
                        h('section', { className: 'qc-selected' }, header(chosenTitle, actionIcon('add', t('add'), add)),
                            h('small', null, selectedInfo.lunarLabel, selectedInfo.names.map((name, i) =>
                                h('span', { key: name, className: 'qc-date-tag', 'data-festive': i < selectedInfo.festivalCount }, ' · ', name)), ' · ', t('timezone')),
                            h(DayTimeline, { items: todayList, show, lang, row, gridRef }),
                            !todayList.length && (events.length ? h('p', { className: 'qc-muted' }, t('clear')) : empty(t(selected === day ? 'empty' : 'clear'), t('emptyHelp'), chat))),
                        !!nextList.length && h('section', { className: 'qc-soon' }, header(t('upcoming')),
                            nextList.slice(0, limit).map(x => row(x)),
                            nextList.length > limit && btn(t('more'), () => setLimit(nextList.length), 'qc-text', `${t('more')} (${nextList.length})`))))),
                notice && h('div', { className: 'qc-notice', role: 'status' }, icon('check'), notice),
                modal?.draft && h(Editor, { draft: modal.draft, close, save, busy, error }),
                current && h(Detail, { item: current, alert: alertKeys.has(keyFor(current)), close, edit, save, busy, error })))
    }
    return CalendarPage
}
