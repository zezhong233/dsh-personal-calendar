import { randomUUID } from 'node:crypto'
import { DEFAULTS, daysBetween, normalizeEvent, occurrences, setStatus } from './engine.js'

const UNIT		= { name: 'dsh_calendar', version: 1, layout: 'single', tables: [], hasGlobal: true }
const PAGE_SIZE	= 50
const STATUS	= ['ack', 'complete', 'reopen']
const ACTIONS	= ['list', 'add', 'add_many', 'update', 'delete', ...STATUS]
const KIND		= { type: 'string', enum: Object.keys(DEFAULTS) }
const EVENT		= {
    type: 'object', additionalProperties: false,
    description: 'add 需要标题及日期，update 仅传变更字段。时间均为北京时间。',
    properties: {
        title: { type: 'string' },
        kind: KIND,
        date: { type: 'string', description: '首次公历日期 YYYY-MM-DD。农历可省略。' },
        time: { type: 'string', description: 'HH:mm，空串表示全天。考试必填。' },
        endTime: { type: 'string', description: '同日结束时间 HH:mm' },
        location: { type: 'string' },
        notes: { type: 'string' },
        repeat: { type: 'string', enum: ['none', 'weekly', 'monthly', 'yearly'], description: '生日默认每年重复。' },
        until: { type: 'string', description: '重复截止日期，含当天。空串取消限制。' },
        lunar: {
            description: '农历常月，每年换算。null 改回公历。',
            oneOf: [
                { type: 'object', properties: { month: { type: 'integer' }, day: { type: 'integer' } }, required: ['month', 'day'], additionalProperties: false },
                { type: 'null' },
            ],
        },
        reminders: {
            description: '提前分钟数，全天以 09:00 为准。空数组静默，null 使用类别默认值。',
            oneOf: [{ type: 'array', items: { type: 'integer' } }, { type: 'null' }],
        },
    },
}

function fields(input) {
    if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('请提供日程字段对象')
    if (!Object.keys(input).some(key => Object.hasOwn(EVENT.properties, key))) throw new Error('请提供要填写的日程字段')
    return input
}

// Work on a detached snapshot. One publish commits the entire import, including every exam.
function change(events, { action, id, date, event, events: batch }) {
    if (action === 'add' || action === 'add_many') {
        if (event !== undefined && batch !== undefined) throw new Error('单条日程和批量日程不能同时提交')
        const inputs = action === 'add' ? [event] : batch
        if (!Array.isArray(inputs) || !inputs.length) throw new Error('请提供非空的日程数组')
        const added = inputs.map((item, index) => {
            try {
                return normalizeEvent({ ...fields(item), id: randomUUID() })
            } catch (cause) {
                if (action === 'add') throw cause
                throw new Error(`第 ${index + 1} 条日程有误，整批未保存。${cause.message}`, { cause })
            }
        })
        events.push(...added)
        return action === 'add' ? { event: added[0] } : { events: added }
    }

    const index = events.findIndex(item => item.id === id)
    if (index < 0) throw new Error('找不到该日程，请先查询并核对日程 ID')
    const previous = events[index]
    if (STATUS.includes(action)) {
        if (!date) throw new Error('请指定本次日程的公历日期')
        events[index] = setStatus(previous, date, action)
    } else {
        if (date !== undefined) throw new Error('修改或删除会影响整条日程，请勿指定单次发生日期。改期请使用 event.date')
        if (action === 'delete') return { event: events.splice(index, 1)[0] }
        events[index] = normalizeEvent(fields(event), previous)
    }
    return { event: events[index] }
}

function query(events, { from, to = from, kind, keyword = '', offset = 0 }) {
    if (!Number.isSafeInteger(offset) || offset < 0) throw new Error('查询偏移量必须为非负整数')
    if (typeof keyword !== 'string') throw new Error('关键词必须为文本')
    if (kind !== undefined && !KIND.enum.includes(kind)) throw new Error('日程类别无效')
    const needle = keyword.trim().toLowerCase()
    const matches = events.filter(event => (!kind || event.kind === kind) &&
        (!needle || [event.title, event.location, event.notes].some(text => text.toLowerCase().includes(needle))))
    const expand = from !== undefined || to !== undefined
    if (expand && daysBetween(from, to) > 3660) throw new Error('请按每段不超过十年的范围分段查询')
    const rows = expand ? occurrences(matches, from, to) : matches
    const page = rows.slice(offset, offset + PAGE_SIZE)
    const result = { [expand ? 'occurrences' : 'events']: page, total: rows.length }
    if (offset + page.length < rows.length) result.nextOffset = offset + page.length
    return result
}

function calendarTool(run) {
    return {
        name: 'calendar', host: 'independent',
        description: '查询和维护跨会话共享的 DSH 私人日历，提醒仅在 DSH 内显示。只按用户要求改动。录入考试表截图时逐行核对课程、日期、起止时间、考场和座位号（写入 notes），先查重，不清楚的内容先询问，勿猜测。',
        parameters: {
            type: 'object', required: ['action'], additionalProperties: false,
            properties: {
                action: { type: 'string', enum: ACTIONS, description: 'update 和 delete 影响整条日程，含所有重复。ack 已读，complete 完成，reopen 取消完成，均仅针对指定的一次。' },
                id: { type: 'string', description: '修改、删除、标记前用 list 确认唯一 ID。' },
                date: { type: 'string', description: 'ack、complete、reopen 的单次发生日期 YYYY-MM-DD' },
                event: EVENT,
                events: { type: 'array', items: EVENT, description: 'add_many 批量新增，每项同 event，整批校验后一次保存。' },
                from: { type: 'string', description: 'list 按日期展开重复，起始日 YYYY-MM-DD。省略时列出原始日程。' },
                to: { type: 'string', description: 'list 结束日，含当天。默认同 from。' },
                kind: KIND,
                keyword: { type: 'string', description: 'list 在标题、地点和备注中搜索。' },
                offset: { type: 'integer', description: 'list 翻页时传入上次返回的 nextOffset。' },
            },
        },
        output: {
            schema: { type: 'object', additionalProperties: true },
            render: (args, value) => [{ type: 'text', text: JSON.stringify(value) }],
        },
        isConcurrencySafe: args => args?.action === 'list',
        async execute(args, exec) {
            const result = await run(args, exec?.signal)
            return args.action === 'list' ? query(result.events, args) : result
        },
    }
}

export function createCalendar(ctx) {
    const listeners = new Set()
    let unit
    let closed = false
    let pending = Promise.resolve()

    async function transact(request, signal) {
        if (!ACTIONS.includes(request?.action)) throw new Error('日历操作无效')
        signal?.throwIfAborted()
        let events
        try {
            unit ??= await ctx.storage.backend.get('json').kv.open(UNIT)
            events = structuredClone((await unit.loadAll()).global ?? [])
        } catch (cause) {
            throw new Error('无法读取本地日历，请检查 DSH 存储', { cause })
        }
        if (!Array.isArray(events) || events.some(item => !item?.id)) throw new Error('日历数据格式异常，已停止写入')
        if (request.action === 'list') return { events }

        const result = change(events, request)
        signal?.throwIfAborted()
        try {
            await unit.setGlobal(events)
        } catch (cause) {
            throw new Error('日历保存失败，请检查本地存储后重新查询', { cause })
        }
        // Listener failures must never turn a durable write into a retryable operation.
        for (const fn of listeners) Promise.resolve().then(fn).catch(error => console.error('日历更新通知失败', error))
        return structuredClone(result)
    }

    // The JSON backend requires its caller to serialize even reads during a pending write.
    async function run(request, signal) {
        if (closed) throw new Error('日历插件已关闭')
        const operation = pending.then(() => transact(request, signal))
        pending = operation.catch(() => {})
        return operation
    }

    function subscribe(fn) {
        listeners.add(fn)
        return () => listeners.delete(fn)
    }

    ctx.effect(() => async () => {
        closed = true
        await pending
        listeners.clear()
        await unit?.close()
    })
    ctx.tools.register(calendarTool(run))
    return { run, subscribe }
}
