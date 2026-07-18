export default function Slide21Results() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#080c14]">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0d1a35]/70 via-[#080c14] to-[#080c14]" />
      <div className="absolute top-[-3vh] left-[20vw] w-[55vw] h-[40vh] rounded-full bg-[#2563eb]/9 blur-[10vw]" />

      <div className="absolute top-[3.5vh] left-[4.5vw] text-[#2563eb] font-body tracking-[0.25em] uppercase font-medium" style={{ fontSize: '1.25vw' }}>Results</div>
      <div className="absolute top-[3.5vh] right-[4.5vw] text-white/20 font-body" style={{ fontSize: '1.25vw' }}>21 / 25</div>

      <div className="absolute inset-0 flex flex-col items-center px-[5vw] pt-[10vh] pb-[5vh]">
        <div className="text-center mb-[4vh]">
          <h2 className="font-display font-black text-white leading-tight mb-[1vh]" style={{ fontSize: '4vw' }}>Results</h2>
          <p className="font-body text-white/40" style={{ fontSize: '1.6vw' }}>What CryptoVista delivers at launch.</p>
        </div>

        {/* Big stat grid — 3x3 */}
        <div className="grid grid-cols-3 gap-[2vw] w-full">
          <div className="bg-gradient-to-b from-[#2563eb]/15 to-transparent border border-[#2563eb]/25 rounded-[1.5vw] px-[2vw] py-[3vh] text-center">
            <p className="font-display font-black text-[#60a5fa]" style={{ fontSize: '5vw' }}>17K+</p>
            <p className="font-body text-white/50" style={{ fontSize: '1.4vw' }}>Coins Supported</p>
            <p className="font-body text-white/25" style={{ fontSize: '1.15vw' }}>via CoinGecko API</p>
          </div>
          <div className="bg-gradient-to-b from-[#10b981]/15 to-transparent border border-[#10b981]/25 rounded-[1.5vw] px-[2vw] py-[3vh] text-center">
            <p className="font-display font-black text-[#34d399]" style={{ fontSize: '5vw' }}>10</p>
            <p className="font-body text-white/50" style={{ fontSize: '1.4vw' }}>Distinct Pages</p>
            <p className="font-body text-white/25" style={{ fontSize: '1.15vw' }}>fully functional at launch</p>
          </div>
          <div className="bg-gradient-to-b from-[#8b5cf6]/15 to-transparent border border-[#8b5cf6]/25 rounded-[1.5vw] px-[2vw] py-[3vh] text-center">
            <p className="font-display font-black text-[#a78bfa]" style={{ fontSize: '5vw' }}>30+</p>
            <p className="font-body text-white/50" style={{ fontSize: '1.4vw' }}>Features Built</p>
            <p className="font-body text-white/25" style={{ fontSize: '1.15vw' }}>across all modules</p>
          </div>
          <div className="bg-gradient-to-b from-[#f59e0b]/15 to-transparent border border-[#f59e0b]/25 rounded-[1.5vw] px-[2vw] py-[3vh] text-center">
            <p className="font-display font-black text-[#fbbf24]" style={{ fontSize: '5vw' }}>100%</p>
            <p className="font-body text-white/50" style={{ fontSize: '1.4vw' }}>TypeScript Coverage</p>
            <p className="font-body text-white/25" style={{ fontSize: '1.15vw' }}>end-to-end type safety</p>
          </div>
          <div className="bg-gradient-to-b from-[#38bdf8]/15 to-transparent border border-[#38bdf8]/25 rounded-[1.5vw] px-[2vw] py-[3vh] text-center">
            <p className="font-display font-black text-[#38bdf8]" style={{ fontSize: '5vw' }}>7</p>
            <p className="font-body text-white/50" style={{ fontSize: '1.4vw' }}>REST API Modules</p>
            <p className="font-body text-white/25" style={{ fontSize: '1.15vw' }}>market, coins, portfolio, watchlist, AI, news, health</p>
          </div>
          <div className="bg-gradient-to-b from-[#ec4899]/15 to-transparent border border-[#ec4899]/25 rounded-[1.5vw] px-[2vw] py-[3vh] text-center">
            <p className="font-display font-black text-[#f472b6]" style={{ fontSize: '5vw' }}>A+</p>
            <p className="font-body text-white/50" style={{ fontSize: '1.4vw' }}>Performance Score</p>
            <p className="font-body text-white/25" style={{ fontSize: '1.15vw' }}>Vite-optimised build</p>
          </div>
          <div className="col-span-3 bg-gradient-to-r from-[#2563eb]/12 to-[#38bdf8]/8 border border-[#2563eb]/25 rounded-[1.5vw] px-[3vw] py-[2.5vh] flex items-center justify-between">
            <div>
              <p className="font-display font-bold text-white mb-[0.5vh]" style={{ fontSize: '1.8vw' }}>Responsive Design</p>
              <p className="font-body text-white/40" style={{ fontSize: '1.3vw' }}>Desktop · Tablet · Mobile — all fully supported</p>
            </div>
            <div className="flex items-center gap-[2vw]">
              <div className="text-center">
                <p className="font-display font-black text-[#60a5fa]" style={{ fontSize: '3.5vw' }}>60+</p>
                <p className="font-body text-white/35" style={{ fontSize: '1.2vw' }}>Components</p>
              </div>
              <div className="w-[0.15vw] h-[6vh] bg-white/10" />
              <div className="text-center">
                <p className="font-display font-black text-[#60a5fa]" style={{ fontSize: '3.5vw' }}>3</p>
                <p className="font-body text-white/35" style={{ fontSize: '1.2vw' }}>Screen sizes</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-[0.25vh] bg-gradient-to-r from-transparent via-[#2563eb]/60 to-transparent" />
    </div>
  );
}
