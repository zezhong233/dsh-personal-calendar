import test from 'node:test'
import assert from 'node:assert/strict'
import { DEFAULTS, addDays, daysBetween, lunarOf, normalizeEvent, occurrences, reminders, setStatus, today } from '../engine.js'

const baseDay	= '2027-01-02'
const instant	= (day, time = '09:00') => Date.parse(`${day}T${time}:00+08:00`)
const start		= instant(baseDay)
const eventOf	= fields => normalizeEvent({ id: 'a', title: '测试', date: baseDay, ...fields }, null, start)
const datesOf	= (event, from, to) => occurrences([event], from, to).map(row => row.date)
const exam		= eventOf({ kind: 'exam', time: '09:00' })

test('Shanghai midnight, leap days and signed calendar differences ignore the device timezone', () => {
    assert.equal(today(Date.parse('2026-12-31T15:59:59.999Z')), '2026-12-31')
    assert.equal(today(Date.parse('2026-12-31T16:00:00Z')), '2027-01-01')
    assert.equal(addDays('2026-12-31', 1), '2027-01-01')
    assert.equal(addDays('2028-03-01', -1), '2028-02-29')
    assert.equal(daysBetween('2028-02-28', '2028-03-01'), 2)
    assert.equal(daysBetween('2028-03-01', '2028-02-28'), -2)
    assert.throws(() => addDays(baseDay, 0.5), /整数/)
    assert.throws(() => addDays('9999-12-31', 1), /范围/)
})

test('a query includes both boundary dates and sorts by Shanghai time, including all-day events at 09:00', () => {
    const early = eventOf({ id: 'early', time: '00:00' })
    const late = eventOf({ id: 'late', date: '2027-01-03', time: '23:59' })
    const rows = occurrences([late, eventOf({}), early], baseDay, '2027-01-03')
    assert.deepEqual(rows.map(row => row.event.id), ['early', 'a', 'late'])
    assert.equal(rows[0].at, Date.parse('2027-01-01T16:00:00Z'))
    assert.equal(rows[1].at, start)
    assert.deepEqual(datesOf(exam, baseDay, baseDay), [baseDay])
    assert.deepEqual(datesOf(exam, '2027-01-03', '2027-01-04'), [])
    assert.throws(() => occurrences([], '2027-01-03', baseDay), /结束日期/)
})

test('weekly recurrences stay anchored across years, with an inclusive last occurrence', () => {
    const event = eventOf({ date: '2026-12-25', repeat: 'weekly', until: '2027-01-15' })
    assert.deepEqual(datesOf(event, '2026-12-26', '2027-02-01'), ['2027-01-01', '2027-01-08', '2027-01-15'])
    assert.deepEqual(datesOf(event, '2026-01-01', '2026-12-25'), ['2026-12-25'])
    assert.deepEqual(datesOf(event, '2027-01-16', '2027-02-01'), [])
})

test('month ends and leap day birthdays skip invalid dates without drifting', () => {
    const monthly = eventOf({ date: '2026-12-31', repeat: 'monthly' })
    assert.deepEqual(datesOf(monthly, '2027-01-01', '2027-05-31'), ['2027-01-31', '2027-03-31', '2027-05-31'])
    const annual = eventOf({ date: '2024-02-29', kind: 'birthday' })
    assert.equal(annual.repeat, 'yearly')
    assert.deepEqual(datesOf(annual, '2024-02-29', '2032-03-01'), ['2024-02-29', '2028-02-29', '2032-02-29'])
})

test('lunar new year and mid-autumn match known calendar dates including the corrected 2027 month start', () => {
    const lunar = { month: 1, day: 1 }
    for (const date of ['1901-02-19', '2024-02-10', '2025-01-29', '2026-02-17', '2027-02-06', '2028-01-26', '2030-02-03']) {
        assert.deepEqual(lunarOf(date), { ...lunar, leap: false }, date)
    }
    assert.deepEqual(lunarOf('2027-02-07'), { month: 1, day: 2, leap: false })
    assert.deepEqual(lunarOf('2026-09-25'), { month: 8, day: 15, leap: false })
    assert.equal(lunarOf('1901-02-18'), null)
    assert.equal(lunarOf('2100-03-01'), null)
    const event = eventOf({ kind: 'birthday', date: '', lunar })
    assert.equal(event.date, '2027-02-06')
    assert.equal(event.repeat, 'yearly')
    assert.deepEqual(datesOf(event, baseDay, '2028-12-31'), ['2027-02-06', '2028-01-26'])
    assert.equal(normalizeEvent({ ...event, date: '' }, null, instant('2027-02-06', '22:00')).date, '2027-02-06')
    assert.equal(normalizeEvent({ ...event, date: '' }, null, instant('2027-02-07')).date, '2028-01-26')
})

test('a lunar birthday does not duplicate in a leap month or roll a missing 30th into the next month', () => {
    const lunar = { month: 6, day: 1 }
    assert.deepEqual(lunarOf('2025-06-25'), { ...lunar, leap: false })
    assert.deepEqual(lunarOf('2025-07-25'), { ...lunar, leap: true })
    assert.deepEqual(datesOf(eventOf({ date: '2025-06-25', lunar }), '2025-01-01', '2025-12-31'), ['2025-06-25'])
    const last = eventOf({ date: '2024-02-09', lunar: { month: 12, day: 30 } })
    assert.deepEqual(datesOf(last, '2024-01-01', '2025-12-31'), ['2024-02-09'])
    assert.throws(() => eventOf({ date: '2025-07-25', lunar }), /农历常月不符/)
    assert.throws(() => eventOf({ date: '2025-07-25', lunar: { ...lunar, leap: true } }), /闰月/)
    assert.throws(() => eventOf({ lunar, repeat: 'monthly' }), /每年重复/)
    assert.throws(() => eventOf({ lunar: { month: 13, day: 1 } }), /农历月份/)
    assert.throws(() => eventOf({ lunar: { month: 1, day: 31 } }), /农历日/)
    assert.throws(() => normalizeEvent({ id: 'b', title: '生日', lunar }, null, instant('2100-04-01')), /2099/)
})

const stages = {
    exam: [10080, 4320, 1440, 120], deadline: [4320, 1440, 180], meeting: [30],
    important: [1440, 120, 30], birthday: [10080, 1440, 0], other: [0],
}

for (const [kind, offsets] of Object.entries(stages)) {
    test(`${kind} fires once at every default stage even after earlier acknowledgements`, () => {
        assert.deepEqual(DEFAULTS[kind], offsets)
        let event = eventOf({ kind, time: kind === 'birthday' ? '' : '09:00' })
        for (const minutes of offsets) {
            const due = start - minutes * 60000
            assert.deepEqual(reminders([event], due - 1), [])
            assert.deepEqual(reminders([event], due), [{ event, at: start, date: baseDay, done: false, due }])
            event = setStatus(event, baseDay, 'ack', due)
            assert.deepEqual(reminders([event], due + 1), [])
            assert.equal(occurrences([event], baseDay, baseDay)[0].done, false)
        }
    })
}

test('reopening DSH catches up with only the latest unacknowledged stage and respects event end times', () => {
    const afterGap = instant('2027-01-01', '12:45')
    assert.deepEqual(reminders([exam], afterGap).map(row => row.due), [instant('2027-01-01')])
    const read = setStatus(exam, baseDay, 'ack', afterGap)
    assert.deepEqual(reminders([read], afterGap), [])
    assert.equal(reminders([read], instant(baseDay, '07:00')).length, 1)
    assert.equal(reminders([read], instant(baseDay, '10:59')).length, 1)
    assert.deepEqual(reminders([read], instant(baseDay, '11:00')), [])
    const longExam = normalizeEvent({ endTime: '11:30' }, exam)
    assert.equal(reminders([longExam], instant(baseDay, '11:00')).length, 1)
    assert.deepEqual(reminders([longExam], instant(baseDay, '11:30')), [])
})

test('midnight expiry handles cross-day meetings, birthdays, and the overdue deadline grace period', () => {
    const meeting = eventOf({ kind: 'meeting', time: '23:50' })
    const birthday = eventOf({ kind: 'birthday' })
    const deadline = eventOf({ kind: 'deadline', time: '23:59' })
    const next = '2027-01-03'
    assert.equal(reminders([meeting], instant(next, '00:00')).length, 1)
    assert.deepEqual(reminders([meeting], instant(next, '00:50')), [])
    assert.deepEqual(reminders([birthday], instant(next, '00:00')), [])
    assert.equal(reminders([deadline], instant(next, '23:58')).length, 1)
    assert.deepEqual(reminders([deadline], instant(next, '23:59')), [])
    const allDay = eventOf({ kind: 'deadline' })
    assert.equal(reminders([allDay], instant(next, '23:59')).length, 1)
    assert.deepEqual(reminders([allDay], instant('2027-01-04', '00:00')), [])
})

test('completion is immutable, local to one occurrence and reversible', () => {
    const weekly = eventOf({ kind: 'meeting', repeat: 'weekly', time: '09:00' })
    const read = setStatus(weekly, baseDay, 'ack', start)
    const done = setStatus(read, baseDay, 'complete', start)
    assert.deepEqual(weekly.acknowledged, {})
    assert.deepEqual(read.completed, {})
    assert.deepEqual(reminders([done], start), [])
    assert.equal(reminders([done], instant('2027-01-09')).length, 1)
    assert.deepEqual(occurrences([done], baseDay, '2027-01-09').map(row => row.done), [true, false])
    const restored = setStatus(done, baseDay, 'reopen', start)
    assert.equal(reminders([restored], start).length, 1)
    assert.throws(() => setStatus(weekly, '2027-01-03', 'complete', start), /没有安排/)
    assert.throws(() => setStatus(weekly, baseDay, 'invalid', start), /ack/)
})

test('editing text preserves read status, changing time re-arms, and custom reminders can be muted', () => {
    const read = setStatus(exam, baseDay, 'ack', start)
    const edited = normalizeEvent({ id: 'b', location: ' 教学楼 ', acknowledged: {}, completed: { [baseDay]: true } }, read)
    assert.equal(edited.location, '教学楼')
    assert.equal(edited.id, exam.id)
    assert.deepEqual(edited.acknowledged, read.acknowledged)
    assert.deepEqual(edited.completed, {})
    assert.deepEqual(reminders([edited], start), [])
    const moved = normalizeEvent({ time: '10:00' }, edited)
    assert.equal(reminders([moved], start).length, 1)
    const custom = normalizeEvent({ reminders: [0, 60, 60, 120] }, read)
    assert.deepEqual(custom.reminders, [120, 60, 0])
    assert.equal(reminders([custom], start).length, 1)
    assert.deepEqual(reminders([normalizeEvent({ reminders: [] }, custom)], start), [])
})

test('simultaneous reminders prioritise exams then sort by occurrence time within a category', () => {
    const events = Object.keys(stages).reverse().map(kind => eventOf({ kind, id: kind, time: '09:00' }))
    events.unshift(eventOf({ kind: 'exam', id: 'later', time: '10:00' }))
    assert.deepEqual(reminders(events, start).map(row => row.event.id), ['exam', 'later', 'important', 'deadline', 'birthday', 'meeting', 'other'])
})

test('invalid exam data, dates, times and reminder offsets fail instead of silently shifting dates', () => {
    for (const fields of [
        { kind: 'exam' }, { title: ' ' }, { date: '2027-02-29' }, { date: '2027-04-31' }, { date: '2027-1-1' },
        { time: '24:00' }, { time: '09:60' }, { time: '12:00', endTime: '11:59' }, { until: '2026-12-31' },
        { reminders: [-1] }, { reminders: [527041] }, { reminders: [0.5] }, { repeat: 'daily' }, { kind: 'unknown' },
    ]) assert.throws(() => eventOf(fields), Error, JSON.stringify(fields))
})
