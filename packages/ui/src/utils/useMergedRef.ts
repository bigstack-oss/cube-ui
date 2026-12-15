import { useCallback, type Ref, type RefCallback } from 'react'

type RefCleanup = () => void

const setRef = <T>(ref: Ref<T> | undefined, element: T | null) => {
  if (typeof ref === 'function') return ref(element)
  if (ref) ref.current = element
  return undefined
}

/**
 * One stable callback ref that sets both refs, so React does not detach and
 * reattach them on every render. A callback ref's React 19 cleanup is passed
 * through: when one returns a cleanup, React calls ours on unmount instead of
 * calling the ref with `null`, and ours clears both.
 */
export const useMergedRef = <T>(
  first: Ref<T> | undefined,
  second: Ref<T> | undefined,
): RefCallback<T> =>
  useCallback(
    (element: T | null) => {
      const cleanups = [setRef(first, element), setRef(second, element)]
      if (!cleanups.some((cleanup) => typeof cleanup === 'function')) {
        return undefined
      }
      return () => {
        ;[first, second].forEach((ref, index) => {
          const cleanup = cleanups[index]
          if (typeof cleanup === 'function') (cleanup as RefCleanup)()
          else setRef(ref, null)
        })
      }
    },
    [first, second],
  )
