import dayjs from 'dayjs'
import utc from 'dayjs/plugin/utc'
import { freezeDate } from './freezeDate'

dayjs.extend(utc)

const fixed = '2026-01-01T09:00:00.000Z'

describe('freezeDate', () => {
  let restore: (() => void) | undefined

  afterEach(() => {
    restore?.()
    restore = undefined
  })

  it('makes "now" the fixed time', () => {
    restore = freezeDate(fixed)

    expect(new Date().toISOString()).toBe(fixed)
    expect(Date.now()).toBe(Date.parse(fixed))
    expect(dayjs.utc().utcOffset('+08:00').format('YYYY/MM/DD HH:mm:ss')).toBe(
      '2026/01/01 17:00:00',
    )
  })

  it('keeps Date working for explicit values', () => {
    restore = freezeDate(fixed)

    expect(new Date(0).toISOString()).toBe('1970-01-01T00:00:00.000Z')
    expect(new Date(2020, 1, 3).getMonth()).toBe(1)
    expect(new Date()).toBeInstanceOf(Date)
  })

  it('restores the real clock', () => {
    const RealDate = Date
    freezeDate(fixed)()

    expect(Date).toBe(RealDate)
    expect(new Date().toISOString()).not.toBe(fixed)
  })
})
