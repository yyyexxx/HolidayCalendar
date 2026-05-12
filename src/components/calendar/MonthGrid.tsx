import { format } from 'date-fns'
import type { Holiday } from '@/types/holiday'
import { DayCell } from './DayCell'

interface Props {
  days: Date[]
  getHolidays: (date: Date) => Holiday[]
  selectedDate: string | null
  currentMonth: number
  lang: 'zh' | 'en'
  onSelectDate: (date: string | null) => void
}

export function MonthGrid({
  days,
  getHolidays,
  selectedDate,
  currentMonth,
  lang,
  onSelectDate,
}: Props) {
  return (
    <div className="grid grid-cols-7 gap-px bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden">
      {days.map((day) => {
        const holidays = getHolidays(day)
        const dateStr = format(day, 'yyyy-MM-dd')
        return (
          <DayCell
            key={dateStr}
            date={day}
            holidays={holidays}
            isSelected={selectedDate === dateStr}
            currentMonth={currentMonth}
            lang={lang}
            onSelect={onSelectDate}
          />
        )
      })}
    </div>
  )
}
