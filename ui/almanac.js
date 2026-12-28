import { addDays, lunarOf } from '../engine.js'
import { termDates } from './terms.js'

const solarTerms = '小寒 大寒 立春 雨水 惊蛰 春分 清明 谷雨 立夏 小满 芒种 夏至 小暑 大暑 立秋 处暑 白露 秋分 寒露 霜降 立冬 小雪 大雪 冬至'.split(' ')
const solarFestivals = {
    '01-01': '元旦', '03-08': '妇女节', '03-12': '植树节', '05-01': '劳动节', '05-04': '青年节',
    '06-01': '儿童节', '07-01': '建党节', '08-01': '建军节', '09-10': '教师节', '10-01': '国庆节',
}
const lunarFestivals = {
    '1-1': '春节', '1-15': '元宵节', '2-2': '龙抬头', '3-3': '上巳节', '5-5': '端午节',
    '7-7': '七夕', '7-15': '中元节', '8-15': '中秋节', '9-9': '重阳节', '12-8': '腊八节',
    '12-23': '北方小年', '12-24': '南方小年',
}

export function almanac(date) {
    const [year, month, day] = date.split('-').map(Number)
    const code = termDates[year - 1901]
    const index = (month - 1) * 2 + Number(day > 15)
    const term = code && day === Number(code[index]) + (index % 2) * 16 ? solarTerms[index] : ''
    const lunar = lunarOf(date)
    const festivals = []
    if (lunar && !lunar.leap) {
        const name = lunarFestivals[`${lunar.month}-${lunar.day}`]
        if (name) festivals.push(name)
    }
    if (lunar?.month === 12 && lunar.day >= 29) {
        const next = lunarOf(addDays(date, 1))
        if (next?.month === 1 && next.day === 1) festivals.push('除夕')
    }
    const fixed = solarFestivals[date.slice(5)]
    if (fixed) festivals.push(fixed)
    if (term === '清明') festivals.push('清明节')
    return { lunar, festivals, term }
}
