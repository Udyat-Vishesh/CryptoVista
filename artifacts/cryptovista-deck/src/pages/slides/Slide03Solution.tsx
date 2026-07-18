export default function Slide03Solution() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#080c14]">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a1628]/70 via-[#080c14] to-[#080c14]" />
      <div className="absolute top-[-8vh] left-[20vw] w-[55vw] h-[45vh] rounded-full bg-[#2563eb]/10 blur-[10vw]" />

      <div className="absolute top-[3.5vh] left-[4.5vw] text-[#2563eb] font-body tracking-[0.25em] uppercase font-medium" style={{ fontSize: '1.25vw' }}>Solution</div>
      <div className="absolute top-[3.5vh] right-[4.5vw] text-white/20 font-body" style={{ fontSize: '1.25vw' }}>03 / 25</div>

      <div className="absolute inset-0 flex flex-col items-center px-[5vw] pt-[10vh] pb-[4vh]">
        {/* Heading */}
        <div className="text-center mb-[4vh]">
          <h2 className="font-display font-black leading-tight bg-gradient-to-r from-white to-[#60a5fa] bg-clip-text text-transparent mb-[1vh]" style={{ fontSize: '4vw' }}>
            Introducing CryptoVista
          </h2>
          <p className="font-body text-white/45 max-w-[55vw]" style={{ fontSize: '1.7vw' }}>
            An AI-powered cryptocurrency analytics platform that combines everything an investor needs — in one seamless experience.
          </p>
        </div>

        {/* Feature cards — 3x2 */}
        <div className="grid grid-cols-3 gap-[1.8vw] w-full">
          <div className="bg-gradient-to-b from-[#2563eb]/12 to-[#2563eb]/4 border border-[#2563eb]/25 rounded-[1.5vw] px-[2vw] py-[2.5vh]">
            <div className="w-[2.8vw] h-[2.8vw] rounded-[0.7vw] bg-[#2563eb]/20 border border-[#2563eb]/30 flex items-center justify-center mb-[1.5vh]">
              <span className="text-[#60a5fa]" style={{ fontSize: '1.3vw' }}>&#8635;</span>
            </div>
            <p className="font-display font-bold text-white mb-[0.8vh]" style={{ fontSize: '1.7vw' }}>Live Market Tracking</p>
            <p className="font-body text-white/45" style={{ fontSize: '1.3vw' }}>Real-time prices, market cap, volume, and global stats from CoinGecko</p>
          </div>
          <div className="bg-gradient-to-b from-[#10b981]/12 to-[#10b981]/4 border border-[#10b981]/25 rounded-[1.5vw] px-[2vw] py-[2.5vh]">
            <div className="w-[2.8vw] h-[2.8vw] rounded-[0.7vw] bg-[#10b981]/20 border border-[#10b981]/30 flex items-center justify-center mb-[1.5vh]">
              <span className="text-[#10b981]" style={{ fontSize: '1.3vw' }}>$</span>
            </div>
            <p className="font-display font-bold text-white mb-[0.8vh]" style={{ fontSize: '1.7vw' }}>Portfolio Management</p>
            <p className="font-body text-white/45" style={{ fontSize: '1.3vw' }}>Track holdings, P&amp;L, allocation, and performance — all in one view</p>
          </div>
          <div className="bg-gradient-to-b from-[#8b5cf6]/12 to-[#8b5cf6]/4 border border-[#8b5cf6]/25 rounded-[1.5vw] px-[2vw] py-[2.5vh]">
            <div className="w-[2.8vw] h-[2.8vw] rounded-[0.7vw] bg-[#8b5cf6]/20 border border-[#8b5cf6]/30 flex items-center justify-center mb-[1.5vh]">
              <span className="text-[#a78bfa]" style={{ fontSize: '1.3vw' }}>&#9670;</span>
            </div>
            <p className="font-display font-bold text-white mb-[0.8vh]" style={{ fontSize: '1.7vw' }}>Technical Analysis</p>
            <p className="font-body text-white/45" style={{ fontSize: '1.3vw' }}>Interactive charts with RSI, MACD, moving averages, and OHLC data</p>
          </div>
          <div className="bg-gradient-to-b from-[#f59e0b]/12 to-[#f59e0b]/4 border border-[#f59e0b]/25 rounded-[1.5vw] px-[2vw] py-[2.5vh]">
            <div className="w-[2.8vw] h-[2.8vw] rounded-[0.7vw] bg-[#f59e0b]/20 border border-[#f59e0b]/30 flex items-center justify-center mb-[1.5vh]">
              <span className="text-[#fbbf24]" style={{ fontSize: '1.3vw' }}>AI</span>
            </div>
            <p className="font-display font-bold text-white mb-[0.8vh]" style={{ fontSize: '1.7vw' }}>AI Investment Assistant</p>
            <p className="font-body text-white/45" style={{ fontSize: '1.3vw' }}>Chat-driven guidance, coin analysis, risk assessment, and market summaries</p>
          </div>
          <div className="bg-gradient-to-b from-[#38bdf8]/12 to-[#38bdf8]/4 border border-[#38bdf8]/25 rounded-[1.5vw] px-[2vw] py-[2.5vh]">
            <div className="w-[2.8vw] h-[2.8vw] rounded-[0.7vw] bg-[#38bdf8]/20 border border-[#38bdf8]/30 flex items-center justify-center mb-[1.5vh]">
              <span className="text-[#38bdf8]" style={{ fontSize: '1.3vw' }}>~</span>
            </div>
            <p className="font-display font-bold text-white mb-[0.8vh]" style={{ fontSize: '1.7vw' }}>Interactive Charts</p>
            <p className="font-body text-white/45" style={{ fontSize: '1.3vw' }}>Area, candlestick, and comparison charts with zoom, timeframes, and annotations</p>
          </div>
          <div className="bg-gradient-to-b from-[#ec4899]/12 to-[#ec4899]/4 border border-[#ec4899]/25 rounded-[1.5vw] px-[2vw] py-[2.5vh]">
            <div className="w-[2.8vw] h-[2.8vw] rounded-[0.7vw] bg-[#ec4899]/20 border border-[#ec4899]/30 flex items-center justify-center mb-[1.5vh]">
              <span className="text-[#f472b6]" style={{ fontSize: '1.3vw' }}>&#9733;</span>
            </div>
            <p className="font-display font-bold text-white mb-[0.8vh]" style={{ fontSize: '1.7vw' }}>Personalized Insights</p>
            <p className="font-body text-white/45" style={{ fontSize: '1.3vw' }}>Watchlists, coin comparison, news, and tailored AI-driven recommendations</p>
          </div>
        </div>

        {/* Bottom tagline */}
        <div className="mt-[3vh] flex items-center gap-[1.5vw]">
          <div className="h-[0.15vh] w-[4vw] bg-gradient-to-r from-transparent to-[#2563eb]/60" />
          <p className="font-display font-bold text-[#60a5fa] tracking-[0.2em] uppercase" style={{ fontSize: '1.5vw' }}>One Platform. Everything.</p>
          <div className="h-[0.15vh] w-[4vw] bg-gradient-to-l from-transparent to-[#2563eb]/60" />
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-[0.25vh] bg-gradient-to-r from-transparent via-[#2563eb]/60 to-transparent" />
    </div>
  );
}
