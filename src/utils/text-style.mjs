import { styleText } from 'node:util'

/** @template T @typedef {T | readonly T[]} MaybeList */

/** @param {MaybeList<import('node:util').InspectColor>} format */
export function createStyle(format) {
  /** @param {string} text */
  return (text) => styleText(format, text)
}

/** @satisfies {readonly MaybeList<import('node:util').InspectColor>[]} */
const COLORS = [
  'red',
  'redBright',
  'yellow',
  'green',
  'cyan',
  'blue',
  'magenta',
]

export function createRainbowStyle() {
  let colorOffset = 0
  /** @param {string} text */
  return (text) =>
    Array.from(text)
      .map((t) => styleText(COLORS[colorOffset++ % COLORS.length], t))
      .join('')
}
