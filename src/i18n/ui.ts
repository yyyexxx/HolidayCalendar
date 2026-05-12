export interface UIStrings {
  title: string
  today: string
  loading: string
  prevMonth: string
  nextMonth: string
  searchPlaceholder: string
  filterType: string
  filterCountry: string
  clearFilters: string
  totalHolidays: (n: number) => string
  noHolidays: string
  clickHint: string
  clickHintSub: string
  close: string
  more: (n: number) => string
  langSwitch: string
  themeSwitch: string
  langSwitchLabel: string
  weekdays: string[]
}

const zh: UIStrings = {
  title: '全球节日日历',
  today: '今天',
  loading: '加载中...',
  prevMonth: '上个月',
  nextMonth: '下个月',
  searchPlaceholder: '搜索节日名称...',
  filterType: '节日类型',
  filterCountry: '国家地区',
  clearFilters: '清除所有筛选',
  totalHolidays: (n: number) => `共 ${n} 个节日`,
  noHolidays: '该日期无节日记录',
  clickHint: '点击日历中的日期',
  clickHintSub: '查看节日详情',
  close: '关闭',
  more: (n: number) => `+${n} 更多`,
  langSwitch: '中',
  themeSwitch: '切换暗色模式',
  langSwitchLabel: '切换语言',
  weekdays: ['一', '二', '三', '四', '五', '六', '日'],
}

const en: UIStrings = {
  title: 'Global Holiday Calendar',
  today: 'Today',
  loading: 'Loading...',
  prevMonth: 'Previous',
  nextMonth: 'Next',
  searchPlaceholder: 'Search holidays...',
  filterType: 'Type',
  filterCountry: 'Country',
  clearFilters: 'Clear filters',
  totalHolidays: (n: number) => `${n} holidays`,
  noHolidays: 'No holidays on this date',
  clickHint: 'Click a date on the calendar',
  clickHintSub: 'to view holiday details',
  close: 'Close',
  more: (n: number) => `+${n} more`,
  langSwitch: 'EN',
  themeSwitch: 'Toggle dark mode',
  langSwitchLabel: 'Switch language',
  weekdays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
}

export function t(lang: 'zh' | 'en'): UIStrings {
  return lang === 'zh' ? zh : en
}
