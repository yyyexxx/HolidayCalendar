import type { HolidaySource, Holiday } from '@/types/holiday'
import Holidays from 'date-holidays'
import i18nData from '@/data/holiday-i18n.json'

// Build lookup: "country:date" → { zh, en }
const i18nLookup = new Map<string, { zh: string; en: string }>()
for (const entry of i18nData) {
  const key = `${entry.country}:${entry.date}`
  // Don't overwrite a better translation with "same as local" fallback
  const existing = i18nLookup.get(key)
  if (!existing || (entry.nameZh !== entry.nameEn)) {
    i18nLookup.set(key, { zh: entry.nameZh, en: entry.nameEn })
  }
}

export class DateHolidaysSource implements HolidaySource {
  readonly name = 'date-holidays'

  async getHolidays(year: number, country?: string): Promise<Holiday[]> {
    const hd = new Holidays()
    const countries = country ? [country] : Object.keys(hd.getCountries())
    const results: Holiday[] = []

    for (const cc of countries) {
      try {
        const countryHd = new Holidays(cc)
        const holidays = countryHd.getHolidays(year)
        const countryName = hd.getCountries()[cc] || cc

        for (const h of holidays) {
          const dateStr = h.date.split(' ')[0]
          const i18n = i18nLookup.get(`${cc}:${dateStr}`)

          results.push({
            id: `${cc}-${dateStr}-${h.name}`,
            date: dateStr,
            name: i18n?.zh || h.name,
            nameEn: i18n?.en || h.name,
            country: cc,
            countryName,
            type: h.type as Holiday['type'],
            source: this.name,
          })
        }
      } catch {
        // Skip countries that don't have data for this year
      }
    }

    return results
  }

  getSupportedCountries(): string[] {
    const hd = new Holidays()
    return Object.keys(hd.getCountries())
  }

  getCountryName(code: string): string {
    const hd = new Holidays()
    return hd.getCountries()[code] || code
  }
}
