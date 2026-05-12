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
    <div className="flex items-center justify-between mb-4">
      <button
        onClick={onToday}
        className="px-3 py-1.5 text-sm rounded-lg border border-gray-200 dark:border-gray-600
                   hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300"
      >
        {ui.today}
      </button>
      <div className="flex items-center gap-3">
        <button
          onClick={onPrev}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 text-lg"
          aria-label={ui.prevMonth}
        >
          ◀
        </button>
        <h2 className="text-lg font-bold text-gray-800 dark:text-gray-200 min-w-[140px] text-center">
          {monthLabel}
        </h2>
        <button
          onClick={onNext}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 text-lg"
          aria-label={ui.nextMonth}
        >
          ▶
        </button>
      </div>
      <div className="w-[60px]" />
    </div>
  )
}
