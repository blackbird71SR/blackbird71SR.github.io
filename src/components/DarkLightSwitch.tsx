import { MoonIcon, SunIcon } from '@heroicons/react/24/solid'
import { useSyncExternalStore } from 'react'
import { useTheme } from '@/lib/theme'

const emptySubscribe = () => () => {}

const DarkLightSwitch = () => {
  const { theme, toggleTheme } = useTheme()
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  )

  if (!mounted) {
    return null
  }

  const isDark = theme === 'dark'

  return (
    <button
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={isDark}
      type="button"
      onClick={toggleTheme}
      className="cursor-pointer rounded-full p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7AB0A]"
    >
      {isDark ? (
        <SunIcon className="h-6 w-6 text-gray-400" aria-hidden="true" />
      ) : (
        <MoonIcon className="h-6 w-6 text-gray-600" aria-hidden="true" />
      )}
    </button>
  )
}

export default DarkLightSwitch
