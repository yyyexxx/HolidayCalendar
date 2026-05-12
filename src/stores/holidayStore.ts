import { create } from 'zustand'
import type { Holiday } from '@/types/holiday'

interface HolidayStore {
  holidaysByDate: Map<string, Holiday[]>
  loading: boolean
  loadedYears: Set<number>

  setHolidaysByDate: (data: Map<string, Holiday[]>) => void
  setLoading: (loading: boolean) => void
  getHolidays: (date: string) => Holiday[]
  isYearLoaded: (year: number) => boolean
}

export const useHolidayStore = create<HolidayStore>((set, get) => ({
  holidaysByDate: new Map(),
  loading: false,
  loadedYears: new Set(),

  setHolidaysByDate: (data) => set({ holidaysByDate: data }),

  setLoading: (loading) => set({ loading }),

  getHolidays: (date) => get().holidaysByDate.get(date) || [],

  isYearLoaded: (year) => get().loadedYears.has(year),
}))
