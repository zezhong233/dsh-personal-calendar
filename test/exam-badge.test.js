import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import vm from 'node:vm'

const source = ['engine.js', 'ui/common.js']
    .map(file => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8').replace(/^export /gm, ''))
    .join('\n') + '\nglobalThis.examBadgeLabel = examBadgeLabel; globalThis.nearestExamFocus = nearestExamFocus; globalThis.badgeList = badgeList'
const context = vm.createContext({})
new vm.Script(source).runInContext(context)
const label = context.examBadgeLabel
const relative = n => n === 1 ? '明天' : n === 2 ? '2天后' : n === 0 ? '今天' : `过去${-n}天`
const now = Date.parse('2031-05-21T01:44:21+08:00')
const alert = (title, date, time) => ({ date, event: { title, time } })

test('考试角标写科目名，避免把后天的另一场提醒看成明天那场', () => {
    assert.equal(label(alert('示例课程乙期末考试', '2031-05-23', '18:40'), now, true, relative), '2天后 · 示例课程乙')
    assert.equal(label(alert('示例课程甲期末考试', '2031-05-22', '15:00'), now, true, relative), '明天 · 示例课程甲')
    assert.equal(label(alert('示例课程甲期末考试', '2031-05-22', '15:00'), Date.parse('2031-05-22T09:00:00+08:00'), true, relative), '15:00 · 示例课程甲')
    assert.equal(label(alert('Exam', '2031-05-23', '09:00'), now, false, n => n === 2 ? 'in 2 days' : ''), 'Exam · in 2 days')
})

test('侧栏主提醒选最近一场未完成考试，不受先到点的提醒左右', () => {
    const firstExam = context.normalizeEvent({ id: 'firstExam', title: '示例课程甲期末考试', kind: 'exam', date: '2031-05-22', time: '15:00', endTime: '17:00' }, null, now)
    const secondExam = context.normalizeEvent({ id: 'secondExam', title: '示例课程乙期末考试', kind: 'exam', date: '2031-05-23', time: '18:40', endTime: '20:30' }, null, now)
    const secondExamAlert = { event: secondExam, date: secondExam.date, at: Date.parse('2031-05-23T18:40:00+08:00'), done: false }
    assert.equal(context.nearestExamFocus([secondExam, firstExam], now).event.id, 'firstExam')
    assert.equal(context.badgeList([secondExam, firstExam], [secondExamAlert], now)[0].event.id, 'firstExam')
    assert.equal(context.badgeList([secondExam, firstExam], [secondExamAlert], now).length, 2)
    assert.equal(context.badgeList([firstExam, secondExam], [secondExamAlert], now).length, 2)
    const done = { ...firstExam, completed: { [firstExam.date]: true } }
    assert.equal(context.badgeList([done, secondExam], [secondExamAlert], now)[0].event.id, 'secondExam')
    assert.equal(context.nearestExamFocus([secondExam, firstExam], Date.parse('2031-05-15T14:59:00+08:00')), null)
})
