import { HOLIDAY_TYPE_COLORS } from '@/types/holiday'
import type { HolidayType } from '@/types/holiday'

interface Props {
  name: string
  nameEn?: string
  type: HolidayType
  lang: 'zh' | 'en'
}

export function HolidayTag({ name, nameEn, type, lang }: Props) {
  const color = HOLIDAY_TYPE_COLORS[type] || '#718096'
  const display = lang === 'en' && nameEn ? nameEn : name

  return (
    <span
      className="block text-[8px] lg:text-[10px] leading-tight truncate px-0.5 rounded-sm"
      style={{
        color,
        backgroundColor: `${color}15`,
        borderLeft: `2px solid ${color}`,
        maxWidth: '100%',
      }}
      title={display}
    >
      {display}
    </span>
  )
}
