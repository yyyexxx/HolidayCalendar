import { useCalendar } from '@/hooks/useCalendar'
import { useCalendarStore } from '@/stores/calendarStore'
import { t } from '@/i18n/ui'
import { CalendarNav } from './CalendarNav'
import { WeekdayHeader } from './WeekdayHeader'
import { MonthGrid } from './MonthGrid'

export function CalendarShell() {
  const cal = useCalendar()
  const lang = useCalendarStore((s) => s.lang)
  const ui = t(lang)

  return (
    <div className="flex-1 min-w-0">
      <CalendarNav
        monthLabel={cal.monthLabel}
        onPrev={cal.goToPrevMonth}
        onNext={cal.goToNextMonth}
        onToday={cal.goToToday}
      />
      <WeekdayHeader />
      {cal.loading ? (
        <div className="flex items-center justify-center h-96 text-gray-400">
          {ui.loading}
        </div>
      ) : (
        <MonthGrid
          days={cal.days}
          getHolidays={cal.getHolidays}
          selectedDate={cal.selectedDate}
          currentMonth={cal.currentMonth}
          lang={cal.lang}
          onSelectDate={cal.selectDate}
        />
      )}
    </div>
  )
}
