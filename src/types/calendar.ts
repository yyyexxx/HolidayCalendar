import type { HolidayType } from './holiday'

export type CalendarView = 'month' | 'week' | 'day' | 'year' | 'agenda'

export interface FilterState {
  enabledCountries: string[]
  enabledTypes: HolidayType[]
  searchQuery: string
}

export const WEEKDAY_LABELS = ['一', '二', '三', '四', '五', '六', '日']
