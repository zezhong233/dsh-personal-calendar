const copy = {
    morningBand: ['早上', 'Morning'], afternoonBand: ['下午', 'Afternoon'], eveningBand: ['晚上', 'Evening'],
    early: ['07:00 之前', 'Before 07:00'], timeline: ['当日时间轴', 'Day timeline'],
    calendar: ['日历', 'Calendar'], month: ['月历', 'Month'], days: ['重要日子', 'Dates to remember'],
    add: ['新建日程', 'New event'], edit: ['编辑日程', 'Edit event'], save: ['保存', 'Save'], cancel: ['取消', 'Cancel'],
    today: ['今天', 'Today'], tomorrow: ['明天', 'Tomorrow'], yesterday: ['昨天', 'Yesterday'],
    prev: ['上个月', 'Previous month'], next: ['下个月', 'Next month'], upcoming: ['近期日程', 'Coming up'],
    more: ['全部', 'All'], close: ['关闭', 'Close'], dayOnly: ['当日日程', 'Day schedule'],
    empty: ['今天没有安排', 'No plans for today'], clear: ['这天没有安排', 'Nothing scheduled'],
    noLater: ['近期没有其他日程', 'Nothing else coming up'],
    emptyHelp: ['把考试表截图发到对话里，我来填好时间、考场和座位。', 'Send your exam timetable in chat to add times, rooms and seat numbers.'],
    emptyDays: ['还没有重要日子', 'No special dates yet'],
    daysHelp: ['在对话里告诉我家人的生日或纪念日，公历和农历都可以。', 'Tell me a birthday or anniversary in chat, using the solar or Chinese lunar calendar.'],
    daysHint: ['生日和每年重复的日程', 'Birthdays and yearly events'], addBirthday: ['添加生日', 'Add birthday'],
    exams: ['考试安排', 'Upcoming exams'], overdue: ['已逾期', 'Overdue'], started: ['已开始', 'Started'],
    exam: ['考试', 'Exam'], deadline: ['截止', 'Due'], meeting: ['会议', 'Meeting'], important: ['重要会议', 'Key meeting'],
    birthday: ['生日', 'Birthday'], other: ['其他', 'Other'],
    none: ['不重复', 'Once'], weekly: ['每周', 'Weekly'], monthly: ['每月', 'Monthly'], yearly: ['每年', 'Yearly'],
    ack: ['知道了', 'Got it'], complete: ['标记完成', 'Mark done'], reopen: ['撤销完成', 'Reopen'], done: ['已完成', 'Done'],
    reminders: ['提醒', 'Reminders'], readHint: ['仅关闭这次提醒，后续提醒保留', 'Dismiss this reminder only'],
    title: ['标题', 'Title'], titleHint: ['日程名称', 'Event title'], kind: ['类别', 'Category'], date: ['日期', 'Date'],
    time: ['开始', 'Start'], end: ['结束', 'End'], allDay: ['全天', 'All day'], due: ['截止时间', 'Due time'],
    location: ['地点', 'Location'], room: ['考场', 'Exam room'], notes: ['备注', 'Notes'], seat: ['座位号、证件或其他备注', 'Seat number, ID or other notes'],
    repeat: ['重复', 'Repeat'], until: ['重复至', 'Repeat until'],
    defaults: ['按类别提醒', 'Category defaults'], quiet: ['不提醒', 'Off'], custom: ['自定义', 'Custom'],
    onTime: ['准时', 'On time'], before: ['提前', 'Before'], minute: ['分钟', 'min'], hour: ['小时', 'h'], day: ['天', 'd'],
    morning: ['全天日程按上午 9 点提醒', 'All-day events use 09:00'], timezone: ['北京时间', 'China Standard Time'],
    lunar: ['农历', 'Lunar'], solar: ['公历', 'Gregorian'], lunarMonth: ['农历月份', 'Lunar month'], lunarDay: ['农历日期', 'Lunar day'],
    lunarHint: ['按农历常月计算，遇到小月跳过三十。', 'Uses regular lunar months. Day 30 skips short months.'],
    series: ['修改会应用到整个重复日程。', 'Changes apply to the whole series.'],
    remove: ['删除', 'Delete'], deleteSeries: ['删除整个系列', 'Delete series'],
    confirm: ['确定删除这项日程？', 'Delete this event?'], confirmSeries: ['确定删除整组重复日程？', 'Delete every occurrence in the series?'],
    details: ['日程详情', 'Event details'], retry: ['重试', 'Retry'], syncing: ['正在同步日程', 'Loading calendar'],
    offline: ['暂时无法同步日历', 'Calendar sync paused'], acked: ['本次提醒已读', 'Reminder dismissed'],
    saved: ['已保存日程', 'Event saved'], deleted: ['已删除日程', 'Event deleted'], restored: ['已恢复日程', 'Event reopened'],
    addAlert: ['增加提醒', 'Add reminder'], removeAlert: ['移除提醒', 'Remove reminder'],
    search: ['搜索日程', 'Search events'], noResults: ['没有匹配的日程', 'No matching events'],
    noRange: ['暂无即将到来的日期', 'No upcoming date'], conflict: ['与其他日程时间重叠', 'Overlaps another event'],
    back: ['返回日历', 'Back to calendar'], inChat: ['回到对话', 'Back to chat'],
}

function language(ctx) {
    const id = 'quietCalendar'
    for (const [index, lang] of ['zh', 'en'].entries()) {
        const dict = Object.fromEntries(Object.entries(copy).map(([key, pair]) => [key, pair[index]]))
        ctx.effect(() => ctx.locale.register(id, lang, dict))
    }
    const t = ctx.locale.bind(id)
    const zh = () => ctx.locale.getLocale().active.startsWith('zh')
    const pretty = (day, options = { month: 'short', day: 'numeric' }) => new Date(day).toLocaleDateString(zh() ? 'zh-CN' : 'en-US', { ...options, timeZone: 'UTC' })
    const relative = n => n === 0 ? t('today') : n === 1 ? t('tomorrow') : n === -1 ? t('yesterday') : new Intl.RelativeTimeFormat(zh() ? 'zh-CN' : 'en-US').format(n, 'day')
    const lunarMonth = n => zh() ? '正二三四五六七八九十冬腊'[n-1] + '月' : `M${n}`
    const lunarDay = n => zh() ? n === 10 ? '初十' : n === 20 ? '二十' : n === 30 ? '三十' : '初十廿'[Math.floor(n/10)] + '十一二三四五六七八九'[n%10] : `D${n}`
    const lunarText = l => (l.leap ? (zh() ? '闰' : 'Leap ') : '') + lunarMonth(l.month) + (zh() ? '' : ' ') + lunarDay(l.day)
    const unit = value => value && !(value % 1440) ? 1440 : value && !(value % 60) ? 60 : 1
    const units = { 1: 'minute', 60: 'hour', 1440: 'day' }
    const duration = n => n ? `${n/unit(n)} ${t(units[unit(n)])}` : t('onTime')
    const schedule = e => {
        const mins = e.reminders ?? DEFAULTS[e.kind]
        if (!mins.length) return t('quiet')
        const offsets = mins.filter(Boolean).map(duration).join(' · ')
        const text = !offsets ? '' : zh() ? t('before') + ' ' + offsets : offsets + ' before'
        return [text, mins.includes(0) ? t('onTime') : ''].filter(Boolean).join(' · ')
    }
    return { t, zh, pretty, relative, lunarMonth, lunarDay, lunarText, unit, units, duration, schedule }
}
