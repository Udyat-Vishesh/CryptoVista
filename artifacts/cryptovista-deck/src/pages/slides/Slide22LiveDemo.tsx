export default function Slide22LiveDemo() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#080c14]">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0d1a35]/70 via-[#080c14] to-[#080c14]" />
      <div className="absolute top-[-3vh] left-[20vw] w-[55vw] h-[40vh] rounded-full bg-[#2563eb]/8 blur-[10vw]" />

      <div className="absolute top-[3.5vh] left-[4.5vw] text-[#2563eb] font-body tracking-[0.25em] uppercase font-medium" style={{ fontSize: '1.25vw' }}>Demo</div>
      <div className="absolute top-[3.5vh] right-[4.5vw] text-white/20 font-body" style={{ fontSize: '1.25vw' }}>22 / 25</div>

      <div className="absolute inset-0 flex gap-[4vw] px-[5vw] pt-[10vh] pb-[5vh]">
        {/* Left */}
        <div className="w-[36vw] flex flex-col justify-center">
          <div className="inline-flex items-center gap-[0.6vw] bg-[#10b981]/12 border border-[#10b981]/20 rounded-full px-[1.2vw] py-[0.5vh] mb-[2.5vh]">
            <div className="w-[0.5vw] h-[0.5vw] rounded-full bg-[#10b981]" />
            <span className="text-[#10b981] font-body" style={{ fontSize: '1.15vw' }}>Live Application</span>
          </div>
          <h2 className="font-display font-black text-white leading-tight mb-[2vh]" style={{ fontSize: '4vw' }}>Live Demonstration</h2>
          <p className="font-body text-white/40 mb-[3vh]" style={{ fontSize: '1.6vw' }}>A guided walkthrough of every major feature — from search to portfolio analysis.</p>
          <div className="bg-gradient-to-b from-[#2563eb]/12 to-transparent border border-[#2563eb]/20 rounded-[1.2vw] px-[2vw] py-[2vh]">
            <p className="font-display font-bold text-[#60a5fa] mb-[1vh]" style={{ fontSize: '1.4vw' }}>What you'll see</p>
            <div className="flex flex-col gap-[0.8vh]">
              <p className="font-body text-white/50" style={{ fontSize: '1.3vw' }}>+ Live market data loading from CoinGecko</p>
              <p className="font-body text-white/50" style={{ fontSize: '1.3vw' }}>+ Real-time portfolio P&amp;L calculation</p>
              <p className="font-body text-white/50" style={{ fontSize: '1.3vw' }}>+ Interactive OHLC candlestick charts</p>
              <p className="font-body text-white/50" style={{ fontSize: '1.3vw' }}>+ AI assistant answering coin questions</p>
            </div>
          </div>
        </div>

        {/* Right — demo steps */}
        <div className="flex-1 flex flex-col justify-center gap-[1.8vh]">
          <div className="flex items-center gap-[1.5vw] bg-white/4 border border-white/8 rounded-[1.2vw] px-[2vw] py-[1.8vh]">
            <div className="w-[2.5vw] h-[2.5vw] rounded-full bg-[#2563eb] flex items-center justify-center flex-shrink-0">
              <span className="font-display font-black text-white" style={{ fontSize: '1vw' }}>1</span>
            </div>
            <div className="flex-1">
              <p className="font-display font-bold text-white" style={{ fontSize: '1.5vw' }}>Homepage</p>
              <p className="font-body text-white/35" style={{ fontSize: '1.2vw' }}>Global market stats, trending coins, Fear &amp; Greed Index</p>
            </div>
          </div>
          <div className="flex items-center gap-[1.5vw] bg-white/4 border border-white/8 rounded-[1.2vw] px-[2vw] py-[1.8vh]">
            <div className="w-[2.5vw] h-[2.5vw] rounded-full bg-white/15 flex items-center justify-center flex-shrink-0">
              <span className="font-display font-black text-white" style={{ fontSize: '1vw' }}>2</span>
            </div>
            <div className="flex-1">
              <p className="font-display font-bold text-white" style={{ fontSize: '1.5vw' }}>Search + Markets</p>
              <p className="font-body text-white/35" style={{ fontSize: '1.2vw' }}>Global search across 17K+ coins with live price table</p>
            </div>
          </div>
          <div className="flex items-center gap-[1.5vw] bg-white/4 border border-white/8 rounded-[1.2vw] px-[2vw] py-[1.8vh]">
            <div className="w-[2.5vw] h-[2.5vw] rounded-full bg-white/15 flex items-center justify-center flex-shrink-0">
              <span className="font-display font-black text-white" style={{ fontSize: '1vw' }}>3</span>
            </div>
            <div className="flex-1">
              <p className="font-display font-bold text-white" style={{ fontSize: '1.5vw' }}>Coin Detail + Chart</p>
              <p className="font-body text-white/35" style={{ fontSize: '1.2vw' }}>Area and candlestick charts with RSI indicator overlay</p>
            </div>
          </div>
          <div className="flex items-center gap-[1.5vw] bg-white/4 border border-white/8 rounded-[1.2vw] px-[2vw] py-[1.8vh]">
            <div className="w-[2.5vw] h-[2.5vw] rounded-full bg-white/15 flex items-center justify-center flex-shrink-0">
              <span className="font-display font-black text-white" style={{ fontSize: '1vw' }}>4</span>
            </div>
            <div className="flex-1">
              <p className="font-display font-bold text-white" style={{ fontSize: '1.5vw' }}>Portfolio Tracker</p>
              <p className="font-body text-white/35" style={{ fontSize: '1.2vw' }}>Add holdings, view allocation chart and live P&amp;L</p>
            </div>
          </div>
          <div className="flex items-center gap-[1.5vw] bg-white/4 border border-white/8 rounded-[1.2vw] px-[2vw] py-[1.8vh]">
            <div className="w-[2.5vw] h-[2.5vw] rounded-full bg-white/15 flex items-center justify-center flex-shrink-0">
              <span className="font-display font-black text-white" style={{ fontSize: '1vw' }}>5</span>
            </div>
            <div className="flex-1">
              <p className="font-display font-bold text-white" style={{ fontSize: '1.5vw' }}>AI Assistant</p>
              <p className="font-body text-white/35" style={{ fontSize: '1.2vw' }}>Ask about Bitcoin analysis, market outlook, portfolio guidance</p>
            </div>
          </div>
          <div className="flex items-center gap-[1.5vw] bg-gradient-to-r from-[#2563eb]/12 to-transparent border border-[#2563eb]/20 rounded-[1.2vw] px-[2vw] py-[1.8vh]">
            <div className="w-[2.5vw] h-[2.5vw] rounded-full bg-white/15 flex items-center justify-center flex-shrink-0">
              <span className="font-display font-black text-white" style={{ fontSize: '1vw' }}>6</span>
            </div>
            <div className="flex-1">
              <p className="font-display font-bold text-white" style={{ fontSize: '1.5vw' }}>Compare + Watchlist</p>
              <p className="font-body text-white/35" style={{ fontSize: '1.2vw' }}>Side-by-side coin comparison and saved watchlist with live prices</p>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-[0.25vh] bg-gradient-to-r from-transparent via-[#2563eb]/60 to-transparent" />
    </div>
  );
}
