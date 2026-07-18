export default function Slide18FutureScope() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#080c14]">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0d1a35]/70 via-[#080c14] to-[#080c14]" />
      <div className="absolute bottom-[-5vh] left-[10vw] w-[55vw] h-[45vh] rounded-full bg-[#2563eb]/7 blur-[10vw]" />

      <div className="absolute top-[3.5vh] left-[4.5vw] text-[#2563eb] font-body tracking-[0.25em] uppercase font-medium" style={{ fontSize: '1.25vw' }}>Roadmap</div>
      <div className="absolute top-[3.5vh] right-[4.5vw] text-white/20 font-body" style={{ fontSize: '1.25vw' }}>18 / 25</div>

      <div className="absolute inset-0 flex flex-col px-[5vw] pt-[10vh] pb-[5vh]">
        <div className="mb-[3.5vh]">
          <h2 className="font-display font-black text-white leading-tight" style={{ fontSize: '4vw' }}>Future Scope</h2>
          <p className="font-body text-white/40" style={{ fontSize: '1.6vw' }}>The roadmap from MVP to a full institutional-grade platform.</p>
        </div>

        {/* Three phase columns */}
        <div className="grid grid-cols-3 gap-[2vw] flex-1">
          {/* Phase 1 */}
          <div className="flex flex-col">
            <div className="flex items-center gap-[1vw] mb-[2vh]">
              <div className="w-[2.5vw] h-[2.5vw] rounded-full bg-[#10b981] flex items-center justify-center flex-shrink-0">
                <span className="text-white font-display font-black" style={{ fontSize: '1.1vw' }}>1</span>
              </div>
              <div>
                <p className="font-display font-bold text-[#34d399]" style={{ fontSize: '1.5vw' }}>Near-Term</p>
                <p className="font-body text-white/35" style={{ fontSize: '1.1vw' }}>Q3–Q4 2026</p>
              </div>
            </div>
            <div className="flex flex-col gap-[1.2vh]">
              <div className="bg-white/4 border border-white/8 rounded-[1vw] px-[1.5vw] py-[1.5vh]">
                <p className="font-display font-semibold text-white mb-[0.3vh]" style={{ fontSize: '1.4vw' }}>Mobile App</p>
                <p className="font-body text-white/35" style={{ fontSize: '1.15vw' }}>React Native / Expo cross-platform app for iOS and Android</p>
              </div>
              <div className="bg-white/4 border border-white/8 rounded-[1vw] px-[1.5vw] py-[1.5vh]">
                <p className="font-display font-semibold text-white mb-[0.3vh]" style={{ fontSize: '1.4vw' }}>Cloud Sync</p>
                <p className="font-body text-white/35" style={{ fontSize: '1.15vw' }}>User accounts with portfolio sync across devices</p>
              </div>
              <div className="bg-white/4 border border-white/8 rounded-[1vw] px-[1.5vw] py-[1.5vh]">
                <p className="font-display font-semibold text-white mb-[0.3vh]" style={{ fontSize: '1.4vw' }}>Crypto Screener</p>
                <p className="font-body text-white/35" style={{ fontSize: '1.15vw' }}>Filter coins by custom on-chain and price criteria</p>
              </div>
            </div>
          </div>

          {/* Phase 2 */}
          <div className="flex flex-col">
            <div className="flex items-center gap-[1vw] mb-[2vh]">
              <div className="w-[2.5vw] h-[2.5vw] rounded-full bg-[#2563eb] flex items-center justify-center flex-shrink-0">
                <span className="text-white font-display font-black" style={{ fontSize: '1.1vw' }}>2</span>
              </div>
              <div>
                <p className="font-display font-bold text-[#60a5fa]" style={{ fontSize: '1.5vw' }}>Mid-Term</p>
                <p className="font-body text-white/35" style={{ fontSize: '1.1vw' }}>Q1–Q2 2027</p>
              </div>
            </div>
            <div className="flex flex-col gap-[1.2vh]">
              <div className="bg-white/4 border border-white/8 rounded-[1vw] px-[1.5vw] py-[1.5vh]">
                <p className="font-display font-semibold text-white mb-[0.3vh]" style={{ fontSize: '1.4vw' }}>Real Trading</p>
                <p className="font-body text-white/35" style={{ fontSize: '1.15vw' }}>Exchange integration for live buy/sell execution</p>
              </div>
              <div className="bg-white/4 border border-white/8 rounded-[1vw] px-[1.5vw] py-[1.5vh]">
                <p className="font-display font-semibold text-white mb-[0.3vh]" style={{ fontSize: '1.4vw' }}>Sentiment Analysis</p>
                <p className="font-body text-white/35" style={{ fontSize: '1.15vw' }}>Real-time social and news sentiment scoring</p>
              </div>
              <div className="bg-white/4 border border-white/8 rounded-[1vw] px-[1.5vw] py-[1.5vh]">
                <p className="font-display font-semibold text-white mb-[0.3vh]" style={{ fontSize: '1.4vw' }}>Social Trading</p>
                <p className="font-body text-white/35" style={{ fontSize: '1.15vw' }}>Follow and copy expert investor portfolios</p>
              </div>
            </div>
          </div>

          {/* Phase 3 */}
          <div className="flex flex-col">
            <div className="flex items-center gap-[1vw] mb-[2vh]">
              <div className="w-[2.5vw] h-[2.5vw] rounded-full bg-[#8b5cf6] flex items-center justify-center flex-shrink-0">
                <span className="text-white font-display font-black" style={{ fontSize: '1.1vw' }}>3</span>
              </div>
              <div>
                <p className="font-display font-bold text-[#a78bfa]" style={{ fontSize: '1.5vw' }}>Long-Term</p>
                <p className="font-body text-white/35" style={{ fontSize: '1.1vw' }}>2027 and beyond</p>
              </div>
            </div>
            <div className="flex flex-col gap-[1.2vh]">
              <div className="bg-white/4 border border-white/8 rounded-[1vw] px-[1.5vw] py-[1.5vh]">
                <p className="font-display font-semibold text-white mb-[0.3vh]" style={{ fontSize: '1.4vw' }}>AI Predictions</p>
                <p className="font-body text-white/35" style={{ fontSize: '1.15vw' }}>Machine learning price forecasting models</p>
              </div>
              <div className="bg-white/4 border border-white/8 rounded-[1vw] px-[1.5vw] py-[1.5vh]">
                <p className="font-display font-semibold text-white mb-[0.3vh]" style={{ fontSize: '1.4vw' }}>Portfolio Optimizer</p>
                <p className="font-body text-white/35" style={{ fontSize: '1.15vw' }}>AI-driven allocation recommendations with backtesting</p>
              </div>
              <div className="bg-gradient-to-br from-[#8b5cf6]/12 to-transparent border border-[#8b5cf6]/25 rounded-[1vw] px-[1.5vw] py-[1.5vh]">
                <p className="font-display font-semibold text-white mb-[0.3vh]" style={{ fontSize: '1.4vw' }}>Institutional Dashboard</p>
                <p className="font-body text-white/35" style={{ fontSize: '1.15vw' }}>Enterprise-grade analytics for hedge funds and family offices</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-[0.25vh] bg-gradient-to-r from-transparent via-[#2563eb]/60 to-transparent" />
    </div>
  );
}
