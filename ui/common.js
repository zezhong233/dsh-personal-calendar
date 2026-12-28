const glyphs = {
    calendar: 'M8 3v4m8-4v4M3 10h18M6 5h12q3 0 3 3v10q0 3-3 3H6q-3 0-3-3V8q0-3 3-3ZM7 14h2m3 0h2m-7 3h2',
    days: 'M12 3c1.1 5.7 3.3 7.9 9 9-5.7 1.1-7.9 3.3-9 9-1.1-5.7-3.3-7.9-9-9 5.7-1.1 7.9-3.3 9-9Z',
    prev: 'm14.5 6-6 6 6 6', next: 'm9.5 6 6 6-6 6', add: 'M5 12h14M12 5v14', close: 'M6 6l12 12M6 18 18 6',
    clock: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 7v5l3.5 2',
    location: 'M19.5 10c0 5-7.5 11-7.5 11S4.5 15 4.5 10a7.5 7.5 0 1 1 15 0ZM14.5 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Z',
    check: 'm5 12 4.5 4.5L19 7', search: 'm16.5 16.5 4.5 4.5M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0Z',
    bell: 'M18 9a6 6 0 1 0-12 0c0 6-2 6-2 8h16c0-2-2-2-2-8ZM10 20q2 2 4 0',
    repeat: 'M4 10V9q0-3 3-3h12m-3-3 3 3-3 3m4 5v1q0 3-3 3H5m3-3-3 3 3 3',
    heart: 'M20.5 6.5C18 3 14 4.5 12 7 10 4.5 6 3 3.5 6.5-1 13 12 21 12 21s13-8 8.5-14.5Z',
    back: 'M20 12H4m7-7-7 7 7 7',
    chat: 'M8 18l-4 3v-5a7 7 0 0 1-1-4V9q0-6 6-6h6q6 0 6 6v3q0 6-6 6H8Zm0-10h8m-8 5h5',
}
function icon(name, size = 16, props = {}) {
    return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
        strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true, ...props }, h('path', { d: glyphs[name] }))
}
const btn = (label, click, cls = '', child = label, props = {}) => h('button', {
    type: 'button', className: `qc-btn ${cls}`, onClick: click, 'aria-label': label, ...props,
}, child)
const actionIcon = (glyph, label, click, props) => btn(label, click, 'qc-icon', icon(glyph), { title: label, ...props })
const dot = kind => h('i', { className: 'qc-dot', 'data-ink': kind, 'aria-hidden': true })
const keyFor = item => item.event.id + '@' + item.date
const timeFor = (event, t) => event.time ? event.time + (event.endTime ? `–${event.endTime}` : '') : t('allDay')
const listOf = (length, fn) => Array.from({ length }, (_, index) => fn(index))
const startOfMonth = date => date.slice(0, 8) + '01'
const shiftMonth = (month, step) => startOfMonth(addDays(startOfMonth(month), step > 0 ? 32 : -1))
const color = kind => ({ '--qc-color': `var(--qc-${kind})` })

function calendarDays(month) {
    const lead = (new Date(month).getUTCDay() + 6) % 7
    const length = Math.ceil((daysBetween(month, shiftMonth(month, 1)) + lead) / 7) * 7
    return listOf(length, index => addDays(month, index - lead))
}
function upcomingDates(events, first) {
    return events.map(event => {
        const from = event.date > first ? event.date : first
        // Leap days and some lunar dates can have multi-year gaps.
        const next = eventDates(event, from, LAST_DATE)
        for (const date of next) {
            if (!event.completed[date]) return occurrences([event], date, date)[0]
        }
        return occurrences([event], event.date, event.date)[0]
    }).filter(Boolean).sort((a, b) => a.at - b.at)
}
function conflictFor(item, entries) {
    const { event, date } = item
    return event.time && !item.done && entries.some(row => {
        const other = row.event
        if (row.done || row.date !== date || !other.time || event.id === other.id) return false
        return event.time === other.time || (other.time < (event.endTime || event.time) && event.time < (other.endTime || other.time))
    })
}

function Modal({ label, close, children }) {
    const ref = useRef(null)
    useEffect(() => {
        const dialog = ref.current
        dialog.showModal()
        dialog.querySelector('[data-start]')?.focus()
        return () => dialog.close()
    }, [])
    return h('dialog', { ref, className: 'qc-modal', 'aria-label': label,
        onCancel: e => { e.preventDefault(); close() }, onKeyDown: e => e.stopPropagation(),
        onClick: e => { if (e.target === ref.current) close() },
    }, h('div', { className: 'qc-modal-content' }, children))
}

function createNavigation(store, lang) {
    const { t, zh, relative, pretty } = lang
    function CalendarIcon({ size, useDocumentPortal }) {
        const { alerts, now, events } = store.useCalendar()
        const notices = badgeList(events, alerts, now)
        const [pos, setPos] = useState(null)
        const Portal = useDocumentPortal()
        const enter = e => {
            if (!notices.length || size !== 16) return
            const rect = e.currentTarget.getBoundingClientRect()
            setPos({ left: Math.max(8, Math.min(rect.right + 12, innerWidth - 286)), top: Math.min(innerHeight - 112, rect.bottom + 10) })
        }
        return h(React.Fragment, null, icon('calendar', size, {
            onPointerEnter: enter, onPointerLeave: () => setPos(null), onClick: () => setPos(null),
        }), pos && notices.length > 0 && h(Portal, null,
            h('div', { role: 'tooltip', className: 'qc-tip qc-theme', style: { ...pos, maxHeight: innerHeight - pos.top - 10 } },
                h('style', null, styles), h('div', { className: 'qc-tip-label' }, t('reminders'), ' · ', notices.length),
                notices.map(({ event, date }) => h('div', { key: event.id + date, style: color(event.kind) },
                    h('strong', null, dot(event.kind), event.title),
                    h('small', null, [relative(daysBetween(today(now), date)), pretty(date), event.time, event.location].filter(Boolean).join(' · '))
                )))))
    }
    function Badge({ wide }) {
        const { alerts, now, issue, events } = store.useCalendar()
        const notices = badgeList(events, alerts, now)
        const first = notices[0]
        if (!first && !issue) return null
        const kind = first?.event.kind ?? 'deadline'
        const n = first && daysBetween(today(now), first.date)
        const time = first?.event.time
        const when = !n && time ? time : relative(n ?? 0)
        let text = issue ? '!' : ''
        if (kind === 'exam') {
            text = n < 0 ? t('overdue') : examBadgeLabel(first, now, zh(), relative)
        } else if (first && kind === 'deadline') {
            text = n < 0 || (time && first.at < now) ? t('overdue') : zh() ? `${when}${time && !n ? ' ' : ''}${t(kind)}` : `${t(kind)} ${when.toLowerCase()}`
        } else if (kind === 'birthday' && n === 0) text = first.event.title
        const extra = text && notices.length > 1 ? ` +${notices.length - 1}` : ''
        const desc = first ? notices.map(x => `${x.event.title} ${x.date} ${x.event.time}`).join(' · ') : t('offline')
        const ink = kind === 'exam' ? '--dsw-alias-state-error-primary' : kind === 'deadline' ? '--dsw-alias-state-warn-primary' : '--dsw-alias-brand-primary'
        return h('span', { title: desc, 'aria-label': desc, role: 'img', style: {
            display: 'block', fontSize: 11, fontWeight: 550, lineHeight: '18px', borderRadius: 10, fontVariantNumeric: 'tabular-nums',
            ...(wide ? { color: `var(${ink})`, maxWidth: 154, minWidth: 18, paddingInline: 6, textAlign: 'center', boxSizing: 'border-box', overflow: 'hidden',
                textOverflow: 'ellipsis', whiteSpace: 'nowrap', background: `color-mix(in srgb, var(${ink}) 11%, transparent)` }
                : { width: 6, height: 6, background: `var(${ink})` }),
        } }, wide && (text ? text + extra : notices.length))
    }
    return { CalendarIcon, Badge }
}

export function examBadgeLabel(first, now, Chinese, relative) {
    const days = daysBetween(today(now), first.date)
    const when = !days && first.event.time ? first.event.time : relative(days)
    const shortTitle = first.event.title.replace(/(?:期末考试|考试)$/, '') || first.event.title
    return Chinese ? `${when} · ${shortTitle}` : `${shortTitle} · ${when.toLowerCase()}`
}

export function nearestExamFocus(events, now) {
    const day = today(now)
    let nearest = null
    for (const item of occurrences(events, day, addDays(day, 366))) {
        if (item.event.kind !== 'exam' || item.done || now >= expiresAt(item)) continue
        const offsets = item.event.reminders ?? DEFAULTS.exam
        if (!offsets.length || now < item.at - Math.max(...offsets) * MINUTE_MS) continue
        if (!nearest || item.at < nearest.at) nearest = item
    }
    return nearest
}

// Keep the closest active exam in front of the other due reminders.
export function badgeList(events, alerts, now) {
    const focus = nearestExamFocus(events, now)
    return focus ? [focus, ...alerts.filter(item => item.event.id !== focus.event.id || item.date !== focus.date)] : alerts
}
