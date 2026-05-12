import { HOLIDAY_TYPE_COLORS, getHolidayTypeLabel } from '@/types/holiday'
import type { HolidayType } from '@/types/holiday'
import { useCalendarStore } from '@/stores/calendarStore'

export function Legend() {
  const lang = useCalendarStore((s) => s.lang)
  const types = Object.keys(HOLIDAY_TYPE_COLORS) as HolidayType[]

  return (
    <div className="flex flex-wrap gap-1.5 lg:gap-2">
      {types.map((type) => (
        <span
          key={type}
          className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full"
          style={{
            color: HOLIDAY_TYPE_COLORS[type],
            backgroundColor: `${HOLIDAY_TYPE_COLORS[type]}18`,
          }}
        >
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: HOLIDAY_TYPE_COLORS[type] }}
          />
          {getHolidayTypeLabel(type, lang)}
        </span>
      ))}
    </div>
  )
}
