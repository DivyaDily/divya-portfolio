import { motion } from 'framer-motion'

function SectionHeading({ title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
      className="mb-12 text-center"
    >
      <h2 className="bg-gradient-to-r from-purple-400 to-pink-300 bg-clip-text text-3xl font-bold text-transparent md:text-4xl">
        {title}
      </h2>
      <p className="mx-auto mt-3 max-w-2xl text-slate-600 dark:text-slate-300">{subtitle}</p>
    </motion.div>
  )
}

export default SectionHeading
