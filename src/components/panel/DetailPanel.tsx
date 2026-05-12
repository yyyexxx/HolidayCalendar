import { useCalendar } from '@/hooks/useCalendar'
import { useCalendarStore } from '@/stores/calendarStore'
import { t } from '@/i18n/ui'
import { Legend } from './Legend'
import { SearchBar } from './SearchBar'
import { FilterBar } from './FilterBar'
import { HolidayCard } from './HolidayCard'

function PanelContent() {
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
  )
}

export function DetailPanel() {
  const cal = useCalendar()
  const { selectedDate, selectDate } = cal

  return (
    <>
      {/* Desktop sidebar — always visible */}
      <div className="hidden lg:block w-80 shrink-0 border-l border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 overflow-y-auto">
        <PanelContent />
      </div>

      {/* Mobile bottom sheet — visible when date selected */}
      {selectedDate && (
        <>
          <div
            className="fixed inset-0 z-20 bg-black/40 lg:hidden"
            onClick={() => selectDate(null)}
          />
          <div className="fixed inset-x-0 bottom-0 z-30 lg:hidden
                          max-h-[75vh] overflow-y-auto
                          rounded-t-2xl shadow-xl
                          bg-gray-50 dark:bg-gray-900
                          animate-slide-up">
            <div className="sticky top-0 flex justify-center pt-3 pb-1 bg-gray-50 dark:bg-gray-900 rounded-t-2xl">
              <div className="w-10 h-1 rounded-full bg-gray-300 dark:bg-gray-600" />
            </div>
            <PanelContent />
          </div>
        </>
      )}
    </>
  )
}
