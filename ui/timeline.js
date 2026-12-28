const boundaries = [420, 720, 1110, 1440]
const bandNames = ['morningBand', 'afternoonBand', 'eveningBand']
const minutesOf = text => Number(text.slice(0, 2)) * 60 + Number(text.slice(3))
const axisPosition = minute => Math.max(0, (minute - boundaries[0]) / (1440 - boundaries[0]))
const percent = fraction => `${fraction * 100}%`

// Keep the time markers exact. Only move the captions when they would overlap.
export function layoutDay(items, gridHeight = 0) {
    const outside = [], timed = []
    for (const item of items) {
        const { time, endTime } = item.event
        if (!time || (minutesOf(time) < 420 && (!endTime || minutesOf(endTime) <= 420))) {
            outside.push(item)
            continue
        }
        const start = minutesOf(time)
        const end = endTime ? minutesOf(endTime) : start
        const band = start < 720 ? 0 : start < 1110 ? 1 : 2
        timed.push({ item, start, end, band })
    }
    timed.sort((a, b) => a.start - b.start)
    const groups = bandNames.map((_, i) => timed.filter(entry => entry.band === i))
    const compact = groups.some(group => group.length > 3)
    const step = compact ? 34 : 58
    const fraction = i => axisPosition(boundaries[i+1]) - axisPosition(boundaries[i])
    const height = Math.max(340, gridHeight, ...groups.map((group, i) => Math.ceil((group.length * step + 6) / fraction(i))))
    groups.forEach((group, i) => {
        let bottom = height * axisPosition(boundaries[i]) + 3
        const end = height * axisPosition(boundaries[i+1]) - 3
        group.forEach((entry, index) => {
            entry.y = height * axisPosition(entry.start)
            entry.span = height * axisPosition(entry.end) - entry.y
            const latest = end - (group.length - index) * step
            entry.top = Math.min(latest, Math.max(bottom, entry.y - 12))
            bottom = entry.top + step
        })
    })
    return { height, timed, outside, compact }
}

function DayTimeline({ items, show, lang, row, gridRef }) {
    const { t } = lang
    const [gridHeight, setGridHeight] = useState(0)
    React.useLayoutEffect(() => {
        const grid = gridRef.current
        const measure = () => setGridHeight(grid.offsetHeight)
        measure()
        const observer = new ResizeObserver(measure)
        observer.observe(grid)
        return () => observer.disconnect()
    }, [gridRef])
    const { height, timed, outside, compact } = layoutDay(items, gridHeight)
    return h(React.Fragment, null,
        outside.map(item => row(item, 'day')),
        h('div', { className: 'qc-axis', 'data-compact': compact, style: { height }, role: 'group', 'aria-label': t('timeline') },
            boundaries.map((minute, i) => {
                const y = axisPosition(minute)
                const label = ['07:00', '12:00', '18:30', '24:00'][i]
                return h('div', { key: minute, className: 'qc-tick', style: { top: percent(y) } }, label)
            }),
            bandNames.map((key, band) => {
                const start = axisPosition(boundaries[band])
                const length = axisPosition(boundaries[band + 1]) - start
                return h('div', { key, className: 'qc-band', 'data-band': band, style: { top: percent(start), height: percent(length) } },
                    h('span', null, t(key)))
            }),
            timed.map(({ item, y, top, span, band }) => {
                const e = item.event
                const when = timeFor(e, t)
                const conflict = conflictFor(item, items)
                const description = [when, e.title, e.location, e.notes, conflict && t('conflict'), item.done && t('done')].filter(Boolean).join(' · ')
                return h('button', { key: keyFor(item), type: 'button', className: 'qc-slot', 'data-band': band, 'data-done': item.done,
                    style: { top }, onClick: () => show(item), title: description, 'aria-label': description },
                    h('svg', { className: 'qc-leader', width: 17, height: 54, 'aria-hidden': true },
                        h('path', { d: `M0 ${y-top} C9 ${y-top} 8 12 17 12`, stroke: 'currentColor', fill: 'none', strokeOpacity: .65 }),
                        span > 0 && h('path', { d: `M0 ${y-top}v${span}`, stroke: 'currentColor', strokeWidth: 6, strokeLinecap: 'round' }),
                        h('circle', { cx: 0, cy: y-top, r: 4, fill: 'currentColor', stroke: 'var(--qc-bg)', strokeWidth: 1.5 })),
                    h('span', null, h('b', null, compact ? e.time : when), conflict && h('b', { className: 'qc-error' }, ' !'), item.done && ' ✓'),
                    h('strong', null, e.title),
                    h('small', null, [e.location, e.notes].filter(Boolean).join(' · ')))
            })))
}
