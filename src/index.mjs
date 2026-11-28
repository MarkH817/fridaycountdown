#!/usr/bin/env node

import info from '#package.json' with { type: 'json' }
import { parse } from '#utils/args.mjs'
import {
  addDays,
  DAY_OF_WEEK,
  daysUntilFriday,
  formatDate,
  formatRelativeDays,
} from '#utils/date.mjs'
import { deprecateRed } from '#utils/deprecate.mjs'
import { randomItem } from '#utils/random.mjs'
import { createRainbowStyle, createStyle } from '#utils/text-style.mjs'

const args = parse(process.argv.slice(2))

if (args.version) {
  console.log(info.version)
  process.exit(0)
}
if (args.red) {
  deprecateRed()
}

const today = new Date()

const style =
  today.getDay() === DAY_OF_WEEK.FRIDAY
    ? createRainbowStyle()
    : createStyle(args.red ? 'red' : 'cyan')
/** @param {string} text */
const log = (text) => console.log(style(text))

log(`~~Countdown to Friday~~`)
log(`Today is ${formatDate(today)}.`)
if (today.getDay() === DAY_OF_WEEK.FRIDAY) {
  log('Yippee!')
} else {
  switch (today.getDay()) {
    case DAY_OF_WEEK.SUNDAY:
      log(`Be brave against those Sunday Scaries.`)
      break
    case DAY_OF_WEEK.MONDAY:
      log(`We've survived many Mondays. You're not alone.`)
      break
    case DAY_OF_WEEK.TUESDAY:
      log(
        randomItem([
          // Source: Tumblr @chickensnack
          `🐶 Tuesday again? No problem.`,
          // Source: YouTube @BrianJordanAlvarez - "The Gay and Wondrous Life of Caleb Gallo - Episode 1"
          'Oh, Tuesday, light me up.',
        ]),
      )
      break
    case DAY_OF_WEEK.WEDNESDAY:
      log(
        randomItem([
          // Source: Tumblr @kidpix2
          `🐸 It is Wednesday, my dudes.`,
          // Source: "Update Day - Nirvana the Band the Show"
          `Happy Wii Shop Wednesday!`,
          `It's Wet Beast Wednesday!`,
        ]),
      )
      break
    case DAY_OF_WEEK.THURSDAY:
      // Source: "Out of Touch" by Hall & Oates / Tumblr @notlikingbestgirl / @howtobake
      log(`It's Out of Touch Thursday!`)
      break
    case DAY_OF_WEEK.SATURDAY:
      // Source: Tumblr @bearotonin-international
      log(`Happy Salmon Slammin' Saturday!`)
      break
  }

  const daysBeforeFriday = daysUntilFriday(today)
  const nextFriday = addDays(today, daysBeforeFriday)
  log(`${formatDate(nextFriday)} is ${formatRelativeDays(daysBeforeFriday)}!`)
}
