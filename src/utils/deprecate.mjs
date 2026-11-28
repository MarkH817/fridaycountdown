import { deprecate } from 'node:util'

export const deprecateRed = deprecate(
  () => void 0,
  '-r / --red will be removed in a future version',
)
