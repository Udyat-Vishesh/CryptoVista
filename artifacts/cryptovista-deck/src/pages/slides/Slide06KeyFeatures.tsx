export default function Slide06KeyFeatures() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#080c14]">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0d1a35]/60 via-[#080c14] to-[#080c14]" />
      <div className="absolute top-[-5vh] left-[30vw] w-[40vw] h-[35vh] rounded-full bg-[#2563eb]/8 blur-[8vw]" />

      <div className="absolute top-[3.5vh] left-[4.5vw] text-[#2563eb] font-body tracking-[0.25em] uppercase font-medium" style={{ fontSize: '1.25vw' }}>Features</div>
      <div className="absolute top-[3.5vh] right-[4.5vw] text-white/20 font-body" style={{ fontSize: '1.25vw' }}>06 / 25</div>

      <div className="absolute inset-0 flex flex-col px-[5vw] pt-[10vh] pb-[4vh]">
        <div className="mb-[3vh]">
          <h2 className="font-display font-black text-white leading-tight" style={{ fontSize: '4vw' }}>Key Features</h2>
          <p className="font-body text-white/40" style={{ fontSize: '1.6vw' }}>Every tool a serious investor needs, beautifully designed.</p>
        </div>

        {/* 4-column feature grid — 3 rows of 4 = 12 items (we have 11, fill last with a summary) */}
        <div className="grid grid-cols-4 gap-[1.5vw] flex-1">
          <div className="bg-white/4 border border-white/8 rounded-[1.2vw] px-[1.5vw] py-[2vh] flex items-start gap-[1vw]">
            <div className="w-[2vw] h-[2vw] rounded-[0.4vw] bg-[#2563eb]/20 border border-[#2563eb]/25 flex-shrink-0 flex items-center justify-center mt-[0.2vh]">
              <span className="text-[#60a5fa]" style={{ fontSize: '0.9vw' }}>&#9638;</span>
            </div>
            <div>
              <p className="font-display font-semibold text-white mb-[0.3vh]" style={{ fontSize: '1.4vw' }}>Professional Dashboard</p>
              <p className="font-body text-white/35" style={{ fontSize: '1.15vw' }}>Unified view of the entire market</p>
            </div>
          </div>
          <div className="bg-white/4 border border-white/8 rounded-[1.2vw] px-[1.5vw] py-[2vh] flex items-start gap-[1vw]">
            <div className="w-[2vw] h-[2vw] rounded-[0.4vw] bg-[#10b981]/20 border border-[#10b981]/25 flex-shrink-0 flex items-center justify-center mt-[0.2vh]">
              <span className="text-[#10b981]" style={{ fontSize: '0.9vw' }}>$</span>
            </div>
            <div>
              <p className="font-display font-semibold text-white mb-[0.3vh]" style={{ fontSize: '1.4vw' }}>Live Market Prices</p>
              <p className="font-body text-white/35" style={{ fontSize: '1.15vw' }}>Real-time data from CoinGecko</p>
            </div>
          </div>
          <div className="bg-white/4 border border-white/8 rounded-[1.2vw] px-[1.5vw] py-[2vh] flex items-start gap-[1vw]">
            <div className="w-[2vw] h-[2vw] rounded-[0.4vw] bg-[#8b5cf6]/20 border border-[#8b5cf6]/25 flex-shrink-0 flex items-center justify-center mt-[0.2vh]">
              <span className="text-[#a78bfa]" style={{ fontSize: '0.9vw' }}>~</span>
            </div>
            <div>
              <p className="font-display font-semibold text-white mb-[0.3vh]" style={{ fontSize: '1.4vw' }}>Interactive Charts</p>
              <p className="font-body text-white/35" style={{ fontSize: '1.15vw' }}>OHLC, area, and comparison views</p>
            </div>
          </div>
          <div className="bg-white/4 border border-white/8 rounded-[1.2vw] px-[1.5vw] py-[2vh] flex items-start gap-[1vw]">
            <div className="w-[2vw] h-[2vw] rounded-[0.4vw] bg-[#f59e0b]/20 border border-[#f59e0b]/25 flex-shrink-0 flex items-center justify-center mt-[0.2vh]">
              <span className="text-[#fbbf24]" style={{ fontSize: '0.9vw' }}>&#9673;</span>
            </div>
            <div>
              <p className="font-display font-semibold text-white mb-[0.3vh]" style={{ fontSize: '1.4vw' }}>Portfolio Analytics</p>
              <p className="font-body text-white/35" style={{ fontSize: '1.15vw' }}>P&amp;L, allocation, risk scoring</p>
            </div>
          </div>
          <div className="bg-white/4 border border-white/8 rounded-[1.2vw] px-[1.5vw] py-[2vh] flex items-start gap-[1vw]">
            <div className="w-[2vw] h-[2vw] rounded-[0.4vw] bg-[#ec4899]/20 border border-[#ec4899]/25 flex-shrink-0 flex items-center justify-center mt-[0.2vh]">
              <span className="text-[#f472b6]" style={{ fontSize: '0.9vw' }}>AI</span>
            </div>
            <div>
              <p className="font-display font-semibold text-white mb-[0.3vh]" style={{ fontSize: '1.4vw' }}>AI Assistant</p>
              <p className="font-body text-white/35" style={{ fontSize: '1.15vw' }}>Chat-driven investment guidance</p>
            </div>
          </div>
          <div className="bg-white/4 border border-white/8 rounded-[1.2vw] px-[1.5vw] py-[2vh] flex items-start gap-[1vw]">
            <div className="w-[2vw] h-[2vw] rounded-[0.4vw] bg-[#38bdf8]/20 border border-[#38bdf8]/25 flex-shrink-0 flex items-center justify-center mt-[0.2vh]">
              <span className="text-[#38bdf8]" style={{ fontSize: '0.9vw' }}>&#9733;</span>
            </div>
            <div>
              <p className="font-display font-semibold text-white mb-[0.3vh]" style={{ fontSize: '1.4vw' }}>Watchlist</p>
              <p className="font-body text-white/35" style={{ fontSize: '1.15vw' }}>Track your favourite coins live</p>
            </div>
          </div>
          <div className="bg-white/4 border border-white/8 rounded-[1.2vw] px-[1.5vw] py-[2vh] flex items-start gap-[1vw]">
            <div className="w-[2vw] h-[2vw] rounded-[0.4vw] bg-[#2563eb]/20 border border-[#2563eb]/25 flex-shrink-0 flex items-center justify-center mt-[0.2vh]">
              <span className="text-[#60a5fa]" style={{ fontSize: '0.9vw' }}>=</span>
            </div>
            <div>
              <p className="font-display font-semibold text-white mb-[0.3vh]" style={{ fontSize: '1.4vw' }}>Coin Comparison</p>
              <p className="font-body text-white/35" style={{ fontSize: '1.15vw' }}>Side-by-side coin analysis</p>
            </div>
          </div>
          <div className="bg-white/4 border border-white/8 rounded-[1.2vw] px-[1.5vw] py-[2vh] flex items-start gap-[1vw]">
            <div className="w-[2vw] h-[2vw] rounded-[0.4vw] bg-[#10b981]/20 border border-[#10b981]/25 flex-shrink-0 flex items-center justify-center mt-[0.2vh]">
              <span className="text-[#10b981]" style={{ fontSize: '0.9vw' }}>&#9650;</span>
            </div>
            <div>
              <p className="font-display font-semibold text-white mb-[0.3vh]" style={{ fontSize: '1.4vw' }}>Technical Indicators</p>
              <p className="font-body text-white/35" style={{ fontSize: '1.15vw' }}>RSI, MACD, moving averages</p>
            </div>
          </div>
          <div className="bg-white/4 border border-white/8 rounded-[1.2vw] px-[1.5vw] py-[2vh] flex items-start gap-[1vw]">
            <div className="w-[2vw] h-[2vw] rounded-[0.4vw] bg-[#1e293b] border border-white/15 flex-shrink-0 flex items-center justify-center mt-[0.2vh]">
              <span className="text-white/60" style={{ fontSize: '0.9vw' }}>&#9643;</span>
            </div>
            <div>
              <p className="font-display font-semibold text-white mb-[0.3vh]" style={{ fontSize: '1.4vw' }}>Dark Mode</p>
              <p className="font-body text-white/35" style={{ fontSize: '1.15vw' }}>Premium dark-first design system</p>
            </div>
          </div>
          <div className="bg-white/4 border border-white/8 rounded-[1.2vw] px-[1.5vw] py-[2vh] flex items-start gap-[1vw]">
            <div className="w-[2vw] h-[2vw] rounded-[0.4vw] bg-[#8b5cf6]/20 border border-[#8b5cf6]/25 flex-shrink-0 flex items-center justify-center mt-[0.2vh]">
              <span className="text-[#a78bfa]" style={{ fontSize: '0.9vw' }}>&#9645;</span>
            </div>
            <div>
              <p className="font-display font-semibold text-white mb-[0.3vh]" style={{ fontSize: '1.4vw' }}>Responsive Design</p>
              <p className="font-body text-white/35" style={{ fontSize: '1.15vw' }}>Optimised for all screen sizes</p>
            </div>
          </div>
          <div className="bg-white/4 border border-white/8 rounded-[1.2vw] px-[1.5vw] py-[2vh] flex items-start gap-[1vw]">
            <div className="w-[2vw] h-[2vw] rounded-[0.4vw] bg-[#38bdf8]/20 border border-[#38bdf8]/25 flex-shrink-0 flex items-center justify-center mt-[0.2vh]">
              <span className="text-[#38bdf8]" style={{ fontSize: '0.9vw' }}>&#9670;</span>
            </div>
            <div>
              <p className="font-display font-semibold text-white mb-[0.3vh]" style={{ fontSize: '1.4vw' }}>Modern UI</p>
              <p className="font-body text-white/35" style={{ fontSize: '1.15vw' }}>Glassmorphism with fluid motion</p>
            </div>
          </div>
          <div className="bg-gradient-to-br from-[#2563eb]/15 to-[#38bdf8]/8 border border-[#2563eb]/30 rounded-[1.2vw] px-[1.5vw] py-[2vh] flex items-center justify-center">
            <p className="font-display font-bold text-[#60a5fa] text-center" style={{ fontSize: '1.4vw' }}>+ 20 more advanced capabilities</p>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-[0.25vh] bg-gradient-to-r from-transparent via-[#2563eb]/60 to-transparent" />
    </div>
  );
}
