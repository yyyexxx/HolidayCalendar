import type { HolidaySource, Holiday } from '@/types/holiday'
import { holiday } from '@kang8/chinese-holidays'

export class ChineseHolidaysSource implements HolidaySource {
  readonly name = 'chinese-holidays'

  async getHolidays(year: number): Promise<Holiday[]> {
    const results: Holiday[] = []
    const seen = new Set<string>()

    for (let month = 0; month < 12; month++) {
      const daysInMonth = new Date(year, month + 1, 0).getDate()
      for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(year, month, day)
        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`

        if (holiday.isPublicHoliday(date)) {
          const name = holiday.publicHolidayName(date)
          if (name && !seen.has(dateStr)) {
            seen.add(dateStr)
            results.push({
              id: `cn-public-${dateStr}`,
              date: dateStr,
              name,
              country: 'CN',
              countryName: '中国',
              type: 'public',
              source: this.name,
            })
          }
        }

        if (holiday.isPublicWorkday(date)) {
          results.push({
            id: `cn-workday-${dateStr}`,
            date: dateStr,
            name: '调休补班',
            country: 'CN',
            countryName: '中国',
            type: 'observance',
            source: this.name,
          })
        }
      }
    }

    return results
  }

  getSupportedCountries(): string[] {
    return ['CN']
  }
}
