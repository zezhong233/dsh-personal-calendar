import test from 'node:test'
import assert from 'node:assert/strict'
import { almanac } from '../ui/almanac.js'
import { termDates } from '../ui/terms.js'

test('节气表每年包含 24 个不同节气，每个月两个', () => {
    assert.equal(termDates.length, 200)
    for (const [i, code] of termDates.entries()) {
        assert.match(code, /^\d{24}$/)
        const names = new Set()
        for (let month = 1; month <= 12; month++) {
            const terms = []
            for (let day = 1; day <= 28; day++) {
                const { term } = almanac(`${1901+i}-${String(month).padStart(2,'0')}-${String(day).padStart(2,'0')}`)
                if (term) terms.push(term)
            }
            assert.equal(terms.length, 2)
            terms.forEach(term => names.add(term))
        }
        assert.equal(names.size, 24)
    }
})

test('2027 年腊月初十、立春、除夕和春节连续日期正确', () => {
    assert.deepEqual(almanac('2027-01-17').lunar, { month: 12, day: 10, leap: false })
    assert.equal(almanac('2027-02-04').term, '立春')
    assert.equal(almanac('2027-02-05').lunar.day, 29)
    assert.deepEqual(almanac('2027-02-05').festivals, ['除夕'])
    assert.deepEqual(almanac('2024-02-09').festivals, ['除夕'])
    assert.deepEqual(almanac('2027-02-06').festivals, ['春节'])
    assert.deepEqual(almanac('2027-02-20').festivals, ['元宵节'])
})

test('公历节日、农历节日与节气可同日共存，闰月不重复庆祝', () => {
    assert.deepEqual(almanac('2020-10-01').festivals, ['中秋节', '国庆节'])
    assert.deepEqual(almanac('2027-08-08').festivals, ['七夕'])
    assert.equal(almanac('2027-08-08').term, '立秋')
    assert.deepEqual(almanac('2027-06-09').festivals, ['端午节'])
    assert.deepEqual(almanac('2027-09-15').festivals, ['中秋节'])
    assert.equal(almanac('2027-04-05').term, '清明')
    assert.deepEqual(almanac('2027-04-05').festivals, ['清明节'])
    assert.equal(almanac('2026-12-22').term, '冬至')
    assert.equal(almanac('2009-06-27').lunar.leap, true)
    assert.deepEqual(almanac('2009-06-27').festivals, [])
})
