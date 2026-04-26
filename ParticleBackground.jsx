function ParticleBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -left-20 top-16 h-72 w-72 rounded-full bg-purple-500/30 blur-3xl animate-blob" />
      <div className="absolute -right-10 top-1/3 h-80 w-80 rounded-full bg-pink-300/30 blur-3xl animate-blob [animation-delay:2s]" />
      <div className="absolute bottom-10 left-1/3 h-72 w-72 rounded-full bg-indigo-300/20 blur-3xl animate-blob [animation-delay:4s]" />
    </div>
  )
}

export default ParticleBackground
