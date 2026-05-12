import type { HolidaySource, Holiday } from '@/types/holiday'

export class StaticJSONSource implements HolidaySource {
  readonly name = 'static-json'
  private data: Holiday[] = []

  constructor(data: Holiday[]) {
    this.data = data
  }

  async getHolidays(_year: number): Promise<Holiday[]> {
    return this.data
  }

  getSupportedCountries(): string[] {
    return [...new Set(this.data.map((h) => h.country))]
  }
}
