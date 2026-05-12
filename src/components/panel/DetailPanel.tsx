import { useCalendar } from '@/hooks/useCalendar'
import { useCalendarStore } from '@/stores/calendarStore'
import { t } from '@/i18n/ui'
import { Legend } from './Legend'
import { SearchBar } from './SearchBar'
import { FilterBar } from './FilterBar'
import { HolidayCard } from './HolidayCard'

export function DetailPanel() {
  const cal = useCalendar()
  const lang = useCalendarStore((s) => s.lang)
  const ui = t(lang)
  const {
    selectedDate,
    selectedHolidays,
    enabledTypes,
    enabledCountries,
    searchQuery,
    toggleType,
    toggleCountry,
    clearFilters,
    setSearch,
    selectDate,
  } = cal

  return (
    <div className="w-80 shrink-0 border-l border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 overflow-y-auto">
      <div className="p-4 space-y-4">
        <Legend />

        <SearchBar value={searchQuery} onChange={setSearch} placeholder={ui.searchPlaceholder} />

        {selectedDate ? (
          <>
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                {selectedDate}
              </h3>
              <button
                onClick={() => selectDate(null)}
                className="text-xs text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                {ui.close}
              </button>
            </div>

            <FilterBar
              holidays={selectedHolidays}
              enabledTypes={enabledTypes}
              enabledCountries={enabledCountries}
              onToggleType={toggleType}
              onToggleCountry={toggleCountry}
              onClear={clearFilters}
              typeLabel={ui.filterType}
              countryLabel={ui.filterCountry}
              clearLabel={ui.clearFilters}
            />

            <div className="text-xs text-gray-400">
              {ui.totalHolidays(selectedHolidays.length)}
            </div>

            <div className="space-y-2">
              {selectedHolidays.map((h) => (
                <HolidayCard key={h.id} holiday={h} lang={lang} />
              ))}
            </div>

            {selectedHolidays.length === 0 && (
              <div className="text-sm text-gray-400 dark:text-gray-500 text-center py-8">
                {ui.noHolidays}
              </div>
            )}
          </>
        ) : (
          <div className="text-sm text-gray-400 dark:text-gray-500 text-center py-12">
            {ui.clickHint}<br />{ui.clickHintSub}
          </div>
        )}
      </div>
    </div>
  )
}
