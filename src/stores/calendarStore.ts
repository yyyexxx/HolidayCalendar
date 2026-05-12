import { create } from 'zustand'
import type { HolidayType } from '@/types/holiday'
import type { CalendarView } from '@/types/calendar'

type Lang = 'zh' | 'en'

interface CalendarStore {
  currentYear: number
  currentMonth: number
  view: CalendarView
  selectedDate: string | null
  lang: Lang

  enabledCountries: string[]
  enabledTypes: HolidayType[]
  searchQuery: string

  goToPrevMonth: () => void
  goToNextMonth: () => void
  goToToday: () => void
  goToMonth: (year: number, month: number) => void
  selectDate: (date: string | null) => void
  setView: (view: CalendarView) => void
  setLang: (lang: Lang) => void

  toggleCountry: (code: string) => void
  toggleType: (type: HolidayType) => void
  setSearch: (query: string) => void
  clearFilters: () => void
}

const now = new Date()

export const useCalendarStore = create<CalendarStore>((set) => ({
  currentYear: now.getFullYear(),
  currentMonth: now.getMonth(),
  view: 'month',
  selectedDate: null,
  lang: 'zh',

  enabledCountries: [],
  enabledTypes: [],
  searchQuery: '',

  goToPrevMonth: () =>
    set((s) => {
      if (s.currentMonth === 0) {
        return { currentYear: s.currentYear - 1, currentMonth: 11 }
      }
      return { currentMonth: s.currentMonth - 1 }
    }),

  goToNextMonth: () =>
    set((s) => {
      if (s.currentMonth === 11) {
        return { currentYear: s.currentYear + 1, currentMonth: 0 }
      }
      return { currentMonth: s.currentMonth + 1 }
    }),

  goToToday: () =>
    set({
      currentYear: new Date().getFullYear(),
      currentMonth: new Date().getMonth(),
      selectedDate: `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}-${String(new Date().getDate()).padStart(2, '0')}`,
    }),

  goToMonth: (year, month) => set({ currentYear: year, currentMonth: month }),

  selectDate: (date) => set({ selectedDate: date }),

  setView: (view) => set({ view }),
  setLang: (lang) => set({ lang }),

  toggleCountry: (code) =>
    set((s) => ({
      enabledCountries: s.enabledCountries.includes(code)
        ? s.enabledCountries.filter((c) => c !== code)
        : [...s.enabledCountries, code],
    })),

  toggleType: (type) =>
    set((s) => ({
      enabledTypes: s.enabledTypes.includes(type)
        ? s.enabledTypes.filter((t) => t !== type)
        : [...s.enabledTypes, type],
    })),

  setSearch: (query) => set({ searchQuery: query }),

  clearFilters: () => set({ enabledCountries: [], enabledTypes: [], searchQuery: '' }),
}))
