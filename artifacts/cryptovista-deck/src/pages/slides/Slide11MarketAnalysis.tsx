export default function Slide11MarketAnalysis() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#080c14]">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a1628]/80 via-[#080c14] to-[#080c14]" />
      <div className="absolute bottom-[-5vh] left-[20vw] w-[50vw] h-[40vh] rounded-full bg-[#38bdf8]/6 blur-[9vw]" />

      <div className="absolute top-[3.5vh] left-[4.5vw] text-[#2563eb] font-body tracking-[0.25em] uppercase font-medium" style={{ fontSize: '1.25vw' }}>Analysis</div>
      <div className="absolute top-[3.5vh] right-[4.5vw] text-white/20 font-body" style={{ fontSize: '1.25vw' }}>11 / 25</div>

      <div className="absolute inset-0 flex gap-[4vw] px-[5vw] pt-[10vh] pb-[5vh]">
        {/* Left */}
        <div className="flex-1 flex flex-col">
          <h2 className="font-display font-black text-white leading-tight mb-[2vh]" style={{ fontSize: '4vw' }}>Market Analysis</h2>
          <p className="font-body text-white/40 mb-[3vh]" style={{ fontSize: '1.6vw' }}>Interactive charts and technical indicators — the same tools used by professional traders.</p>

          {/* Indicators grid */}
          <div className="grid grid-cols-2 gap-[1.5vw] flex-1">
            <div className="bg-white/4 border border-white/8 rounded-[1.2vw] px-[1.8vw] py-[2vh]">
              <div className="flex items-center gap-[0.8vw] mb-[1vh]">
                <div className="w-[0.8vw] h-[0.8vw] rounded-full bg-[#f59e0b]" />
                <p className="font-display font-bold text-white" style={{ fontSize: '1.5vw' }}>RSI</p>
              </div>
              <p className="font-body text-white/40" style={{ fontSize: '1.2vw' }}>Relative Strength Index — identify overbought and oversold market conditions with precision</p>
            </div>
            <div className="bg-white/4 border border-white/8 rounded-[1.2vw] px-[1.8vw] py-[2vh]">
              <div className="flex items-center gap-[0.8vw] mb-[1vh]">
                <div className="w-[0.8vw] h-[0.8vw] rounded-full bg-[#2563eb]" />
                <p className="font-display font-bold text-white" style={{ fontSize: '1.5vw' }}>MACD</p>
              </div>
              <p className="font-body text-white/40" style={{ fontSize: '1.2vw' }}>Momentum and trend direction signals from moving average convergence and divergence</p>
            </div>
            <div className="bg-white/4 border border-white/8 rounded-[1.2vw] px-[1.8vw] py-[2vh]">
              <div className="flex items-center gap-[0.8vw] mb-[1vh]">
                <div className="w-[0.8vw] h-[0.8vw] rounded-full bg-[#10b981]" />
                <p className="font-display font-bold text-white" style={{ fontSize: '1.5vw' }}>Moving Averages</p>
              </div>
              <p className="font-body text-white/40" style={{ fontSize: '1.2vw' }}>SMA and EMA overlays on price charts to reveal trend direction and support levels</p>
            </div>
            <div className="bg-white/4 border border-white/8 rounded-[1.2vw] px-[1.8vw] py-[2vh]">
              <div className="flex items-center gap-[0.8vw] mb-[1vh]">
                <div className="w-[0.8vw] h-[0.8vw] rounded-full bg-[#8b5cf6]" />
                <p className="font-display font-bold text-white" style={{ fontSize: '1.5vw' }}>Volume Analysis</p>
              </div>
              <p className="font-body text-white/40" style={{ fontSize: '1.2vw' }}>Trade volume histogram to confirm breakouts, reversals, and price momentum shifts</p>
            </div>
            <div className="bg-white/4 border border-white/8 rounded-[1.2vw] px-[1.8vw] py-[2vh]">
              <div className="flex items-center gap-[0.8vw] mb-[1vh]">
                <div className="w-[0.8vw] h-[0.8vw] rounded-full bg-[#38bdf8]" />
                <p className="font-display font-bold text-white" style={{ fontSize: '1.5vw' }}>Timeframes</p>
              </div>
              <p className="font-body text-white/40" style={{ fontSize: '1.2vw' }}>1H · 4H · 1D · 7D · 30D · 1Y views with zoom and pan controls for deep-dive analysis</p>
            </div>
            <div className="bg-gradient-to-br from-[#2563eb]/12 to-transparent border border-[#2563eb]/25 rounded-[1.2vw] px-[1.8vw] py-[2vh]">
              <div className="flex items-center gap-[0.8vw] mb-[1vh]">
                <div className="w-[0.8vw] h-[0.8vw] rounded-full bg-[#ec4899]" />
                <p className="font-display font-bold text-white" style={{ fontSize: '1.5vw' }}>OHLC Candlesticks</p>
              </div>
              <p className="font-body text-white/40" style={{ fontSize: '1.2vw' }}>Full open/high/low/close candle charts — the gold standard for price action analysis</p>
            </div>
          </div>
        </div>

        {/* Right — chart mockup */}
        <div className="w-[32vw] bg-[#0d1526] border border-[#2563eb]/20 rounded-[1.5vw] p-[1.8vw] flex flex-col">
          <div className="flex items-center justify-between mb-[2vh]">
            <div>
              <p className="font-display font-bold text-white" style={{ fontSize: '1.5vw' }}>BTC / USD</p>
              <p className="font-display font-black text-[#10b981]" style={{ fontSize: '2vw' }}>$67,420</p>
            </div>
            <div className="flex gap-[0.6vw]">
              <div className="bg-[#2563eb]/20 border border-[#2563eb]/30 rounded-[0.4vw] px-[0.8vw] py-[0.4vh]">
                <span className="text-[#60a5fa] font-body" style={{ fontSize: '1vw' }}>1D</span>
              </div>
              <div className="bg-white/5 rounded-[0.4vw] px-[0.8vw] py-[0.4vh]">
                <span className="text-white/40 font-body" style={{ fontSize: '1vw' }}>7D</span>
              </div>
              <div className="bg-white/5 rounded-[0.4vw] px-[0.8vw] py-[0.4vh]">
                <span className="text-white/40 font-body" style={{ fontSize: '1vw' }}>30D</span>
              </div>
            </div>
          </div>
          {/* Fake area chart */}
          <div className="flex-1 relative bg-gradient-to-b from-[#2563eb]/8 to-transparent rounded-[1vw] overflow-hidden border border-white/5">
            <svg viewBox="0 0 400 200" className="w-full h-full" preserveAspectRatio="none">
              <defs>
                <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2563eb" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M0,160 L40,140 L80,150 L120,120 L160,100 L200,110 L240,80 L280,60 L320,70 L360,40 L400,30 L400,200 L0,200 Z" fill="url(#areaGrad)" />
              <path d="M0,160 L40,140 L80,150 L120,120 L160,100 L200,110 L240,80 L280,60 L320,70 L360,40 L400,30" fill="none" stroke="#2563eb" strokeWidth="2" />
              <circle cx="400" cy="30" r="4" fill="#10b981" />
            </svg>
          </div>
          {/* RSI bar */}
          <div className="mt-[1.5vh]">
            <div className="flex justify-between mb-[0.5vh]">
              <span className="text-white/40 font-body" style={{ fontSize: '1vw' }}>RSI (14)</span>
              <span className="text-[#f59e0b] font-display font-semibold" style={{ fontSize: '1vw' }}>62.4</span>
            </div>
            <div className="w-full bg-white/10 rounded-full h-[0.6vh]">
              <div className="bg-[#f59e0b] h-full rounded-full" style={{ width: '62.4%' }} />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-[0.25vh] bg-gradient-to-r from-transparent via-[#2563eb]/60 to-transparent" />
    </div>
  );
}
