function createEditor(lang) {
    const { t, pretty, lunarMonth, lunarDay, lunarText, units, unit, schedule } = lang
    const field = (name, control, wide = false) => h('label', { className: wide ? 'qc-full' : '' }, h('span', null, t(name)), control)
    const select = (value, values, change, fmt = t, props = {}) => h('select', {
        value, onChange: e => change(e.target.value), ...props,
    }, values.map(v => h('option', { key: v, value: v }, fmt(v))))
    function Editor({ draft, close, save, busy, error }) {
        const [event, setEvent] = useState(() => ({ title: '', time: '', endTime: '', location: '', notes: '', repeat: 'none',
            until: '', lunar: null, reminders: null, kind: 'other', ...draft }))
        const [offsets, setOffsets] = useState(() => (event.reminders?.length ? event.reminders : DEFAULTS[event.kind]).map(n => [n / unit(n), unit(n)]))
        const { kind, repeat, lunar, reminders: alerts } = event
        const mode = alerts === null ? 'defaults' : alerts.length ? 'custom' : 'quiet'
        const patch = values => setEvent(old => ({ ...old, ...values }))
        const input = (key, type = 'text', props = {}) => h('input', { type, value: event[key],
            onChange: e => patch({ [key]: e.target.value }), ...props })
        const updateOffsets = rows => {
            setOffsets(rows)
            patch({ reminders: rows.map(([n, scale]) => n * scale) })
        }
        function chooseKind(next) {
            const values = { kind: next }
            if (next === 'birthday') Object.assign(values, { repeat: 'yearly', time: '', endTime: '' })
            if (kind === 'birthday' && next !== 'birthday' && !lunar) values.repeat = 'none'
            if (mode === 'defaults') setOffsets(DEFAULTS[next].map(n => [n / unit(n), unit(n)]))
            patch(values)
        }
        const switchCalendar = value => {
            if (!!lunar === (value === 'lunar')) return
            const { month, day } = lunarOf(event.date || today()) ?? { month: 1, day: 1 }
            patch(value === 'lunar' ? { lunar: { month, day }, repeat: 'yearly' } : { lunar: null })
        }
        function submit(e) {
            e.preventDefault()
            const { id, completed, acknowledged, ...data } = event
            if (lunar) data.date = ''
            if (repeat === 'none') data.until = ''
            if (!event.time) data.endTime = ''
            if (data.lunar) data.lunar = { month: data.lunar.month, day: data.lunar.day }
            save({ action: id ? 'update' : 'add', id, event: data })
        }
        const title = t(event.id ? 'edit' : 'add')
        return h(Modal, { label: title, close }, h('form', { onSubmit: submit },
            h('div', { className: 'qc-line' }, h('h2', null, title), actionIcon('close', t('close'), close)),
            draft.id && draft.repeat !== 'none' && h('p', { className: 'qc-muted' }, t('series')),
            h('div', { className: 'qc-fields' },
                field('title', input('title', 'text', { required: true, 'data-start': true, placeholder: t('titleHint'), maxLength: 250 }), true),
                field('kind', select(kind, Object.keys(DEFAULTS), chooseKind)),
                field('repeat', select(repeat, ['none', 'weekly', 'monthly', 'yearly'], value => patch({ repeat: value }), t, { disabled: !!lunar })),
                h('div', { className: 'qc-full qc-line' }, h('span', null, t('date')),
                    h('div', { className: 'qc-switch' }, ['solar', 'lunar'].map(v => btn(t(v), () => switchCalendar(v), '', t(v), { key: v, 'aria-pressed': !!lunar === (v === 'lunar') })))),
                lunar ? h(React.Fragment, null,
                    field('lunarMonth', select(lunar.month, listOf(12, i => i+1), n => patch({ lunar: { month: +n, day: lunar.day } }), lunarMonth)),
                    field('lunarDay', select(lunar.day, listOf(30, i => i+1), n => patch({ lunar: { month: lunar.month, day: +n } }), lunarDay)),
                    h('small', { className: 'qc-full' }, t('lunarHint')))
                    : input('date', 'date', { required: true, className: 'qc-full', 'aria-label': t('date'), min: '1901-01-01', max: '2099-12-31' }),
                field(kind === 'deadline' ? 'due' : 'time', input('time', 'time', { required: kind === 'exam' })),
                field('end', input('endTime', 'time', { disabled: !event.time })),
                repeat !== 'none' && field('until', input('until', 'date', { min: lunar ? undefined : event.date })),
                field(kind === 'exam' ? 'room' : 'location', input('location'), repeat === 'none'),
                field('notes', h('textarea', { rows: 2, placeholder: kind === 'exam' ? t('seat') : '', value: event.notes, onChange: e => patch({ notes: e.target.value }) }), true),
                h('div', { className: 'qc-line qc-full' }, h('span', null, t('reminders')), select(mode, ['defaults', 'custom', 'quiet'], v => {
                    if (v === 'custom') updateOffsets(offsets.length ? offsets : [[30, 1]])
                    else patch({ reminders: v === 'quiet' ? [] : null })
                }, t, { 'aria-label': t('reminders') })),
                mode === 'custom' && h('div', { className: 'qc-full' }, offsets.map(([value, scale], i) => {
                    const replace = pair => updateOffsets(offsets.map((r, j) => i === j ? pair : r))
                    return h('div', { key: i, className: 'qc-offset' }, t('before'),
                        h('input', { type: 'number', min: 0, max: 527040/scale, required: true, 'aria-label': t('before'), value, onChange: e => replace([e.target.value, scale]) }),
                        select(scale, [1, 60, 1440], n => replace([value, +n]), n => t(units[n]), { 'aria-label': t('reminders') }),
                        actionIcon('close', t('removeAlert'), () => updateOffsets(offsets.filter((_, j) => i !== j))))
                }), btn(t('addAlert'), () => updateOffsets([...offsets, [1, 60]]), 'qc-text')),
                mode !== 'quiet' && h('small', { className: 'qc-full' }, [schedule(event), !event.time && t('morning')].filter(Boolean).join(' · '))),
            error && h('p', { className: 'qc-error', role: 'alert' }, error),
            h('footer', null, h('small', null, t('timezone')), btn(t('cancel'), close), h('button', { disabled: busy, className: 'qc-btn qc-primary', type: 'submit' }, t('save')))))
    }
    function Detail({ item, alert, close, edit, save, busy, error }) {
        const { event: e, date, done } = item
        const [confirm, setConfirm] = useState(false)
        const series = e.repeat !== 'none'
        const act = action => save({ action, id: e.id, date: action === 'delete' ? undefined : date })
        const line = (glyph, text) => text && h('div', { className: 'qc-detail' }, icon(glyph), h('span', null, text))
        return h(Modal, { label: t('details'), close },
            h('div', { className: 'qc-line' }, h('b', { style: color(e.kind) }, dot(e.kind), t(e.kind)), actionIcon('close', t('close'), close)),
            h('h2', { className: 'qc-subject' }, e.title),
            line('calendar', [pretty(date, { dateStyle: 'full' }), timeFor(e, t)].join(' · ')), line('location', e.location),
            series && line('repeat', [t(e.repeat), e.lunar && t('lunar') + ' ' + lunarText(e.lunar), e.until && `${t('until')} ${e.until}`].filter(Boolean).join(' · ')),
            line('bell', done ? t('done') : schedule(e)), e.notes && h('div', { className: 'qc-notes' }, e.notes),
            error && h('p', { role: 'alert', className: 'qc-error' }, error),
            confirm && h('p', { role: 'alert' }, t(series ? 'confirmSeries' : 'confirm')),
            confirm ? h('footer', null, btn(t('cancel'), () => setConfirm(false)), btn(t(series ? 'deleteSeries' : 'remove'), () => act('delete'), 'qc-red', undefined, { disabled: busy })) :
                h('footer', null, btn(t('remove'), () => setConfirm(true), 'qc-danger'), btn(t('edit'), () => edit(e)),
                    btn(t(done ? 'reopen' : 'complete'), () => act(done ? 'reopen' : 'complete'), alert ? 'qc-outline' : 'qc-primary', undefined, { disabled: busy }),
                    alert && btn(t('ack'), () => act('ack'), 'qc-primary', undefined, { title: t('readHint'), disabled: busy })))
    }
    return { Editor, Detail }
}
