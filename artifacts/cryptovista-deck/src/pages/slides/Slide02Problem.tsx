export default function Slide02Problem() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#080c14]">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0d1526]/80 via-[#080c14] to-[#080c14]" />
      <div className="absolute top-[-5vh] right-[-5vw] w-[40vw] h-[50vh] rounded-full bg-[#ef4444]/6 blur-[8vw]" />
      <div className="absolute bottom-[-5vh] left-[-5vw] w-[35vw] h-[40vh] rounded-full bg-[#2563eb]/8 blur-[8vw]" />

      {/* Labels */}
      <div className="absolute top-[3.5vh] left-[4.5vw] text-[#ef4444] font-body tracking-[0.25em] uppercase font-medium" style={{ fontSize: '1.25vw' }}>Problem</div>
      <div className="absolute top-[3.5vh] right-[4.5vw] text-white/20 font-body" style={{ fontSize: '1.25vw' }}>02 / 25</div>

      <div className="absolute inset-0 flex flex-col px-[6vw] pt-[10vh] pb-[5vh]">
        {/* Heading */}
        <div className="mb-[4.5vh]">
          <h2 className="font-display font-black text-white leading-tight mb-[1vh]" style={{ fontSize: '4vw' }}>
            The Crypto Investor's Dilemma
          </h2>
          <p className="font-body text-white/45" style={{ fontSize: '1.7vw' }}>
            Investors face fragmented, overwhelming, and inaccessible information every day.
          </p>
        </div>

        {/* Pain points — 2 columns */}
        <div className="grid grid-cols-2 gap-x-[3vw] gap-y-[2.2vh] flex-1">
          {/* Col 1 */}
          <div className="flex flex-col gap-[2.2vh]">
            <div className="flex items-start gap-[1.2vw] bg-white/4 border border-white/8 rounded-[1.2vw] px-[1.8vw] py-[1.8vh]">
              <div className="mt-[0.2vh] w-[2vw] h-[2vw] rounded-[0.5vw] bg-[#ef4444]/15 border border-[#ef4444]/20 flex items-center justify-center flex-shrink-0">
                <span className="text-[#ef4444]" style={{ fontSize: '1vw' }}>!</span>
              </div>
              <div>
                <p className="text-white font-display font-semibold mb-[0.3vh]" style={{ fontSize: '1.6vw' }}>Scattered Information</p>
                <p className="text-white/45 font-body" style={{ fontSize: '1.3vw' }}>Too much data spread across dozens of platforms with no unified view</p>
              </div>
            </div>
            <div className="flex items-start gap-[1.2vw] bg-white/4 border border-white/8 rounded-[1.2vw] px-[1.8vw] py-[1.8vh]">
              <div className="mt-[0.2vh] w-[2vw] h-[2vw] rounded-[0.5vw] bg-[#f59e0b]/15 border border-[#f59e0b]/20 flex items-center justify-center flex-shrink-0">
                <span className="text-[#f59e0b]" style={{ fontSize: '1vw' }}>!</span>
              </div>
              <div>
                <p className="text-white font-display font-semibold mb-[0.3vh]" style={{ fontSize: '1.6vw' }}>Difficult Portfolio Tracking</p>
                <p className="text-white/45 font-body" style={{ fontSize: '1.3vw' }}>No single tool to monitor holdings, P&amp;L, and allocation in real time</p>
              </div>
            </div>
            <div className="flex items-start gap-[1.2vw] bg-white/4 border border-white/8 rounded-[1.2vw] px-[1.8vw] py-[1.8vh]">
              <div className="mt-[0.2vh] w-[2vw] h-[2vw] rounded-[0.5vw] bg-[#8b5cf6]/15 border border-[#8b5cf6]/20 flex items-center justify-center flex-shrink-0">
                <span className="text-[#8b5cf6]" style={{ fontSize: '1vw' }}>!</span>
              </div>
              <div>
                <p className="text-white font-display font-semibold mb-[0.3vh]" style={{ fontSize: '1.6vw' }}>Beginners Lack Guidance</p>
                <p className="text-white/45 font-body" style={{ fontSize: '1.3vw' }}>New investors have no AI mentor to help them navigate complex markets</p>
              </div>
            </div>
            <div className="flex items-start gap-[1.2vw] bg-white/4 border border-white/8 rounded-[1.2vw] px-[1.8vw] py-[1.8vh]">
              <div className="mt-[0.2vh] w-[2vw] h-[2vw] rounded-[0.5vw] bg-[#ef4444]/15 border border-[#ef4444]/20 flex items-center justify-center flex-shrink-0">
                <span className="text-[#ef4444]" style={{ fontSize: '1vw' }}>!</span>
              </div>
              <div>
                <p className="text-white font-display font-semibold mb-[0.3vh]" style={{ fontSize: '1.6vw' }}>Technical Analysis is Hard</p>
                <p className="text-white/45 font-body" style={{ fontSize: '1.3vw' }}>RSI, MACD, and moving averages remain inaccessible to most investors</p>
              </div>
            </div>
          </div>
          {/* Col 2 */}
          <div className="flex flex-col gap-[2.2vh]">
            <div className="flex items-start gap-[1.2vw] bg-white/4 border border-white/8 rounded-[1.2vw] px-[1.8vw] py-[1.8vh]">
              <div className="mt-[0.2vh] w-[2vw] h-[2vw] rounded-[0.5vw] bg-[#f59e0b]/15 border border-[#f59e0b]/20 flex items-center justify-center flex-shrink-0">
                <span className="text-[#f59e0b]" style={{ fontSize: '1vw' }}>!</span>
              </div>
              <div>
                <p className="text-white font-display font-semibold mb-[0.3vh]" style={{ fontSize: '1.6vw' }}>Constant App Switching</p>
                <p className="text-white/45 font-body" style={{ fontSize: '1.3vw' }}>Investors juggle CoinMarketCap, TradingView, Binance, and more simultaneously</p>
              </div>
            </div>
            <div className="flex items-start gap-[1.2vw] bg-white/4 border border-white/8 rounded-[1.2vw] px-[1.8vw] py-[1.8vh]">
              <div className="mt-[0.2vh] w-[2vw] h-[2vw] rounded-[0.5vw] bg-[#8b5cf6]/15 border border-[#8b5cf6]/20 flex items-center justify-center flex-shrink-0">
                <span className="text-[#8b5cf6]" style={{ fontSize: '1vw' }}>!</span>
              </div>
              <div>
                <p className="text-white font-display font-semibold mb-[0.3vh]" style={{ fontSize: '1.6vw' }}>Information Overload</p>
                <p className="text-white/45 font-body" style={{ fontSize: '1.3vw' }}>Thousands of coins, endless charts, conflicting signals — no clear direction</p>
              </div>
            </div>
            <div className="flex items-start gap-[1.2vw] bg-white/4 border border-white/8 rounded-[1.2vw] px-[1.8vw] py-[1.8vh]">
              <div className="mt-[0.2vh] w-[2vw] h-[2vw] rounded-[0.5vw] bg-[#ef4444]/15 border border-[#ef4444]/20 flex items-center justify-center flex-shrink-0">
                <span className="text-[#ef4444]" style={{ fontSize: '1vw' }}>!</span>
              </div>
              <div>
                <p className="text-white font-display font-semibold mb-[0.3vh]" style={{ fontSize: '1.6vw' }}>No Unified Dashboard</p>
                <p className="text-white/45 font-body" style={{ fontSize: '1.3vw' }}>The market lacks a single intelligent hub combining data, analysis, and AI</p>
              </div>
            </div>
            {/* Bottom stat */}
            <div className="bg-gradient-to-r from-[#ef4444]/10 to-[#f59e0b]/10 border border-[#ef4444]/20 rounded-[1.2vw] px-[1.8vw] py-[1.8vh] flex items-center gap-[1.5vw]">
              <span className="font-display font-black text-[#ef4444]" style={{ fontSize: '3vw' }}>83%</span>
              <p className="text-white/50 font-body" style={{ fontSize: '1.35vw' }}>of retail investors report difficulty keeping track of their crypto portfolio across platforms</p>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-[0.25vh] bg-gradient-to-r from-transparent via-[#ef4444]/40 to-transparent" />
    </div>
  );
}
