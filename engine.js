// Business dates are always Shanghai time (UTC+08:00), independent of the device timezone.
const MINUTE_MS		= 60_000
const DAY_MS		= 1_440 * MINUTE_MS
const SHANGHAI_MS	= 480 * MINUTE_MS
const LAST_DATE		= '9999-12-31'
const PRIORITY		= ['exam', 'important', 'deadline', 'birthday', 'meeting', 'other']

export const DEFAULTS = Object.freeze({
    exam:      Object.freeze([10080, 4320, 1440, 120]),
    deadline:  Object.freeze([4320, 1440, 180]),
    meeting:   Object.freeze([30]),
    important: Object.freeze([1440, 120, 30]),
    birthday:  Object.freeze([10080, 1440, 0]),
    other:     Object.freeze([0]),
})

// Generated offline from Intl.DateTimeFormat('en-u-ca-chinese') in UTC+08 (ICU 78.2).
// Shift the calculated month starts 1954-02-04, 1955-02-23, 1999-01-18, 2012-08-18,
// 2027-02-07, 2057-09-29 and 2070-03-13 back one day, 2018-11-07 and 2030-02-02
// forward one day. Leap months in 1917, 1922 and 1987 follow months 2, 5 and 6.
// Calendar checks against Hong Kong Observatory https://www.hko.gov.hk/en/gts/time/conversion.htm
// and TigreGotico/chronologia https://github.com/TigreGotico/chronologia/blob/0141f01c1e4793ea36b672346dea9f7c5078a50b/chronologia/calendar_data/chinese.tab
// Low 4 bits give the leap month (0 for none). Each higher bit in order gives 29 or 30 days.
const LUNAR_YEARS = [
    /* 1901 */ 0x07520, 0x0ea50, 0x164a5, 0x064b0, 0x0a9b0, 0x15564, 0x056a0, 0x0b590, 0x17522, 0x07520,
    /* 1911 */ 0x1b256, 0x0b250, 0x0a4b0, 0x14ab5, 0x02ad0, 0x056b0, 0x0b692, 0x0da90, 0x1d927, 0x0e920,
    /* 1921 */ 0x0d250, 0x1a4d5, 0x0a560, 0x02b60, 0x15b54, 0x06d40, 0x0ea90, 0x1e922, 0x0e920, 0x0d266,
    /* 1931 */ 0x052b0, 0x0a570, 0x12b65, 0x0b5a0, 0x06d40, 0x0ec93, 0x07490, 0x16937, 0x0a930, 0x052b0,
    /* 1941 */ 0x0a5b6, 0x0aad0, 0x056a0, 0x1b554, 0x0ba40, 0x0b490, 0x1a932, 0x0a950, 0x152d7, 0x05360,
    /* 1951 */ 0x0aad0, 0x15aa5, 0x05b20, 0x0da50, 0x1d4a3, 0x0d4a0, 0x0a958, 0x0a970, 0x05560, 0x0ab56,
    /* 1961 */ 0x0ad50, 0x06d20, 0x0ea54, 0x0ea50, 0x064a0, 0x0c973, 0x0a9b0, 0x155a7, 0x056a0, 0x0b690,
    /* 1971 */ 0x17525, 0x0b520, 0x0b250, 0x164b4, 0x0a4b0, 0x14ab8, 0x02ad0, 0x056d0, 0x0b696, 0x0da90,
    /* 1981 */ 0x0d920, 0x1d254, 0x0d250, 0x1a4da, 0x0a560, 0x02b60, 0x05b56, 0x06d50, 0x0ea90, 0x1e925,
    /* 1991 */ 0x0e920, 0x0d260, 0x0a563, 0x0a570, 0x14d68, 0x035a0, 0x06d50, 0x16c95, 0x07490, 0x06930,
    /* 2001 */ 0x152b4, 0x052b0, 0x0a5b0, 0x155a2, 0x056a0, 0x1b557, 0x0ba40, 0x0b490, 0x1a935, 0x0a950,
    /* 2011 */ 0x052d0, 0x0aad4, 0x0ab50, 0x15aa9, 0x05d20, 0x0da50, 0x1d4a6, 0x0d4a0, 0x0c950, 0x152e4,
    /* 2021 */ 0x05560, 0x0ab50, 0x15b22, 0x06d20, 0x0ea56, 0x07250, 0x064b0, 0x0c975, 0x0cab0, 0x055a0,
    /* 2031 */ 0x0ad63, 0x0b690, 0x1752b, 0x0b520, 0x0b250, 0x1a4b6, 0x0a4b0, 0x04ab0, 0x055b5, 0x05ad0,
    /* 2041 */ 0x0b6a0, 0x1b522, 0x0d920, 0x1d257, 0x0d250, 0x0a550, 0x14ad5, 0x04b60, 0x05b50, 0x0daa3,
    /* 2051 */ 0x0ec90, 0x1e928, 0x0e920, 0x0d260, 0x0a566, 0x0a570, 0x05560, 0x06d54, 0x07550, 0x07490,
    /* 2061 */ 0x0e933, 0x06930, 0x152b7, 0x052b0, 0x0a5b0, 0x155a5, 0x056a0, 0x0b650, 0x174a4, 0x0b4a0,
    /* 2071 */ 0x1a958, 0x0a950, 0x052d0, 0x0aad6, 0x0ab50, 0x05aa0, 0x0ba54, 0x0da50, 0x0d4a0, 0x1c953,
    /* 2081 */ 0x0c960, 0x194e7, 0x05560, 0x0ab50, 0x15b25, 0x06d20, 0x0ea50, 0x0e4a4, 0x068b0, 0x0c978,
    /* 2091 */ 0x04ab0, 0x055b0, 0x0ad66, 0x0b6a0, 0x07520, 0x17254, 0x0b450, 0x0a8b0, 0x149b2,
]
const LUNAR_MONTHS = buildLunarMonths()

function buildLunarMonths() {
    let start = Date.parse('1901-02-19')
    return LUNAR_YEARS.map(pattern => {
        const months	= []
        const leap		= pattern & 15
        for (let i = 0; i < (leap ? 13 : 12); i++) {
            const days = 29 + ((pattern >> (i + 4)) & 1)
            if (leap && i === leap) months[i - 1].leapDays = days
            else months.push({ start, days, leapDays: 0 })
            start += days * DAY_MS
        }
        return months
    })
}

function isoDay(ms) {
    const date = new Date(ms)
    if (!(date.getUTCFullYear() >= 1 && date.getUTCFullYear() <= 9999)) throw new Error('日期超出公历 0001 至 9999 年的范围')
    return date.toISOString().slice(0, 10)
}

function validDay(date) {
    if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date) || date.startsWith('0000')) return false
    const ms = Date.parse(date)
    return Number.isFinite(ms) && isoDay(ms) === date
}

function dayMs(date, label = '日期') {
    if (!validDay(date)) throw new Error(`${label}无效，请填写真实的公历日期，格式为 YYYY-MM-DD`)
    return Date.parse(date)
}

export function today(now = Date.now()) {
    return isoDay(Number(now) + SHANGHAI_MS)
}

export function addDays(date, n) {
    if (!Number.isInteger(n)) throw new Error('相隔天数必须是整数')
    return isoDay(dayMs(date) + n * DAY_MS)
}

export function daysBetween(a, b) {
    return (dayMs(b) - dayMs(a)) / DAY_MS
}

export function lunarOf(date) {
    const ms	= dayMs(date)
    const year	= Number(date.slice(0, 4))
    for (const index of [year - 1901, year - 1902]) {
        const months = LUNAR_MONTHS[index]
        if (!months || ms < months[0].start) continue
        for (const [i, { start, days, leapDays }] of months.entries()) {
            const offset = (ms - start) / DAY_MS
            if (offset < 0 || offset >= days + leapDays) continue
            const leap = offset >= days
            return { month: i + 1, day: offset + 1 - (leap ? days : 0), leap }
        }
    }
    return null
}

function* lunarDates({ month, day }, from, to) {
    // January/February can still belong to the previous lunar year.
    const first	= Math.max(1901, Number(from.slice(0, 4)) - 1)
    const last	= Math.min(2099, Number(to.slice(0, 4)))
    for (let year = first; year <= last; year++) {
        const { start, days } = LUNAR_MONTHS[year - 1901][month - 1]
        if (day > days) continue
        const date = isoDay(start + (day - 1) * DAY_MS)
        if (from <= date && date <= to) yield date
    }
}

function calendarText(value, label) {
    if (typeof value !== 'string') throw new Error(`${label}必须是文本`)
    return value.trim()
}

function calendarTime(value, label) {
    if (value === '') return ''
    if (typeof value !== 'string' || !/^([01]\d|2[0-3]):[0-5]\d$/.test(value)) throw new Error(`${label}请用 24 小时制 HH:mm，例如 09:00`)
    return value
}

function normalizeLunar(value) {
    if (value === null) return null
    if (value?.leap) throw new Error('暂不支持指定闰月，请核对常月纪念日期')
    const { month, day } = value
    if (!Number.isInteger(month) || month < 1 || month > 12) throw new Error('农历月份应为 1 至 12 的整数，仅支持常月')
    if (!Number.isInteger(day) || day < 1 || day > 30) throw new Error('农历日应为 1 至 30 的整数')
    return { month, day }
}

function normalizeMinutes(value) {
    if (value === null) return null
    if (!Array.isArray(value)) throw new Error('请用分钟数组指定提醒，空数组表示静默，null 表示默认提醒')
    for (const n of value) {
        if (!Number.isInteger(n) || n < 0 || n > 527040) throw new Error('提前提醒的分钟数必须为 0 至 527040 的整数，最多提前 366 天')
    }
    return [...new Set(value)].sort((a, b) => b - a)
}

function reminderMinutes(event) {
    return event.reminders ?? DEFAULTS[event.kind]
}

// Only the persisted event may supply completion and acknowledgement records.
export function normalizeEvent(input, previous = null, now = Date.now()) {
    if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('请提供一条日程对象')
    const data		= { ...previous, ...input }
    const id		= previous?.id ?? input.id
    const title		= calendarText(data.title ?? '', '标题')
    const { kind = 'other', until = '' } = data
    if (typeof id !== 'string' || !id.trim()) throw new Error('日程 ID 必须是非空字符串')
    if (!title) throw new Error('请填写日程标题')
    if (!PRIORITY.includes(kind)) throw new Error('日程类别应为 exam、deadline、meeting、important、birthday 或 other')

    const { time: start = '', endTime: end = '', location = '', notes = '', lunar: calendar = null, reminders: offsets = null } = data
    const time		= calendarTime(start, '开始时间')
    const endTime	= calendarTime(end, '结束时间')
    if (kind === 'exam' && !time) throw new Error('考试必须填写开始时间，请核对考试安排')
    if (endTime && (!time || endTime <= time)) throw new Error('结束时间必须晚于同一天的开始时间')

    const lunar		= normalizeLunar(calendar)
    const newLunar	= lunar?.month !== previous?.lunar?.month || lunar?.day !== previous?.lunar?.day
    const annual	= lunar || (kind === 'birthday' && previous?.kind !== 'birthday')
    const { repeat = annual ? 'yearly' : previous?.repeat ?? 'none' } = input
    if (!['none', 'weekly', 'monthly', 'yearly'].includes(repeat)) throw new Error('重复规则应为 none、weekly、monthly 或 yearly')
    if (lunar && repeat !== 'yearly') throw new Error('农历日程请使用每年重复（yearly）')

    let date = data.date
    if (lunar && (input.date === undefined || input.date === '')) {
        date = newLunar ? lunarDates(lunar, today(now), LAST_DATE).next().value : previous.date
        if (!date) throw new Error('没有找到下一次农历日期，支持的农历年份为 1901 至 2099 年')
    }
    dayMs(date, '首次日期')
    if (lunar && !lunarDates(lunar, date, date).next().value) throw new Error('首次公历日期与农历常月不符，请核对或省略公历日期。支持农历 1901 至 2099 年')
    if (until !== '' && dayMs(until, '重复截止日期') < dayMs(date)) throw new Error('重复截止日期不能早于首次日期')

    const event = {
        id, title, kind, date, time, endTime,
        location: calendarText(location, '地点'), notes: calendarText(notes, '备注'),
        repeat, until, lunar, reminders: normalizeMinutes(offsets), completed: {}, acknowledged: {},
    }
    const rescheduled = !previous || newLunar || ['date', 'time', 'endTime', 'repeat'].some(key => event[key] !== previous[key])
    if (!rescheduled) {
        const retained = entries => Object.fromEntries(Object.entries(entries ?? {}).filter(([day]) => !until || day <= until))
        event.completed = retained(previous.completed)
        if (reminderMinutes(event).join() === reminderMinutes(previous).join()) event.acknowledged = retained(previous.acknowledged)
    }
    return event
}

function monthIndex(date) {
    return Number(date.slice(0, 4)) * 12 + Number(date.slice(5, 7)) - 1
}

function* eventDates(event, from, to) {
    const start	= event.date > from ? event.date : from
    const end	= event.until && event.until < to ? event.until : to
    if (start > end) return
    if (event.lunar) {
        yield* lunarDates(event.lunar, start, end)
    } else if (event.repeat === 'none') {
        if (event.date === start) yield start
    } else if (event.repeat === 'weekly') {
        const shift	= (7 - daysBetween(event.date, start) % 7) % 7
        const last	= Date.parse(end)
        for (let ms = Date.parse(start) + shift * DAY_MS; ms <= last; ms += 7 * DAY_MS) yield isoDay(ms)
    } else {
        // Anchor to the original day. Nonexistent dates such as 02-31 never roll forward.
        const step	= event.repeat === 'yearly' ? 12 : 1
        const first	= monthIndex(start)
        const last	= monthIndex(end)
        const skip	= (step - (first - monthIndex(event.date)) % step) % step
        for (let index = first + skip; index <= last; index += step) {
            const year	= String(Math.floor(index / 12)).padStart(4, '0')
            const month	= String(index % 12 + 1).padStart(2, '0')
            const date	= `${year}-${month}-${event.date.slice(8)}`
            if (start <= date && date <= end && validDay(date)) yield date
        }
    }
}

function eventTime(date, time) {
    return Date.parse(`${date}T${time || '09:00'}:00+08:00`)
}

export function occurrences(events, from, to) {
    if (daysBetween(from, to) < 0) throw new Error('查询结束日期不能早于开始日期')
    const result = []
    for (const event of events) {
        for (const date of eventDates(event, from, to)) {
            result.push({ event, date, done: !!event.completed?.[date], at: eventTime(date, event.time) })
        }
    }
    return result.sort((a, b) => a.at - b.at)
}

function expiresAt({ event, date, at }) {
    const midnight = eventTime(date, '00:00') + DAY_MS
    if (event.kind === 'deadline') return (event.time ? at : midnight) + DAY_MS
    if (!event.time) return midnight
    if (event.endTime) return eventTime(date, event.endTime)
    // Keep an untimed-end event visible briefly after it begins, including across midnight.
    return at + (event.kind === 'exam' ? 120 : 60) * MINUTE_MS
}

function dueAt(item, now) {
    if (item.done || now >= expiresAt(item)) return null
    const offsets = reminderMinutes(item.event)
    for (let i = offsets.length - 1; i >= 0; i--) {
        const due = item.at - offsets[i] * MINUTE_MS
        if (due <= now) return due
    }
    return null
}

export function reminders(events, now = Date.now()) {
    const date	= today(now)
    const from	= date === '0001-01-01' ? date : addDays(date, -1)
    const result = []
    for (const event of events) {
        const offsets = reminderMinutes(event)
        if (!offsets.length) continue
        const to = isoDay(Math.min(Date.parse(LAST_DATE), Date.parse(date) + Math.ceil(offsets[0] / 1440) * DAY_MS))
        for (const item of occurrences([event], from, to)) {
            const due = dueAt(item, now)
            if (due !== null && due > (event.acknowledged?.[item.date] ?? -Infinity)) result.push({ ...item, due })
        }
    }
    return result.sort((a, b) => PRIORITY.indexOf(a.event.kind) - PRIORITY.indexOf(b.event.kind) || a.at - b.at)
}

export function setStatus(event, date, action, now = Date.now()) {
    const [item] = occurrences([event], date, date)
    if (!item) throw new Error(`这条日程在 ${date} 没有安排，请核对日期`)
    const completed		= { ...event.completed }
    const acknowledged	= { ...event.acknowledged }
    if (action === 'complete') completed[date] = true
    else if (action === 'reopen') {
        delete completed[date]
        delete acknowledged[date]
    } else if (action === 'ack') {
        const due = dueAt(item, now)
        if (due !== null && due > (acknowledged[date] ?? -Infinity)) acknowledged[date] = due
    } else throw new Error('日程操作应为 ack、complete 或 reopen')
    return { ...event, completed, acknowledged }
}
