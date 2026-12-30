export const cubeLogConsoleCopyVariants = ['text', 'icon'] as const

export type CubeLogConsoleCopyVariant =
  (typeof cubeLogConsoleCopyVariants)[number]
