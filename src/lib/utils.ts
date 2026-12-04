import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...values: ClassValue[]) {
  return twMerge(clsx(values))
}

export function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

export function formatShortNumber(value: number) {
  return new Intl.NumberFormat('en', {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(value)
}

export function formatMonthYear(value?: string | null) {
  if (!value) {
    return 'Unknown patch cycle'
  }

  return new Intl.DateTimeFormat('en-ZA', {
    month: 'short',
    year: 'numeric',
  }).format(new Date(value))
}

export function daysSince(value?: string | null) {
  if (!value) {
    return Number.POSITIVE_INFINITY
  }

  const today = new Date()
  const date = new Date(value)
  const difference = today.getTime() - date.getTime()
  return Math.floor(difference / (1000 * 60 * 60 * 24))
}

interface BirthdayStats {
  age: number
  ageProgress: number
  xpProgress: number
  daysElapsed: number
  daysInYear: number
  isBirthday: boolean
  daysUntilBirthday: number
}

export function getBirthdayStats(birthDate: string, reference = new Date()): BirthdayStats {
  // Calendar-day progress in the owner's timezone; UTC stamps avoid DST drift.
  const parts = new Intl.DateTimeFormat('en-ZA', {
    timeZone: 'Africa/Johannesburg', year: 'numeric', month: 'numeric', day: 'numeric',
  }).formatToParts(reference)
  const part = (type: Intl.DateTimeFormatPartTypes) => Number(parts.find((item) => item.type === type)?.value)
  const year = part('year')
  const [birthYear, birthMonth, birthDay] = birthDate.split('-').map(Number)
  const today = Date.UTC(year, part('month') - 1, part('day'))
  const birthdayThisYear = Date.UTC(year, birthMonth - 1, birthDay)
  const hasHadBirthday = today >= birthdayThisYear
  const age = Math.max(0, year - birthYear - (hasHadBirthday ? 0 : 1))
  const lastBirthday = Date.UTC(year - (hasHadBirthday ? 0 : 1), birthMonth - 1, birthDay)
  const nextBirthday = Date.UTC(year + (hasHadBirthday ? 1 : 0), birthMonth - 1, birthDay)
  const day = 86_400_000
  const daysElapsed = Math.round((today - lastBirthday) / day)
  const daysInYear = Math.round((nextBirthday - lastBirthday) / day)
  return {
    age,
    ageProgress: clamp(age / 200 * 100, 0, 100),
    xpProgress: clamp(daysElapsed / daysInYear * 100, 0, 100),
    daysElapsed,
    daysInYear,
    isBirthday: today === birthdayThisYear,
    daysUntilBirthday: Math.round((nextBirthday - today) / day),
  }
}
