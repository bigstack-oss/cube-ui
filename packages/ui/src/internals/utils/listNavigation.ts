/**
 * The index that ArrowDown, ArrowUp, Home or End moves to in a vertical list,
 * wrapping around its ends, or `undefined` for any other key or an empty list.
 * `currentIndex` is -1 when no item is active yet.
 */
export const getNavigationIndex = (
  key: string,
  currentIndex: number,
  count: number,
): number | undefined => {
  if (count === 0) return undefined

  switch (key) {
    case 'ArrowDown':
      return (currentIndex + 1) % count
    case 'ArrowUp':
      return currentIndex <= 0 ? count - 1 : currentIndex - 1
    case 'Home':
      return 0
    case 'End':
      return count - 1
    default:
      return undefined
  }
}

/**
 * The index of the item whose label starts with the typed text, or `undefined`.
 * The search starts at the current item and wraps around. One letter, typed
 * once or repeatedly, looks past the current item, so it steps through the
 * items that start with it.
 */
export const getTypeaheadIndex = (
  labels: string[],
  typedText: string,
  currentIndex: number,
): number | undefined => {
  const text = typedText.toLowerCase()
  const isOneLetter = [...text].every((letter) => letter === text[0])
  const query = isOneLetter ? text.slice(0, 1) : text
  if (!query) return undefined

  const start = Math.max(isOneLetter ? currentIndex + 1 : currentIndex, 0)

  for (let offset = 0; offset < labels.length; offset++) {
    const index = (start + offset) % labels.length
    if (labels[index]?.trim().toLowerCase().startsWith(query)) return index
  }
  return undefined
}
