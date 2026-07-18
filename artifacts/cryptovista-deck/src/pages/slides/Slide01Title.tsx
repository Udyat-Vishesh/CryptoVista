const base = import.meta.env.BASE_URL;

export default function Slide01Title() {
  return (
    <div className="relative w-screen h-screen overflow-hidden">
      {/* Hero image */}
      <img src={`${base}hero.jpg`} crossOrigin="anonymous" className="absolute inset-0 w-full h-full object-cover" alt="" />
      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#080c14]/50 via-[#080c14]/65 to-[#080c14]/98" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#080c14]/60 via-transparent to-[#080c14]/60" />
      {/* Blue glow orb */}
      <div className="absolute top-[5vh] left-[15vw] w-[55vw] h-[45vh] rounded-full bg-[#2563eb]/12 blur-[10vw]" />
      {/* Logo mark top-left */}
      <div className="absolute top-[4.5vh] left-[5vw] flex items-center gap-[0.8vw]">
        <div className="w-[2.8vw] h-[2.8vw] rounded-[0.6vw] bg-gradient-to-br from-[#2563eb] to-[#38bdf8] flex items-center justify-center">
          <span className="text-white font-display font-black text-[1.4vw] leading-none">C</span>
        </div>
        <span className="text-white/50 font-body text-[1.4vw] tracking-[0.35em] uppercase font-medium">CryptoVista</span>
      </div>
      {/* Slide number */}
      <div className="absolute top-[4.5vh] right-[5vw] text-white/20 font-body text-[1.3vw]">01 / 25</div>

      {/* Main content — centered */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        {/* Tag */}
        <div className="mb-[2.5vh] inline-flex items-center gap-[0.6vw] bg-[#2563eb]/15 border border-[#2563eb]/30 rounded-full px-[1.8vw] py-[0.6vh]">
          <div className="w-[0.5vw] h-[0.5vw] rounded-full bg-[#38bdf8] animate-pulse" />
          <span className="text-[#60a5fa] font-body text-[1.3vw] tracking-[0.2em] uppercase font-medium">Professional Grade Platform</span>
        </div>
        {/* Hero title */}
        <h1
          className="font-display font-black tracking-tight leading-[0.95] bg-gradient-to-br from-white via-[#e2e8f0] to-[#60a5fa] bg-clip-text text-transparent mb-[2.5vh]"
          style={{ fontSize: '9vw', textWrap: 'balance' }}
        >
          CryptoVista
        </h1>
        {/* Subtitle */}
        <p className="font-body font-light text-white/60 mb-[5vh]" style={{ fontSize: '2.2vw', textWrap: 'balance' }}>
          Professional Cryptocurrency Intelligence Platform
        </p>
        {/* Accent line */}
        <div className="w-[8vw] h-[0.2vh] bg-gradient-to-r from-transparent via-[#2563eb] to-transparent mb-[5vh]" />
        {/* Tagline */}
        <p className="font-display font-bold text-[#60a5fa] tracking-[0.25em] uppercase" style={{ fontSize: '2vw' }}>
          "Track. Analyze. Decide."
        </p>
      </div>

      {/* Bottom bar */}
      <div className="absolute bottom-[4vh] left-[5vw] right-[5vw] flex items-end justify-between">
        <div>
          <p className="text-white/35 font-body mb-[0.3vh]" style={{ fontSize: '1.5vw' }}>Presenter Name</p>
          <p className="text-white/20 font-body" style={{ fontSize: '1.4vw' }}>Institution · 2026</p>
        </div>
        <div className="flex gap-[0.5vw] items-center">
          <div className="w-[2vw] h-[0.25vh] rounded-full bg-[#2563eb]" />
          <div className="w-[0.5vw] h-[0.25vh] rounded-full bg-white/20" />
          <div className="w-[0.5vw] h-[0.25vh] rounded-full bg-white/20" />
          <div className="w-[0.5vw] h-[0.25vh] rounded-full bg-white/20" />
          <div className="w-[0.5vw] h-[0.25vh] rounded-full bg-white/20" />
        </div>
        <p className="text-white/20 font-body" style={{ fontSize: '1.4vw' }}>cryptovista.app</p>
      </div>
      {/* Bottom accent */}
      <div className="absolute bottom-0 left-0 right-0 h-[0.25vh] bg-gradient-to-r from-transparent via-[#2563eb]/60 to-transparent" />
    </div>
  );
}
