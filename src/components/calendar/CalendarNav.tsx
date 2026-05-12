import { useCalendarStore } from '@/stores/calendarStore'
import { t } from '@/i18n/ui'

interface Props {
  monthLabel: string
  onPrev: () => void
  onNext: () => void
  onToday: () => void
}

export function CalendarNav({ monthLabel, onPrev, onNext, onToday }: Props) {
  const lang = useCalendarStore((s) => s.lang)
  const ui = t(lang)

  return (
    <div className="flex items-center justify-between mb-2 lg:mb-4">
      <button
        onClick={onToday}
        className="px-2 py-1 lg:px-3 lg:py-1.5 text-xs lg:text-sm rounded-lg border border-gray-200 dark:border-gray-600
                   hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300"
      >
        {ui.today}
      </button>
      <div className="flex items-center gap-1 lg:gap-3">
        <button
          onClick={onPrev}
          className="p-1.5 lg:p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 text-base lg:text-lg"
          aria-label={ui.prevMonth}
        >
          ◀
        </button>
        <h2 className="text-base lg:text-lg font-bold text-gray-800 dark:text-gray-200 min-w-[120px] lg:min-w-[140px] text-center">
          {monthLabel}
        </h2>
        <button
          onClick={onNext}
          className="p-1.5 lg:p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 text-base lg:text-lg"
          aria-label={ui.nextMonth}
        >
          ▶
        </button>
      </div>
      <div className="w-0 lg:w-[60px]" />
    </div>
  )
}
