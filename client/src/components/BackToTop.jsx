import { FiArrowUp } from 'react-icons/fi'

function BackToTop({ visible }) {
  if (!visible) return null

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="glass fixed bottom-6 right-6 z-50 rounded-full p-3 text-xl text-purple-700 transition hover:-translate-y-1 dark:text-pink-200"
      aria-label="Back to top"
    >
      <FiArrowUp />
    </button>
  )
}

export default BackToTop
