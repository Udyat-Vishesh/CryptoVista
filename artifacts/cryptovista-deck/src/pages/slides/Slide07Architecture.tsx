export default function Slide07Architecture() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#080c14]">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0d1a35]/60 via-[#080c14] to-[#080c14]" />
      <div className="absolute left-[-5vw] top-[20vh] w-[40vw] h-[50vh] rounded-full bg-[#2563eb]/7 blur-[8vw]" />

      <div className="absolute top-[3.5vh] left-[4.5vw] text-[#2563eb] font-body tracking-[0.25em] uppercase font-medium" style={{ fontSize: '1.25vw' }}>Architecture</div>
      <div className="absolute top-[3.5vh] right-[4.5vw] text-white/20 font-body" style={{ fontSize: '1.25vw' }}>07 / 25</div>

      <div className="absolute inset-0 flex gap-[3vw] px-[5vw] pt-[10vh] pb-[5vh]">
        {/* Left: heading */}
        <div className="w-[28vw] flex flex-col justify-center">
          <h2 className="font-display font-black text-white leading-tight mb-[2vh]" style={{ fontSize: '3.8vw' }}>
            System Architecture
          </h2>
          <p className="font-body text-white/40 mb-[3vh]" style={{ fontSize: '1.6vw' }}>
            A clean, layered stack from user-facing React components down to persistent storage and real-time data.
          </p>
          <div className="flex flex-col gap-[1.5vh]">
            <div className="flex items-center gap-[1vw]">
              <div className="w-[1vw] h-[1vw] rounded-full bg-[#2563eb]" />
              <p className="text-white/50 font-body" style={{ fontSize: '1.4vw' }}>Type-safe end-to-end with TypeScript</p>
            </div>
            <div className="flex items-center gap-[1vw]">
              <div className="w-[1vw] h-[1vw] rounded-full bg-[#10b981]" />
              <p className="text-white/50 font-body" style={{ fontSize: '1.4vw' }}>OpenAPI-driven React Query codegen</p>
            </div>
            <div className="flex items-center gap-[1vw]">
              <div className="w-[1vw] h-[1vw] rounded-full bg-[#8b5cf6]" />
              <p className="text-white/50 font-body" style={{ fontSize: '1.4vw' }}>PostgreSQL via Drizzle ORM</p>
            </div>
          </div>
        </div>

        {/* Right: architecture diagram */}
        <div className="flex-1 flex flex-col items-center justify-center gap-0">
          {/* Layer 1 */}
          <div className="w-full max-w-[38vw] bg-gradient-to-r from-[#2563eb]/20 to-[#38bdf8]/15 border border-[#2563eb]/35 rounded-[1vw] px-[2vw] py-[1.6vh] flex items-center justify-between">
            <div>
              <p className="font-display font-bold text-[#60a5fa]" style={{ fontSize: '1.5vw' }}>Frontend</p>
              <p className="font-body text-white/40" style={{ fontSize: '1.15vw' }}>React · TypeScript · Vite · TailwindCSS</p>
            </div>
            <div className="w-[2vw] h-[2vw] rounded-[0.4vw] bg-[#2563eb]/30 border border-[#2563eb]/40 flex items-center justify-center">
              <span className="text-[#60a5fa]" style={{ fontSize: '0.9vw' }}>UI</span>
            </div>
          </div>
          {/* Arrow */}
          <div className="flex flex-col items-center py-[0.5vh]">
            <div className="w-[0.15vw] h-[2vh] bg-[#2563eb]/40" />
            <span className="text-[#2563eb]/60" style={{ fontSize: '1.2vw' }}>&#9660;</span>
          </div>
          {/* Layer 2 */}
          <div className="w-full max-w-[38vw] bg-white/5 border border-white/10 rounded-[1vw] px-[2vw] py-[1.6vh] flex items-center justify-between">
            <div>
              <p className="font-display font-bold text-white" style={{ fontSize: '1.5vw' }}>API Layer</p>
              <p className="font-body text-white/40" style={{ fontSize: '1.15vw' }}>Express.js · OpenAPI Spec · Zod Validation</p>
            </div>
            <div className="w-[2vw] h-[2vw] rounded-[0.4vw] bg-white/8 border border-white/12 flex items-center justify-center">
              <span className="text-white/50" style={{ fontSize: '0.9vw' }}>API</span>
            </div>
          </div>
          <div className="flex flex-col items-center py-[0.5vh]">
            <div className="w-[0.15vw] h-[2vh] bg-white/20" />
            <span className="text-white/25" style={{ fontSize: '1.2vw' }}>&#9660;</span>
          </div>
          {/* Layer 3 */}
          <div className="w-full max-w-[38vw] bg-gradient-to-r from-[#38bdf8]/12 to-transparent border border-[#38bdf8]/20 rounded-[1vw] px-[2vw] py-[1.6vh] flex items-center justify-between">
            <div>
              <p className="font-display font-bold text-[#38bdf8]" style={{ fontSize: '1.5vw' }}>CoinGecko API</p>
              <p className="font-body text-white/40" style={{ fontSize: '1.15vw' }}>Live prices · Market data · OHLC history</p>
            </div>
            <div className="w-[2vw] h-[2vw] rounded-[0.4vw] bg-[#38bdf8]/15 border border-[#38bdf8]/25 flex items-center justify-center">
              <span className="text-[#38bdf8]" style={{ fontSize: '0.9vw' }}>EXT</span>
            </div>
          </div>
          <div className="flex flex-col items-center py-[0.5vh]">
            <div className="w-[0.15vw] h-[2vh] bg-white/20" />
            <span className="text-white/25" style={{ fontSize: '1.2vw' }}>&#9660;</span>
          </div>
          {/* Layer 4 — three outputs */}
          <div className="w-full max-w-[38vw] grid grid-cols-3 gap-[1vw]">
            <div className="bg-[#10b981]/12 border border-[#10b981]/25 rounded-[0.8vw] px-[1vw] py-[1.5vh] text-center">
              <p className="font-display font-bold text-[#10b981]" style={{ fontSize: '1.3vw' }}>Database</p>
              <p className="font-body text-white/35" style={{ fontSize: '1.05vw' }}>PostgreSQL · Drizzle ORM</p>
            </div>
            <div className="bg-[#8b5cf6]/12 border border-[#8b5cf6]/25 rounded-[0.8vw] px-[1vw] py-[1.5vh] text-center">
              <p className="font-display font-bold text-[#a78bfa]" style={{ fontSize: '1.3vw' }}>AI Engine</p>
              <p className="font-body text-white/35" style={{ fontSize: '1.05vw' }}>Insights · Analysis · Chat</p>
            </div>
            <div className="bg-[#f59e0b]/12 border border-[#f59e0b]/25 rounded-[0.8vw] px-[1vw] py-[1.5vh] text-center">
              <p className="font-display font-bold text-[#fbbf24]" style={{ fontSize: '1.3vw' }}>Charts</p>
              <p className="font-body text-white/35" style={{ fontSize: '1.05vw' }}>Recharts · OHLC · Area</p>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-[0.25vh] bg-gradient-to-r from-transparent via-[#2563eb]/60 to-transparent" />
    </div>
  );
}
