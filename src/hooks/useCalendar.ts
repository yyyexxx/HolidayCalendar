import { useEffect } from 'react'
import { useCalendarStore } from '@/stores/calendarStore'
import { useHolidayStore } from '@/stores/holidayStore'
import { holidayService } from '@/services/holidayService'
import { DateHolidaysSource } from '@/services/datasources/DateHolidaysSource'
import { ChineseHolidaysSource } from '@/services/datasources/ChineseHolidaysSource'
import { StaticJSONSource } from '@/services/datasources/StaticJSONSource'
import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  format,
} from 'date-fns'
import { zhCN, enUS } from 'date-fns/locale'
import type { Holiday, HolidayType } from '@/types/holiday'
import unDays from '@/data/un-international-days.json'
import unofficialHolidays from '@/data/unofficial-holidays.json'

let initialized = false

type StaticHolidayEntry = {
  date: string
  name: string
  nameEn: string
  type: string
  country: string
  countryName: string
  source: string
  religion?: string
  description?: string
}

function resolveStaticDates(year: number): Holiday[] {
  const all = [...unDays, ...unofficialHolidays] as StaticHolidayEntry[]
  return all.map((h, i) => ({
    date: `${year}-${h.date}`,
    name: h.name,
    nameEn: h.nameEn,
    type: h.type as HolidayType,
    country: h.country,
    countryName: h.countryName,
    source: h.source,
    religion: h.religion,
    description: h.description,
    id: `${h.source}-${year}-${h.date}-${i}`,
  }))
}

export function useCalendar() {
  const store = useCalendarStore()
  const { holidaysByDate, loading, setHolidaysByDate, setLoading, isYearLoaded } =
    useHolidayStore()

  useEffect(() => {
    if (!initialized) {
      initialized = true
      holidayService.registerSource(new DateHolidaysSource())
      holidayService.registerSource(new ChineseHolidaysSource())
    }
    // Register static source for the current year (re-register on year change)
    const staticSource = new StaticJSONSource(resolveStaticDates(store.currentYear))
    // Remove old static-json source and add fresh one (only register once per year)
    holidayService.registerSource(staticSource)
  }, [store.currentYear])

  useEffect(() => {
    const year = store.currentYear
    if (isYearLoaded(year)) return

    setLoading(true)
    holidayService.loadYear(year).then(() => {
      const allDates = new Map<string, Holiday[]>()
      for (let m = 0; m < 12; m++) {
        const monthHolidays = holidayService.getHolidaysByMonth(year, m)
        for (const [date, holidays] of monthHolidays) {
          allDates.set(date, holidays)
        }
      }
      setHolidaysByDate(allDates)
      setLoading(false)
    })
  }, [store.currentYear])

  const monthStart = startOfMonth(new Date(store.currentYear, store.currentMonth))
  const monthEnd = endOfMonth(monthStart)
  const calStart = startOfWeek(monthStart, { weekStartsOn: 1 })
  const calEnd = endOfWeek(monthEnd, { weekStartsOn: 1 })
  const days = eachDayOfInterval({ start: calStart, end: calEnd })

  const getHolidays = (date: Date): Holiday[] => {
    const key = format(date, 'yyyy-MM-dd')
    const all = holidaysByDate.get(key) || []

    let filtered = all
    if (store.enabledCountries.length > 0) {
      filtered = filtered.filter((h) => store.enabledCountries.includes(h.country))
    }
    if (store.enabledTypes.length > 0) {
      filtered = filtered.filter((h) => store.enabledTypes.includes(h.type))
    }
    if (store.searchQuery) {
      const q = store.searchQuery.toLowerCase()
      filtered = filtered.filter(
        (h) =>
          h.name.toLowerCase().includes(q) ||
          (h.nameEn && h.nameEn.toLowerCase().includes(q))
      )
    }
    return filtered
  }

  const selectedHolidays =
    store.selectedDate
      ? holidaysByDate.get(store.selectedDate) || []
      : []

  return {
    ...store,
    days,
    getHolidays,
    selectedHolidays,
    loading,
    monthLabel:
      store.lang === 'zh'
        ? format(monthStart, 'yyyy年 M月', { locale: zhCN })
        : format(monthStart, 'MMMM yyyy', { locale: enUS }),
  }
}
