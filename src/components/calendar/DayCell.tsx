import { format, isToday, isSameMonth } from 'date-fns'
import type { Holiday } from '@/types/holiday'
import { HolidayTag } from './HolidayTag'

interface Props {
  date: Date
  holidays: Holiday[]
  isSelected: boolean
  currentMonth: number
  lang: 'zh' | 'en'
  onSelect: (dateStr: string) => void
}

const MAX_VISIBLE = 3

export function DayCell({ date, holidays, isSelected, currentMonth, lang, onSelect }: Props) {
  const dateStr = format(date, 'yyyy-MM-dd')
  const today = isToday(date)
  const inMonth = isSameMonth(date, new Date(date.getFullYear(), currentMonth))

  const visible = holidays.slice(0, MAX_VISIBLE)
  const overflow = holidays.length - MAX_VISIBLE

  return (
    <button
      onClick={() => onSelect(dateStr)}
      className={`
        relative flex flex-col items-stretch p-0.5 min-h-[56px] lg:min-h-[72px]
        border border-gray-100 dark:border-gray-700
        transition-colors cursor-pointer
        ${!inMonth ? 'opacity-30' : ''}
        ${isSelected
          ? 'bg-blue-50 dark:bg-blue-900/30 border-blue-300 dark:border-blue-700'
          : today
            ? 'bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800'
            : 'hover:bg-gray-50 dark:hover:bg-gray-800/50'
        }
      `}
    >
      <span
        className={`
          text-[10px] lg:text-xs font-semibold self-end mb-0.5 w-5 h-5 lg:w-6 lg:h-6 flex items-center justify-center rounded-full
          ${today && !isSelected
            ? 'bg-amber-500 text-white'
            : isSelected
              ? 'bg-blue-500 text-white'
              : 'text-gray-700 dark:text-gray-300'
          }
        `}
      >
        {format(date, 'd')}
      </span>
      <div className="flex flex-col gap-px w-full overflow-hidden">
        {visible.map((h) => (
          <HolidayTag key={h.id} name={h.name} nameEn={h.nameEn} type={h.type} lang={lang} />
        ))}
        {overflow > 0 && (
          <span className="text-[8px] lg:text-[10px] text-gray-400 dark:text-gray-500 pl-0.5 lg:pl-1">
            +{overflow}
          </span>
        )}
      </div>
    </button>
  )
}
