export type HolidayType =
  | 'public'
  | 'bank'
  | 'school'
  | 'observance'
  | 'optional'
  | 'international'
  | 'unofficial'
  | 'solar-term'

export interface Holiday {
  id: string
  date: string
  name: string
  nameEn?: string
  country: string
  countryName?: string
  type: HolidayType
  description?: string
  source: string
  religion?: string
}

export interface HolidaySource {
  name: string
  getHolidays(year: number, country?: string): Promise<Holiday[]>
  getSupportedCountries(): string[]
}

export const HOLIDAY_TYPE_LABELS_ZH: Record<HolidayType, string> = {
  public: '法定假日',
  bank: '银行假日',
  school: '学校假期',
  observance: '纪念日',
  optional: '可选假日',
  international: '国际日',
  unofficial: '非官方节日',
  'solar-term': '节气',
}

export const HOLIDAY_TYPE_LABELS_EN: Record<HolidayType, string> = {
  public: 'Public Holiday',
  bank: 'Bank Holiday',
  school: 'School Holiday',
  observance: 'Observance',
  optional: 'Optional',
  international: 'International Day',
  unofficial: 'Unofficial',
  'solar-term': 'Solar Term',
}

export function getHolidayTypeLabel(type: HolidayType, lang: 'zh' | 'en'): string {
  return lang === 'zh' ? HOLIDAY_TYPE_LABELS_ZH[type] : HOLIDAY_TYPE_LABELS_EN[type]
}

export const HOLIDAY_TYPE_COLORS: Record<HolidayType, string> = {
  public: '#e53e3e',
  bank: '#dd6b20',
  school: '#38a169',
  observance: '#805ad5',
  optional: '#718096',
  international: '#3182ce',
  unofficial: '#d69e2e',
  'solar-term': '#319795',
}
