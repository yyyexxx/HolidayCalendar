import { getHolidayTypeLabel, HOLIDAY_TYPE_COLORS } from '@/types/holiday'
import type { HolidayType } from '@/types/holiday'
import type { Holiday } from '@/types/holiday'
import { useCalendarStore } from '@/stores/calendarStore'

interface Props {
  holidays: Holiday[]
  enabledTypes: HolidayType[]
  enabledCountries: string[]
  onToggleType: (type: HolidayType) => void
  onToggleCountry: (code: string) => void
  onClear: () => void
  typeLabel: string
  countryLabel: string
  clearLabel: string
}

export function FilterBar({
  holidays,
  enabledTypes,
  enabledCountries,
  onToggleType,
  onToggleCountry,
  onClear,
  typeLabel,
  countryLabel,
  clearLabel,
}: Props) {
  const lang = useCalendarStore((s) => s.lang)
  const types = Object.keys(HOLIDAY_TYPE_COLORS) as HolidayType[]
  const countries = [...new Set(holidays.map((h) => ({ code: h.country, name: h.countryName || h.country })))]
  const hasFilters = enabledTypes.length > 0 || enabledCountries.length > 0

  return (
    <div className="space-y-3">
      <div>
        <div className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1.5">{typeLabel}</div>
        <div className="flex flex-wrap gap-1">
          {types.map((type) => (
            <button
              key={type}
              onClick={() => onToggleType(type)}
              className={`text-xs px-2 py-1 rounded-full border transition-colors
                ${enabledTypes.includes(type)
                  ? 'border-blue-400 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300'
                  : 'border-gray-200 dark:border-gray-600 text-gray-500 dark:text-gray-400 hover:border-gray-300'
                }`}
            >
              {getHolidayTypeLabel(type, lang)}
            </button>
          ))}
        </div>
      </div>

      {countries.length > 0 && (
        <div>
          <div className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1.5">{countryLabel}</div>
          <div className="flex flex-wrap gap-1 max-h-32 overflow-y-auto">
            {countries.slice(0, 60).map(({ code, name }) => (
              <button
                key={code}
                onClick={() => onToggleCountry(code)}
                className={`text-xs px-2 py-0.5 rounded-full border transition-colors
                  ${enabledCountries.includes(code)
                    ? 'border-green-400 bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300'
                    : 'border-gray-200 dark:border-gray-600 text-gray-500 dark:text-gray-400 hover:border-gray-300'
                  }`}
              >
                {name}
              </button>
            ))}
          </div>
        </div>
      )}

      {hasFilters && (
        <button
          onClick={onClear}
          className="text-xs text-red-500 hover:text-red-600 dark:text-red-400"
        >
          {clearLabel}
        </button>
      )}
    </div>
  )
}
