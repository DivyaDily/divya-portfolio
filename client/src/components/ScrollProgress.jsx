function ScrollProgress({ value }) {
  return (
    <div className="fixed left-0 top-0 z-50 h-1 w-full bg-transparent">
      <div
        className="h-full bg-gradient-to-r from-purple-500 to-pink-400 transition-all duration-150"
        style={{ width: `${value}%` }}
      />
    </div>
  )
}

export default ScrollProgress
