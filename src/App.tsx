import { useTheme } from '@/hooks/useTheme'
import { CalendarShell } from '@/components/calendar/CalendarShell'
import { DetailPanel } from '@/components/panel/DetailPanel'
import { useCalendarStore } from '@/stores/calendarStore'
import { t } from '@/i18n/ui'

function App() {
  const { dark, toggle } = useTheme()
  const lang = useCalendarStore((s) => s.lang)
  const setLang = useCalendarStore((s) => s.setLang)
  const ui = t(lang)

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100">
      <header className="sticky top-0 z-10 bg-white/80 dark:bg-gray-900/80 backdrop-blur border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-screen-xl mx-auto px-3 lg:px-4 h-10 lg:h-12 flex items-center justify-between">
          <h1 className="text-xs lg:text-sm font-semibold text-gray-800 dark:text-gray-200">
            {ui.title}
          </h1>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setLang(lang === 'zh' ? 'en' : 'zh')}
              className="text-xs px-2 py-1 rounded border border-gray-200 dark:border-gray-600
                         hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400
                         font-medium min-w-[36px]"
              aria-label={ui.langSwitchLabel}
            >
              {ui.langSwitch}
            </button>
            <button
              onClick={toggle}
              className="text-lg p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800"
              aria-label={ui.themeSwitch}
            >
              {dark ? '☀️' : '🌙'}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-screen-xl mx-auto p-2 lg:p-4 flex flex-col lg:flex-row gap-2 lg:gap-4">
        <CalendarShell />
        <DetailPanel />
      </main>
    </div>
  )
}

export default App
