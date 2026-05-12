import { useCalendarStore } from '@/stores/calendarStore'
import { t } from '@/i18n/ui'

export function WeekdayHeader() {
  const lang = useCalendarStore((s) => s.lang)
  const ui = t(lang)

  return (
    <div className="grid grid-cols-7 mb-1">
      {ui.weekdays.map((label, i) => (
        <div
          key={label}
          className={`text-center text-[10px] lg:text-xs font-medium py-1 lg:py-2 ${
            i >= 5 ? 'text-red-400' : 'text-gray-500 dark:text-gray-400'
          }`}
        >
          {label}
        </div>
      ))}
    </div>
  )
}
