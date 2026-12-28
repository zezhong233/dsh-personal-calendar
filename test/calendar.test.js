import test from 'node:test'
import assert from 'node:assert/strict'
import { calendarChannel } from '../index.js'
import { createCalendar } from '../calendar.js'
import { today, addDays, reminders } from '../engine.js'

const EXAM	= { title: '光学', kind: 'exam', date: '2027-01-05', time: '09:00', endTime: '11:00', location: 'A203', notes: '座位 9' }
const LIST	= { action: 'list' }

// Match the single-document KV contract, including provisional data during a pending write.
function mount(disk = { data: null, writes: 0 }) {
    let cleanup, tool
    const kv = {
        async open(spec) {
            assert.equal(spec.name, 'dsh_calendar')
            assert.equal(spec.hasGlobal, true)
            assert.equal(disk.open, undefined)
            disk.open = true
            let current = structuredClone(disk.data)
            return {
                async loadAll() { return { global: current, tables: {} } },
                async setGlobal(value) {
                    current = value
                    await new Promise(resolve => setImmediate(resolve))
                    if (disk.fail) {
                        current = disk.data
                        throw new Error('ENOSPC')
                    }
                    disk.data = JSON.parse(JSON.stringify(value))
                    disk.writes++
                },
                async close() { delete disk.open },
            }
        },
    }
    const service = createCalendar({
        storage: { backend: { get(name) { assert.equal(name, 'json'); return { kv } } } },
        tools: { register(definition) { tool = definition } },
        effect(setup) { cleanup = setup() },
    })
    return { ...service, tool, disk, close: cleanup }
}

test('日历在主机注册一次，聊天与界面共用持久化数据，返回值隔离', async () => {
    const { tool, disk, run, close } = mount()
    assert.equal(tool.name, 'calendar')
    assert.equal(tool.host, 'independent')
    assert.equal(tool.isConcurrencySafe(LIST), true)
    assert.equal(tool.isConcurrencySafe({ action: 'add' }), false)
    assert.deepEqual(await run(LIST), { events: [] })
    const result = await tool.execute({ action: 'add', event: EXAM }, { agent: { id: 'session-a' } })
    const { id } = result.event
    assert.ok(id)
    assert.deepEqual(JSON.parse(tool.output.render({}, result)[0].text), result)
    result.event.title = '不应写入'
    const [event] = (await run(LIST)).events
    assert.equal(event.title, EXAM.title)
    event.completed[EXAM.date] = true
    const { events } = await tool.execute({ ...LIST, keyword: 'a203' }, { agent: { id: 'session-b' } })
    assert.equal(events[0].id, id)
    assert.deepEqual(events[0].completed, {})
    await close()
    await assert.rejects(run(LIST), /关闭/)
    const restarted = mount(disk)
    assert.deepEqual(await restarted.run(LIST), { events })
    assert.equal(disk.writes, 1)
    await restarted.close()
})

test('窗口只在持久化变更后收到日程，界面已读可由会话读回，退出释放待处理请求', { timeout: 2000 }, async () => {
    const service = mount()
    const channel = calendarChannel(service)
    const peer = { principal: { kind: 'owner' } }
    const controller = new AbortController()
    const send = (endpoint, payload) => channel.handle(endpoint, payload, controller.signal, peer)
    try {
        const { value } = await send('watch', {})
        const waiting = send('watch', { revision: value.revision })
        const date = today()
        const { event } = await service.tool.execute({ action: 'add', event: { title: '生日', kind: 'birthday', date } })
        const next = await waiting
        assert.notEqual(next.value.revision, value.revision)
        assert.deepEqual(next.value.events, [event])
        const read = await send('change', { action: 'ack', id: event.id, date })
        assert.ok(read.value.event.acknowledged[date])
        assert.deepEqual((await service.tool.execute(LIST)).events, read.value.events)
        const pending = send('watch', { revision: read.value.revision })
        controller.abort()
        assert.deepEqual((await pending).value, { revision: read.value.revision })
    } finally {
        channel.dispose()
        await service.close()
    }
})

test('考试表逐行校验，整批仅持久化一次，只有成功才通知', async () => {
    const { tool, disk, run, subscribe, close } = mount()
    const notified = []
    const unsubscribe = subscribe(() => notified.push(disk.writes))
    const batch = { action: 'add_many', events: [EXAM, { ...EXAM, title: '力学', date: '2027-01-08', time: '' }] }
    await assert.rejects(tool.execute(batch), /第 2 条.*考试/)
    assert.equal(disk.writes, 0)
    assert.deepEqual(await run(LIST), { events: [] })
    batch.events[1].time = '08:30'
    const { events } = await tool.execute(batch)
    assert.deepEqual(events, disk.data)
    assert.notEqual(events[0].id, events[1].id)
    assert.deepEqual(notified, [1])
    unsubscribe()
    const removed = await tool.execute({ action: 'delete', id: events[0].id })
    assert.deepEqual(removed.event, events[0])
    assert.deepEqual((await run(LIST)).events, [events[1]])
    assert.deepEqual(notified, [1])
    await close()
})

test('并发修改串行提交，不丢失字段，不接受伪造的 ID 与私有状态', async () => {
    const { run, tool, close } = mount()
    const [a, b] = await Promise.all([run({ action: 'add', event: EXAM }), tool.execute({ action: 'add', event: { ...EXAM, id: '假的', completed: { x: true } } })])
    const id = b.event.id
    assert.notEqual(id, '假的')
    assert.deepEqual(b.event.completed, {})
    await Promise.all([
        tool.execute({ action: 'update', id, event: { id: a.event.id, title: '电磁学' } }),
        run({ action: 'update', id, event: { location: 'B301', completed: { x: true } } }),
    ])
    const expected = { ...b.event, title: '电磁学', location: 'B301' }
    assert.deepEqual(await run(LIST), { events: [a.event, expected] })
    await assert.rejects(run({ action: 'delete', id: '不存在' }), /找不到/)
    await assert.rejects(run({ action: 'typo', id }), /无效/)
    await assert.rejects(run({ action: 'update', id, event: {} }), /字段/)
    assert.deepEqual(await run(LIST), { events: [a.event, expected] })
    await close()
})

test('范围含首尾，按关键词和类别筛选，重复事项可按单次已读、完成和恢复', async () => {
    const { run, tool, disk, close } = mount()
    const date = today()
    const next = addDays(date, 7)
    const { event } = await run({ action: 'add', event: { title: '周会', kind: 'meeting', date, repeat: 'weekly', reminders: [1440], notes: '准备 PPT' } })
    const id = event.id
    const args = { ...LIST, from: date, to: next, keyword: 'ppt', kind: 'meeting' }
    assert.equal((await tool.execute({ ...args, kind: 'exam' })).total, 0)
    assert.equal((await tool.execute({ ...LIST, from: next })).total, 1)
    assert.equal(reminders([event]).length, 1)
    const ack = await tool.execute({ action: 'ack', id, date })
    assert.equal(reminders([ack.event]).length, 0)
    await run({ action: 'complete', id, date })
    await assert.rejects(tool.execute({ action: 'delete', id, date }), /整条/)
    await assert.rejects(tool.execute({ action: 'complete', id, date: addDays(date, 1) }), /没有安排/)
    await close()
    const restarted = mount(disk)
    const { occurrences } = await restarted.tool.execute(args)
    assert.deepEqual(occurrences.map(item => [item.date, item.done]), [[date, true], [next, false]])
    const reopened = await restarted.tool.execute({ action: 'reopen', id, date })
    assert.equal(reminders([reopened.event]).length, 1)
    await restarted.close()
})

test('写入失败或调用取消后保持原值，后续请求继续，关闭前等待保存结束', async () => {
    const { disk, tool, run, subscribe, close } = mount()
    let changes = 0
    subscribe(() => changes++)
    const add = { action: 'add', event: EXAM }
    disk.fail = true
    const failed = run(add)
    const snapshot = run(LIST)
    await assert.rejects(failed, /保存失败/)
    assert.deepEqual(await snapshot, { events: [] })
    delete disk.fail
    await assert.rejects(tool.execute(add, { signal: AbortSignal.abort() }), { name: 'AbortError' })
    assert.equal(changes, 0)
    const saving = run(add)
    await close()
    assert.deepEqual(disk.data, [(await saving).event])
    assert.equal(changes, 1)
    assert.equal(disk.open, undefined)
})

test('长查询可翻页，日期和偏移量校验失败时不修改日程', async () => {
    const { tool, disk, close } = mount()
    await tool.execute({ action: 'add', event: { title: '读书会', date: '2027-01-01', repeat: 'weekly' } })
    const args = { ...LIST, from: '2027-01-01', to: '2027-12-31' }
    const first = await tool.execute(args)
    const last = await tool.execute({ ...args, offset: first.nextOffset })
    assert.equal(first.total, 53)
    assert.equal(last.nextOffset, undefined)
    assert.equal(first.occurrences.length + last.occurrences.length, 53)
    assert.equal(last.occurrences.at(-1).date, args.to)
    await assert.rejects(tool.execute({ ...args, to: '2027-02-29' }), /日期/)
    await assert.rejects(tool.execute({ ...args, offset: -1 }), /偏移量/)
    assert.equal(disk.writes, 1)
    await close()
})
