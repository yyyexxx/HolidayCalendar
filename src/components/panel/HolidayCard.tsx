import type { Holiday } from '@/types/holiday'
import { HOLIDAY_TYPE_COLORS, getHolidayTypeLabel } from '@/types/holiday'

interface Props {
  holiday: Holiday
  lang: 'zh' | 'en'
}

export function HolidayCard({ holiday, lang }: Props) {
  const color = HOLIDAY_TYPE_COLORS[holiday.type] || '#718096'
  const displayName = lang === 'en' && holiday.nameEn ? holiday.nameEn : holiday.name

  return (
    <div
      className="p-2.5 lg:p-3 rounded-lg border-l-[3px] bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-sm"
      style={{ borderLeftColor: color }}
    >
      <div className="flex items-start justify-between gap-2">
        <span className="text-sm font-medium text-gray-800 dark:text-gray-200">
          {displayName}
        </span>
        <span
          className="text-[10px] px-1.5 py-0.5 rounded whitespace-nowrap shrink-0"
          style={{ color, backgroundColor: `${color}18` }}
        >
          {getHolidayTypeLabel(holiday.type, lang)}
        </span>
      </div>
      <div className="flex items-center gap-2 mt-1.5 text-xs text-gray-400 dark:text-gray-500">
        <span>
          {holiday.countryName || holiday.country}
          {holiday.country !== 'UN' && holiday.country !== 'INTL' ? ` (${holiday.country})` : ''}
        </span>
        {holiday.religion && (
          <>
            <span>·</span>
            <span>{holiday.religion}</span>
          </>
        )}
      </div>
      {holiday.description && (
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1.5 leading-relaxed">
          {holiday.description}
        </p>
      )}
    </div>
  )
}
