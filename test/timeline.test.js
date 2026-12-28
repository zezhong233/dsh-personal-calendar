import test from 'node:test'
import assert from 'node:assert/strict'
import { layoutDay } from '../ui/timeline.js'

const item = (time, endTime = '') => ({ event: { time, endTime } })

test('时间轴跟随月历网格高度，考试起点和时长同步缩放', () => {
    for (const size of [280, 480, 602, 722]) {
        const { height, timed: [exam] } = layoutDay([item('18:40', '20:30')], size)
        assert.equal(height, Math.max(340, size))
        assert.ok(Math.abs(exam.y / height - 700 / 1020) < 1e-6)
        assert.ok(Math.abs(exam.span / height - 110 / 1020) < 1e-6)
    }
})

test('分界点使用新时段，横跨分界的事件按实际首尾定位', () => {
    const { timed, height } = layoutDay(['07:00', '11:59', '12:00', '18:29', '18:30', '23:59'].map(time => item(time)))
    assert.deepEqual(timed.map(x => x.band), [0, 0, 1, 1, 2, 2])
    assert.equal(timed[0].y, 0)
    assert.equal(timed[2].y, height * (300 / 1020))
    assert.equal(timed[4].y, height * (690 / 1020))
    assert.ok(timed.at(-1).y < height && timed.at(-1).top + 54 <= height)
    const [exam] = layoutDay([item('18:40', '20:30')]).timed
    assert.ok(Math.abs(exam.y - 340 * 700 / 1020) < 1e-6)
    assert.ok(Math.abs(exam.span - 340 * 110 / 1020) < 1e-6)
})

test('全天及清晨日程单列，跨过七点仅显示可见区间', () => {
    const { timed, outside } = layoutDay([item(''), item('06:00', '07:00'), item('06:50'), item('06:55', '07:30')])
    assert.equal(outside.length, 3)
    assert.equal(timed.length, 1)
    assert.equal(timed[0].y, 0)
    assert.equal(timed[0].span, 10)
})

test('同一时间的多个任务保持实际锚点且文字不相互遮挡', () => {
    const { timed, height } = layoutDay(Array.from({ length: 12 }, () => item('22:00')))
    assert.ok(timed.every((x, i) => x.y === timed[0].y && x.top >= height * 690 / 1020 && x.top + 30 <= height && (!i || timed[i-1].top + 30 <= x.top)))
})
