import { motion } from 'framer-motion'

function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1.2, ease: 'linear' }}
        className="h-16 w-16 rounded-full border-4 border-pink-300 border-t-purple-500"
      />
    </div>
  )
}

export default LoadingScreen
