import { FiMoon, FiSun } from 'react-icons/fi'

function ThemeToggle({ darkMode, setDarkMode }) {
  return (
    <button
      type="button"
      onClick={() => setDarkMode((prev) => !prev)}
      className="glass fixed right-4 top-4 z-50 rounded-full p-3 text-xl text-slate-700 transition hover:scale-105 dark:text-slate-100"
      aria-label="Toggle theme"
    >
      {darkMode ? <FiSun /> : <FiMoon />}
    </button>
  )
}

export default ThemeToggle
