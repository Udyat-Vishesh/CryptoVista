export default function Slide10HomeDashboard() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#080c14]">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0d1a35]/70 via-[#080c14] to-[#080c14]" />
      <div className="absolute top-[-5vh] right-[10vw] w-[50vw] h-[40vh] rounded-full bg-[#2563eb]/8 blur-[9vw]" />

      <div className="absolute top-[3.5vh] left-[4.5vw] text-[#2563eb] font-body tracking-[0.25em] uppercase font-medium" style={{ fontSize: '1.25vw' }}>Home</div>
      <div className="absolute top-[3.5vh] right-[4.5vw] text-white/20 font-body" style={{ fontSize: '1.25vw' }}>10 / 25</div>

      <div className="absolute inset-0 flex gap-[4vw] px-[5vw] pt-[10vh] pb-[5vh]">
        {/* Left */}
        <div className="w-[40vw] flex flex-col justify-center">
          <div className="inline-flex items-center gap-[0.6vw] bg-[#2563eb]/12 border border-[#2563eb]/20 rounded-full px-[1.2vw] py-[0.5vh] mb-[2.5vh]">
            <div className="w-[0.5vw] h-[0.5vw] rounded-full bg-[#10b981]" />
            <span className="text-[#60a5fa] font-body" style={{ fontSize: '1.15vw' }}>Live Dashboard</span>
          </div>
          <h2 className="font-display font-black text-white leading-tight mb-[2vh]" style={{ fontSize: '4vw' }}>
            Home Dashboard
          </h2>
          <p className="font-body text-white/40 mb-[3vh]" style={{ fontSize: '1.6vw' }}>
            Your mission control for the entire crypto market — from global stats to trending opportunities.
          </p>
          <div className="flex flex-col gap-[1.5vh]">
            <div className="flex items-center gap-[1.2vw]">
              <div className="w-[0.4vw] h-[0.4vw] rounded-full bg-[#2563eb]" />
              <p className="font-body text-white/60" style={{ fontSize: '1.45vw' }}>Global market cap, volume, and BTC dominance</p>
            </div>
            <div className="flex items-center gap-[1.2vw]">
              <div className="w-[0.4vw] h-[0.4vw] rounded-full bg-[#2563eb]" />
              <p className="font-body text-white/60" style={{ fontSize: '1.45vw' }}>Trending coins from CoinGecko in real time</p>
            </div>
            <div className="flex items-center gap-[1.2vw]">
              <div className="w-[0.4vw] h-[0.4vw] rounded-full bg-[#2563eb]" />
              <p className="font-body text-white/60" style={{ fontSize: '1.45vw' }}>Fear &amp; Greed Index with sentiment gauge</p>
            </div>
            <div className="flex items-center gap-[1.2vw]">
              <div className="w-[0.4vw] h-[0.4vw] rounded-full bg-[#2563eb]" />
              <p className="font-body text-white/60" style={{ fontSize: '1.45vw' }}>Top Gainers and Losers of the day</p>
            </div>
            <div className="flex items-center gap-[1.2vw]">
              <div className="w-[0.4vw] h-[0.4vw] rounded-full bg-[#2563eb]" />
              <p className="font-body text-white/60" style={{ fontSize: '1.45vw' }}>Crypto Heatmap for sector overview</p>
            </div>
            <div className="flex items-center gap-[1.2vw]">
              <div className="w-[0.4vw] h-[0.4vw] rounded-full bg-[#2563eb]" />
              <p className="font-body text-white/60" style={{ fontSize: '1.45vw' }}>Latest news feed with category filters</p>
            </div>
            <div className="flex items-center gap-[1.2vw]">
              <div className="w-[0.4vw] h-[0.4vw] rounded-full bg-[#2563eb]" />
              <p className="font-body text-white/60" style={{ fontSize: '1.45vw' }}>Global search with instant coin suggestions</p>
            </div>
          </div>
        </div>

        {/* Right — mini dashboard preview */}
        <div className="flex-1 flex flex-col gap-[1.5vh]">
          {/* Top row: 3 stat cards */}
          <div className="grid grid-cols-3 gap-[1.2vw]">
            <div className="bg-white/5 border border-white/8 rounded-[1.2vw] px-[1.5vw] py-[1.8vh]">
              <p className="font-body text-white/35 mb-[0.5vh]" style={{ fontSize: '1.15vw' }}>Total Market Cap</p>
              <p className="font-display font-black text-white" style={{ fontSize: '2vw' }}>$2.29T</p>
              <p className="font-body text-[#10b981]" style={{ fontSize: '1.1vw' }}>+2.4% today</p>
            </div>
            <div className="bg-white/5 border border-white/8 rounded-[1.2vw] px-[1.5vw] py-[1.8vh]">
              <p className="font-body text-white/35 mb-[0.5vh]" style={{ fontSize: '1.15vw' }}>Fear &amp; Greed</p>
              <p className="font-display font-black text-[#f59e0b]" style={{ fontSize: '2vw' }}>72</p>
              <p className="font-body text-[#f59e0b]" style={{ fontSize: '1.1vw' }}>Greed</p>
            </div>
            <div className="bg-white/5 border border-white/8 rounded-[1.2vw] px-[1.5vw] py-[1.8vh]">
              <p className="font-body text-white/35 mb-[0.5vh]" style={{ fontSize: '1.15vw' }}>BTC Dominance</p>
              <p className="font-display font-black text-white" style={{ fontSize: '2vw' }}>56.2%</p>
              <p className="font-body text-white/30" style={{ fontSize: '1.1vw' }}>+0.3% today</p>
            </div>
          </div>
          {/* Trending section */}
          <div className="bg-white/4 border border-white/8 rounded-[1.2vw] px-[1.8vw] py-[2vh] flex-1">
            <p className="font-display font-bold text-white mb-[1.5vh]" style={{ fontSize: '1.5vw' }}>Trending Now</p>
            <div className="flex flex-col gap-[1.2vh]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-[0.8vw]">
                  <div className="w-[1.8vw] h-[1.8vw] rounded-full bg-[#f59e0b]/30 border border-[#f59e0b]/40 flex items-center justify-center">
                    <span className="text-[#fbbf24] font-body" style={{ fontSize: '0.7vw' }}>BTC</span>
                  </div>
                  <p className="text-white font-body" style={{ fontSize: '1.3vw' }}>Bitcoin</p>
                </div>
                <p className="text-[#10b981] font-display font-semibold" style={{ fontSize: '1.3vw' }}>+2.1%</p>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-[0.8vw]">
                  <div className="w-[1.8vw] h-[1.8vw] rounded-full bg-[#2563eb]/30 border border-[#2563eb]/40 flex items-center justify-center">
                    <span className="text-[#60a5fa] font-body" style={{ fontSize: '0.7vw' }}>ETH</span>
                  </div>
                  <p className="text-white font-body" style={{ fontSize: '1.3vw' }}>Ethereum</p>
                </div>
                <p className="text-[#ef4444] font-display font-semibold" style={{ fontSize: '1.3vw' }}>-0.8%</p>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-[0.8vw]">
                  <div className="w-[1.8vw] h-[1.8vw] rounded-full bg-[#8b5cf6]/30 border border-[#8b5cf6]/40 flex items-center justify-center">
                    <span className="text-[#a78bfa] font-body" style={{ fontSize: '0.7vw' }}>SOL</span>
                  </div>
                  <p className="text-white font-body" style={{ fontSize: '1.3vw' }}>Solana</p>
                </div>
                <p className="text-[#10b981] font-display font-semibold" style={{ fontSize: '1.3vw' }}>+4.6%</p>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-[0.8vw]">
                  <div className="w-[1.8vw] h-[1.8vw] rounded-full bg-[#38bdf8]/30 border border-[#38bdf8]/40 flex items-center justify-center">
                    <span className="text-[#38bdf8] font-body" style={{ fontSize: '0.7vw' }}>ADA</span>
                  </div>
                  <p className="text-white font-body" style={{ fontSize: '1.3vw' }}>Cardano</p>
                </div>
                <p className="text-[#10b981] font-display font-semibold" style={{ fontSize: '1.3vw' }}>+6.2%</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-[0.25vh] bg-gradient-to-r from-transparent via-[#2563eb]/60 to-transparent" />
    </div>
  );
}
