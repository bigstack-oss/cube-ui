import { cva } from 'class-variance-authority'
import type { ClassValue } from 'class-variance-authority/types'
import type { CubeModalSize } from './cubeModalTypes'

export const backdrop = cva(
  [
    'fixed left-0 top-0 h-dvh w-dvw bg-[rgba(0,26,104,0.1)]',
    'transition-[opacity,visibility] duration-[var(--cube-duration-base)] motion-reduce:transition-none',
  ],
  {
    variants: {
      isOpen: {
        true: 'pointer-events-auto visible opacity-100',
        false: 'pointer-events-none invisible opacity-0',
      },
    },
  },
)

// For now the modal content stays mounted even when the modal is closed.
// This is because we use CSS properties (opacity, visibility and pointer-events)
// for a simple, smooth transition without dealing with JS animations. Visibility
// is transitioned with opacity, so it only turns hidden once the fade-out ends;
// a hidden modal is then neither focusable nor visible to UI test automation.
// Opening is the other way round: visibility switches at once (its duration is 0)
// while opacity fades in. A transition starts from the old value, so a 200ms
// visibility transition would keep the dialog hidden, and unable to take focus,
// for the first frames after it opens.
// With reduced motion, `motion-reduce:transition-none` removes the transition
// property itself, so neither duration applies: the modal shows and hides at
// once, visibility included. Keep it on the same list as the transition.
// Consider switching to a JS-based solution if performance becomes an issue.
export const modal = cva(
  [
    'fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2',
    'max-h-[calc(100dvh-80px)] min-h-[204px] max-w-[min(1080px,_100dvw)]',
    'flex flex-col outline-none',
    'rounded-[5px] border border-functional-border-divider bg-scene-white shadow-xs',
    'transition-[opacity,visibility] motion-reduce:transition-none',
  ],
  {
    variants: {
      size: {
        sm: 'w-2/5',
        md: 'w-[70%]',
      } satisfies Record<CubeModalSize, ClassValue>,
      isOpen: {
        true: 'pointer-events-auto visible opacity-100 [transition-duration:var(--cube-duration-base),0ms]',
        false:
          'pointer-events-none invisible opacity-0 [transition-duration:var(--cube-duration-base),var(--cube-duration-base)]',
      },
    },
  },
)
