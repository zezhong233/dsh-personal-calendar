return {
    inject: ['slots', 'locale', 'layout', 'connection'],
    apply(ctx) {
        const id = 'quiet-calendar'
        const store = createStore(ctx)
        const lang = language(ctx)
        const { CalendarIcon, Badge } = createNavigation(store, lang)
        const mount = (spec, component) => ctx.slots.inject(spec.name, () => ctx.slots.register({ ...spec, locale: 'quietCalendar' }, component))
        mount({ name: 'main', key: id }, createPage(ctx, store, lang))
        mount({ name: 'sidebar.panellist', id, order: 31, label: () => lang.t('calendar') }, CalendarIcon)
        mount({ name: 'sidebar.panellist.trailing', id }, Badge)
    },
}
