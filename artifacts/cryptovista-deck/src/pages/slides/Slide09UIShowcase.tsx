export default function Slide09UIShowcase() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#080c14]">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0d1a35]/70 via-[#080c14] to-[#050810]" />
      <div className="absolute top-[0] left-[20vw] w-[60vw] h-[35vh] rounded-full bg-[#2563eb]/8 blur-[10vw]" />

      <div className="absolute top-[3.5vh] left-[4.5vw] text-[#2563eb] font-body tracking-[0.25em] uppercase font-medium" style={{ fontSize: '1.25vw' }}>Interface</div>
      <div className="absolute top-[3.5vh] right-[4.5vw] text-white/20 font-body" style={{ fontSize: '1.25vw' }}>09 / 25</div>

      <div className="absolute inset-0 flex flex-col px-[5vw] pt-[10vh] pb-[5vh]">
        <div className="text-center mb-[3vh]">
          <h2 className="font-display font-black text-white leading-tight mb-[1vh]" style={{ fontSize: '4vw' }}>UI Showcase</h2>
          <p className="font-body text-white/40" style={{ fontSize: '1.6vw' }}>Dark-first, professional design built for clarity and speed.</p>
        </div>

        {/* Large center mockup + side panels */}
        <div className="flex gap-[2vw] flex-1">
          {/* Main dashboard mockup */}
          <div className="flex-1 bg-[#0d1526] border border-[#2563eb]/20 rounded-[1.5vw] overflow-hidden relative">
            {/* Fake browser bar */}
            <div className="bg-[#080c14] border-b border-white/8 px-[1.5vw] py-[1.2vh] flex items-center gap-[0.8vw]">
              <div className="w-[0.8vw] h-[0.8vw] rounded-full bg-[#ef4444]/60" />
              <div className="w-[0.8vw] h-[0.8vw] rounded-full bg-[#f59e0b]/60" />
              <div className="w-[0.8vw] h-[0.8vw] rounded-full bg-[#10b981]/60" />
              <div className="flex-1 bg-white/5 rounded-full px-[1vw] py-[0.4vh] mx-[1vw]">
                <p className="text-white/30 font-body" style={{ fontSize: '0.9vw' }}>cryptovista.app</p>
              </div>
            </div>
            {/* Fake nav */}
            <div className="bg-[#080c14]/80 border-b border-white/5 px-[1.5vw] py-[1vh] flex items-center justify-between">
              <div className="flex items-center gap-[1vw]">
                <div className="w-[1.2vw] h-[1.2vw] rounded-[0.3vw] bg-[#2563eb]" />
                <span className="text-white font-display font-bold" style={{ fontSize: '1.1vw' }}>CryptoVista</span>
              </div>
              <div className="flex gap-[1.5vw]">
                <span className="text-[#60a5fa] font-body" style={{ fontSize: '0.9vw' }}>Markets</span>
                <span className="text-white/40 font-body" style={{ fontSize: '0.9vw' }}>Portfolio</span>
                <span className="text-white/40 font-body" style={{ fontSize: '0.9vw' }}>Watchlist</span>
                <span className="text-white/40 font-body" style={{ fontSize: '0.9vw' }}>AI</span>
              </div>
              <div className="bg-white/8 rounded-full px-[1vw] py-[0.3vh]">
                <span className="text-white/40 font-body" style={{ fontSize: '0.9vw' }}>Search coins...</span>
              </div>
            </div>
            {/* Fake content */}
            <div className="p-[1.5vw] flex flex-col gap-[1.2vh]">
              {/* Stats bar */}
              <div className="flex gap-[1.5vw]">
                <div className="bg-white/5 rounded-[0.8vw] px-[1.2vw] py-[1vh] flex-1">
                  <p className="text-white/40 font-body" style={{ fontSize: '0.85vw' }}>Market Cap</p>
                  <p className="text-white font-display font-bold" style={{ fontSize: '1.2vw' }}>$2.29T</p>
                  <p className="text-[#10b981] font-body" style={{ fontSize: '0.85vw' }}>+2.4%</p>
                </div>
                <div className="bg-white/5 rounded-[0.8vw] px-[1.2vw] py-[1vh] flex-1">
                  <p className="text-white/40 font-body" style={{ fontSize: '0.85vw' }}>24h Volume</p>
                  <p className="text-white font-display font-bold" style={{ fontSize: '1.2vw' }}>$69.8B</p>
                  <p className="text-[#ef4444] font-body" style={{ fontSize: '0.85vw' }}>-1.2%</p>
                </div>
                <div className="bg-white/5 rounded-[0.8vw] px-[1.2vw] py-[1vh] flex-1">
                  <p className="text-white/40 font-body" style={{ fontSize: '0.85vw' }}>BTC Dominance</p>
                  <p className="text-white font-display font-bold" style={{ fontSize: '1.2vw' }}>56.2%</p>
                  <p className="text-[#10b981] font-body" style={{ fontSize: '0.85vw' }}>+0.3%</p>
                </div>
                <div className="bg-white/5 rounded-[0.8vw] px-[1.2vw] py-[1vh] flex-1">
                  <p className="text-white/40 font-body" style={{ fontSize: '0.85vw' }}>Fear &amp; Greed</p>
                  <p className="text-[#f59e0b] font-display font-bold" style={{ fontSize: '1.2vw' }}>72 — Greed</p>
                  <p className="text-white/30 font-body" style={{ fontSize: '0.85vw' }}>Index score</p>
                </div>
              </div>
              {/* Coin table rows */}
              <div className="bg-white/3 rounded-[0.8vw] overflow-hidden">
                <div className="grid grid-cols-5 px-[1.2vw] py-[0.8vh] border-b border-white/5">
                  <span className="text-white/30 font-body" style={{ fontSize: '0.85vw' }}>#  Coin</span>
                  <span className="text-white/30 font-body text-right" style={{ fontSize: '0.85vw' }}>Price</span>
                  <span className="text-white/30 font-body text-right" style={{ fontSize: '0.85vw' }}>24h</span>
                  <span className="text-white/30 font-body text-right" style={{ fontSize: '0.85vw' }}>7d</span>
                  <span className="text-white/30 font-body text-right" style={{ fontSize: '0.85vw' }}>Market Cap</span>
                </div>
                <div className="grid grid-cols-5 px-[1.2vw] py-[0.7vh] border-b border-white/4">
                  <span className="text-white font-body" style={{ fontSize: '0.85vw' }}>1  Bitcoin</span>
                  <span className="text-white font-body text-right" style={{ fontSize: '0.85vw' }}>$67,420</span>
                  <span className="text-[#10b981] font-body text-right" style={{ fontSize: '0.85vw' }}>+2.1%</span>
                  <span className="text-[#10b981] font-body text-right" style={{ fontSize: '0.85vw' }}>+8.4%</span>
                  <span className="text-white/50 font-body text-right" style={{ fontSize: '0.85vw' }}>$1.33T</span>
                </div>
                <div className="grid grid-cols-5 px-[1.2vw] py-[0.7vh] border-b border-white/4">
                  <span className="text-white font-body" style={{ fontSize: '0.85vw' }}>2  Ethereum</span>
                  <span className="text-white font-body text-right" style={{ fontSize: '0.85vw' }}>$3,491</span>
                  <span className="text-[#ef4444] font-body text-right" style={{ fontSize: '0.85vw' }}>-0.8%</span>
                  <span className="text-[#10b981] font-body text-right" style={{ fontSize: '0.85vw' }}>+5.2%</span>
                  <span className="text-white/50 font-body text-right" style={{ fontSize: '0.85vw' }}>$419B</span>
                </div>
                <div className="grid grid-cols-5 px-[1.2vw] py-[0.7vh]">
                  <span className="text-white font-body" style={{ fontSize: '0.85vw' }}>3  Solana</span>
                  <span className="text-white font-body text-right" style={{ fontSize: '0.85vw' }}>$184.20</span>
                  <span className="text-[#10b981] font-body text-right" style={{ fontSize: '0.85vw' }}>+4.6%</span>
                  <span className="text-[#10b981] font-body text-right" style={{ fontSize: '0.85vw' }}>+12.1%</span>
                  <span className="text-white/50 font-body text-right" style={{ fontSize: '0.85vw' }}>$86B</span>
                </div>
              </div>
            </div>
            {/* Label */}
            <div className="absolute bottom-[1.5vh] right-[1.5vw] bg-[#2563eb]/20 border border-[#2563eb]/30 rounded-full px-[1vw] py-[0.4vh]">
              <span className="text-[#60a5fa] font-body" style={{ fontSize: '0.9vw' }}>Markets View</span>
            </div>
          </div>

          {/* Right: 3 small mockup labels */}
          <div className="w-[18vw] flex flex-col gap-[1.5vh]">
            <div className="flex-1 bg-[#0d1526] border border-[#10b981]/20 rounded-[1.5vw] p-[1.5vw] flex flex-col">
              <p className="font-body text-[#10b981] tracking-[0.2em] uppercase mb-[1.5vh]" style={{ fontSize: '1vw' }}>Portfolio</p>
              <p className="font-display font-black text-white mb-[0.5vh]" style={{ fontSize: '2vw' }}>$24,891</p>
              <p className="font-body text-[#10b981] mb-[1.5vh]" style={{ fontSize: '1.1vw' }}>+$1,284 (+5.4%)</p>
              <div className="flex-1 flex flex-col gap-[0.8vh]">
                <div className="flex justify-between items-center">
                  <span className="text-white/40 font-body" style={{ fontSize: '1.05vw' }}>Bitcoin</span>
                  <span className="text-white font-body" style={{ fontSize: '1.05vw' }}>62%</span>
                </div>
                <div className="w-full bg-white/10 rounded-full h-[0.5vh]">
                  <div className="bg-[#f59e0b] h-full rounded-full" style={{ width: '62%' }} />
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-white/40 font-body" style={{ fontSize: '1.05vw' }}>Ethereum</span>
                  <span className="text-white font-body" style={{ fontSize: '1.05vw' }}>28%</span>
                </div>
                <div className="w-full bg-white/10 rounded-full h-[0.5vh]">
                  <div className="bg-[#2563eb] h-full rounded-full" style={{ width: '28%' }} />
                </div>
              </div>
            </div>
            <div className="flex-1 bg-[#0d1526] border border-[#8b5cf6]/20 rounded-[1.5vw] p-[1.5vw] flex flex-col">
              <p className="font-body text-[#a78bfa] tracking-[0.2em] uppercase mb-[1.5vh]" style={{ fontSize: '1vw' }}>AI Assistant</p>
              <div className="bg-white/5 rounded-[0.8vw] px-[1vw] py-[0.8vh] mb-[1vh]">
                <p className="text-white/50 font-body" style={{ fontSize: '1vw' }}>What's your Bitcoin outlook?</p>
              </div>
              <div className="bg-[#8b5cf6]/15 border border-[#8b5cf6]/20 rounded-[0.8vw] px-[1vw] py-[0.8vh]">
                <p className="text-[#c4b5fd] font-body" style={{ fontSize: '1vw' }}>BTC shows strong momentum with RSI at 62, suggesting bullish continuation...</p>
              </div>
            </div>
            <div className="flex-1 bg-[#0d1526] border border-[#38bdf8]/20 rounded-[1.5vw] p-[1.5vw]">
              <p className="font-body text-[#38bdf8] tracking-[0.2em] uppercase mb-[1.5vh]" style={{ fontSize: '1vw' }}>Coin Detail</p>
              <p className="font-display font-black text-white" style={{ fontSize: '1.8vw' }}>Bitcoin</p>
              <p className="font-display font-bold text-white mb-[0.5vh]" style={{ fontSize: '1.5vw' }}>$67,420</p>
              <div className="h-[4vh] bg-gradient-to-r from-[#2563eb]/30 to-[#10b981]/30 rounded-[0.5vw] relative overflow-hidden">
                <div className="absolute inset-0 flex items-end px-[0.5vw] pb-[0.5vh]">
                  <div className="w-[8%] h-[40%] bg-[#2563eb]/60 rounded-sm mx-[0.1vw]" />
                  <div className="w-[8%] h-[60%] bg-[#2563eb]/60 rounded-sm mx-[0.1vw]" />
                  <div className="w-[8%] h-[50%] bg-[#2563eb]/60 rounded-sm mx-[0.1vw]" />
                  <div className="w-[8%] h-[80%] bg-[#10b981]/60 rounded-sm mx-[0.1vw]" />
                  <div className="w-[8%] h-[70%] bg-[#10b981]/60 rounded-sm mx-[0.1vw]" />
                  <div className="w-[8%] h-[90%] bg-[#10b981]/60 rounded-sm mx-[0.1vw]" />
                  <div className="w-[8%] h-[100%] bg-[#10b981]/80 rounded-sm mx-[0.1vw]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-[0.25vh] bg-gradient-to-r from-transparent via-[#2563eb]/60 to-transparent" />
    </div>
  );
}
