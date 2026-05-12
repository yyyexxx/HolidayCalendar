import type { Holiday, HolidaySource, HolidayType } from '@/types/holiday'
import { HOLIDAY_TYPE_LABELS_ZH } from '@/types/holiday'

export class HolidayService {
  private sources: HolidaySource[] = []
  private cache = new Map<string, Holiday[]>()

  registerSource(source: HolidaySource): void {
    this.sources.push(source)
  }

  getSources(): HolidaySource[] {
    return this.sources
  }

  async loadYear(year: number, countries?: string[]): Promise<void> {
    const allHolidays: Holiday[] = []

    for (const source of this.sources) {
      try {
        const holidays = await source.getHolidays(year)
        allHolidays.push(...holidays)
      } catch {
        // Source failed, continue with others
      }
    }

    // Deduplicate by date + name
    const deduped = new Map<string, Holiday>()
    for (const h of allHolidays) {
      const key = `${h.date}-${h.name}`
      if (!deduped.has(key)) {
        deduped.set(key, h)
      }
    }

    // Index by date
    const byDate = new Map<string, Holiday[]>()
    for (const h of deduped.values()) {
      const existing = byDate.get(h.date) || []
      existing.push(h)
      byDate.set(h.date, existing)
    }

    // Store in cache
    for (const [date, holidays] of byDate) {
      this.cache.set(date, holidays)
    }
  }

  getHolidaysByDate(dateStr: string): Holiday[] {
    return this.cache.get(dateStr) || []
  }

  getHolidaysByMonth(year: number, month: number, filters?: {
    countries?: string[]
    types?: HolidayType[]
    search?: string
  }): Map<string, Holiday[]> {
    const result = new Map<string, Holiday[]>()
    const prefix = `${year}-${String(month + 1).padStart(2, '0')}`

    for (const [date, holidays] of this.cache) {
      if (!date.startsWith(prefix)) continue

      let filtered = holidays

      if (filters?.countries?.length) {
        filtered = filtered.filter((h) => filters.countries!.includes(h.country))
      }
      if (filters?.types?.length) {
        filtered = filtered.filter((h) => filters.types!.includes(h.type))
      }
      if (filters?.search) {
        const q = filters.search.toLowerCase()
        filtered = filtered.filter(
          (h) =>
            h.name.toLowerCase().includes(q) ||
            (h.nameEn && h.nameEn.toLowerCase().includes(q))
        )
      }

      if (filtered.length > 0) {
        result.set(date, filtered)
      }
    }

    return result
  }

  getCountries(): { code: string; name: string }[] {
    const countrySet = new Map<string, string>()
    for (const source of this.sources) {
      for (const code of source.getSupportedCountries()) {
        if (!countrySet.has(code)) {
          if (source instanceof Object && 'getCountryName' in source) {
            countrySet.set(code, (source as any).getCountryName(code))
          } else {
            countrySet.set(code, code)
          }
        }
      }
    }
    // Also from cache
    for (const holidays of this.cache.values()) {
      for (const h of holidays) {
        if (!countrySet.has(h.country) && h.countryName) {
          countrySet.set(h.country, h.countryName)
        }
      }
    }
    return [...countrySet.entries()].map(([code, name]) => ({ code, name }))
  }

  getHolidayTypes(): HolidayType[] {
    return Object.keys(HOLIDAY_TYPE_LABELS_ZH) as HolidayType[]
  }

  isLoaded(year: number, month: number): boolean {
    const prefix = `${year}-${String(month + 1).padStart(2, '0')}`
    for (const key of this.cache.keys()) {
      if (key.startsWith(prefix)) return true
    }
    return false
  }
}

export const holidayService = new HolidayService()
