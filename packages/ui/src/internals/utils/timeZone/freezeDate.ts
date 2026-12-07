/**
 * Freezes "now" at the given time: `new Date()` and `Date.now()` return it,
 * while `new Date(value)` and the other `Date` methods work as usual. Returns
 * a function that restores the real clock.
 *
 * For stories that show a live clock, so visual tests (Chromatic) capture the
 * same picture every time. Use it as a story's `beforeEach`, which runs the
 * returned cleanup when the story unmounts:
 *
 * ```ts
 * beforeEach: () => freezeDate('2026-01-01T09:00:00Z')
 * ```
 */
export const freezeDate = (isoTime: string): (() => void) => {
  const RealDate = globalThis.Date
  const fixedTime = RealDate.parse(isoTime)

  globalThis.Date = new Proxy(RealDate, {
    construct: (target, args) =>
      Reflect.construct(target, args.length > 0 ? args : [fixedTime]),
    get: (target, property, receiver) =>
      property === 'now'
        ? () => fixedTime
        : Reflect.get(target, property, receiver),
  })

  return () => {
    globalThis.Date = RealDate
  }
}
