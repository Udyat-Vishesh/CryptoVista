export default function Slide17SWOT() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#080c14]">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0d1a35]/60 via-[#080c14] to-[#080c14]" />

      <div className="absolute top-[3.5vh] left-[4.5vw] text-[#2563eb] font-body tracking-[0.25em] uppercase font-medium" style={{ fontSize: '1.25vw' }}>SWOT</div>
      <div className="absolute top-[3.5vh] right-[4.5vw] text-white/20 font-body" style={{ fontSize: '1.25vw' }}>17 / 25</div>

      <div className="absolute inset-0 flex flex-col px-[5vw] pt-[10vh] pb-[5vh]">
        <div className="text-center mb-[3vh]">
          <h2 className="font-display font-black text-white leading-tight mb-[0.5vh]" style={{ fontSize: '4vw' }}>SWOT Analysis</h2>
          <p className="font-body text-white/40" style={{ fontSize: '1.6vw' }}>An honest strategic assessment of CryptoVista's position.</p>
        </div>

        {/* 2x2 grid */}
        <div className="grid grid-cols-2 grid-rows-2 gap-[1.5vw] flex-1">
          {/* Strengths */}
          <div className="bg-gradient-to-br from-[#2563eb]/15 to-[#2563eb]/5 border border-[#2563eb]/30 rounded-[1.5vw] px-[2.5vw] py-[2.5vh]">
            <div className="flex items-center gap-[1vw] mb-[1.8vh]">
              <div className="w-[2vw] h-[2vw] rounded-[0.5vw] bg-[#2563eb] flex items-center justify-center flex-shrink-0">
                <span className="text-white font-display font-black" style={{ fontSize: '0.9vw' }}>S</span>
              </div>
              <p className="font-display font-bold text-[#60a5fa]" style={{ fontSize: '1.8vw' }}>Strengths</p>
            </div>
            <div className="flex flex-col gap-[1vh]">
              <div className="flex items-start gap-[0.8vw]">
                <span className="text-[#2563eb] mt-[0.2vh] flex-shrink-0" style={{ fontSize: '1vw' }}>+</span>
                <p className="font-body text-white/65" style={{ fontSize: '1.3vw' }}>Unified platform combining all investor tools</p>
              </div>
              <div className="flex items-start gap-[0.8vw]">
                <span className="text-[#2563eb] mt-[0.2vh] flex-shrink-0" style={{ fontSize: '1vw' }}>+</span>
                <p className="font-body text-white/65" style={{ fontSize: '1.3vw' }}>AI-powered analysis no competitor offers</p>
              </div>
              <div className="flex items-start gap-[0.8vw]">
                <span className="text-[#2563eb] mt-[0.2vh] flex-shrink-0" style={{ fontSize: '1vw' }}>+</span>
                <p className="font-body text-white/65" style={{ fontSize: '1.3vw' }}>Modern, responsive dark-first UI design</p>
              </div>
              <div className="flex items-start gap-[0.8vw]">
                <span className="text-[#2563eb] mt-[0.2vh] flex-shrink-0" style={{ fontSize: '1vw' }}>+</span>
                <p className="font-body text-white/65" style={{ fontSize: '1.3vw' }}>Free-tier CoinGecko integration — no API costs</p>
              </div>
            </div>
          </div>

          {/* Weaknesses */}
          <div className="bg-gradient-to-br from-[#f59e0b]/12 to-[#f59e0b]/4 border border-[#f59e0b]/25 rounded-[1.5vw] px-[2.5vw] py-[2.5vh]">
            <div className="flex items-center gap-[1vw] mb-[1.8vh]">
              <div className="w-[2vw] h-[2vw] rounded-[0.5vw] bg-[#f59e0b] flex items-center justify-center flex-shrink-0">
                <span className="text-white font-display font-black" style={{ fontSize: '0.9vw' }}>W</span>
              </div>
              <p className="font-display font-bold text-[#fbbf24]" style={{ fontSize: '1.8vw' }}>Weaknesses</p>
            </div>
            <div className="flex flex-col gap-[1vh]">
              <div className="flex items-start gap-[0.8vw]">
                <span className="text-[#f59e0b] mt-[0.2vh] flex-shrink-0" style={{ fontSize: '1vw' }}>-</span>
                <p className="font-body text-white/65" style={{ fontSize: '1.3vw' }}>CoinGecko API rate limits on free tier</p>
              </div>
              <div className="flex items-start gap-[0.8vw]">
                <span className="text-[#f59e0b] mt-[0.2vh] flex-shrink-0" style={{ fontSize: '1vw' }}>-</span>
                <p className="font-body text-white/65" style={{ fontSize: '1.3vw' }}>No real trading execution (read-only)</p>
              </div>
              <div className="flex items-start gap-[0.8vw]">
                <span className="text-[#f59e0b] mt-[0.2vh] flex-shrink-0" style={{ fontSize: '1vw' }}>-</span>
                <p className="font-body text-white/65" style={{ fontSize: '1.3vw' }}>No cloud sync or user account system yet</p>
              </div>
              <div className="flex items-start gap-[0.8vw]">
                <span className="text-[#f59e0b] mt-[0.2vh] flex-shrink-0" style={{ fontSize: '1vw' }}>-</span>
                <p className="font-body text-white/65" style={{ fontSize: '1.3vw' }}>AI insights are deterministic, not real OpenAI</p>
              </div>
            </div>
          </div>

          {/* Opportunities */}
          <div className="bg-gradient-to-br from-[#10b981]/12 to-[#10b981]/4 border border-[#10b981]/25 rounded-[1.5vw] px-[2.5vw] py-[2.5vh]">
            <div className="flex items-center gap-[1vw] mb-[1.8vh]">
              <div className="w-[2vw] h-[2vw] rounded-[0.5vw] bg-[#10b981] flex items-center justify-center flex-shrink-0">
                <span className="text-white font-display font-black" style={{ fontSize: '0.9vw' }}>O</span>
              </div>
              <p className="font-display font-bold text-[#34d399]" style={{ fontSize: '1.8vw' }}>Opportunities</p>
            </div>
            <div className="flex flex-col gap-[1vh]">
              <div className="flex items-start gap-[0.8vw]">
                <span className="text-[#10b981] mt-[0.2vh] flex-shrink-0" style={{ fontSize: '1vw' }}>&#8599;</span>
                <p className="font-body text-white/65" style={{ fontSize: '1.3vw' }}>420M+ global crypto users — massive addressable market</p>
              </div>
              <div className="flex items-start gap-[0.8vw]">
                <span className="text-[#10b981] mt-[0.2vh] flex-shrink-0" style={{ fontSize: '1vw' }}>&#8599;</span>
                <p className="font-body text-white/65" style={{ fontSize: '1.3vw' }}>Mobile app expansion via Expo / React Native</p>
              </div>
              <div className="flex items-start gap-[0.8vw]">
                <span className="text-[#10b981] mt-[0.2vh] flex-shrink-0" style={{ fontSize: '1vw' }}>&#8599;</span>
                <p className="font-body text-white/65" style={{ fontSize: '1.3vw' }}>Broker and exchange API integrations</p>
              </div>
              <div className="flex items-start gap-[0.8vw]">
                <span className="text-[#10b981] mt-[0.2vh] flex-shrink-0" style={{ fontSize: '1vw' }}>&#8599;</span>
                <p className="font-body text-white/65" style={{ fontSize: '1.3vw' }}>Social trading and community features</p>
              </div>
            </div>
          </div>

          {/* Threats */}
          <div className="bg-gradient-to-br from-[#ef4444]/12 to-[#ef4444]/4 border border-[#ef4444]/25 rounded-[1.5vw] px-[2.5vw] py-[2.5vh]">
            <div className="flex items-center gap-[1vw] mb-[1.8vh]">
              <div className="w-[2vw] h-[2vw] rounded-[0.5vw] bg-[#ef4444] flex items-center justify-center flex-shrink-0">
                <span className="text-white font-display font-black" style={{ fontSize: '0.9vw' }}>T</span>
              </div>
              <p className="font-display font-bold text-[#f87171]" style={{ fontSize: '1.8vw' }}>Threats</p>
            </div>
            <div className="flex flex-col gap-[1vh]">
              <div className="flex items-start gap-[0.8vw]">
                <span className="text-[#ef4444] mt-[0.2vh] flex-shrink-0" style={{ fontSize: '1vw' }}>!</span>
                <p className="font-body text-white/65" style={{ fontSize: '1.3vw' }}>Well-funded competitors with larger engineering teams</p>
              </div>
              <div className="flex items-start gap-[0.8vw]">
                <span className="text-[#ef4444] mt-[0.2vh] flex-shrink-0" style={{ fontSize: '1vw' }}>!</span>
                <p className="font-body text-white/65" style={{ fontSize: '1.3vw' }}>Crypto market volatility reduces user engagement</p>
              </div>
              <div className="flex items-start gap-[0.8vw]">
                <span className="text-[#ef4444] mt-[0.2vh] flex-shrink-0" style={{ fontSize: '1vw' }}>!</span>
                <p className="font-body text-white/65" style={{ fontSize: '1.3vw' }}>Evolving global regulatory frameworks</p>
              </div>
              <div className="flex items-start gap-[0.8vw]">
                <span className="text-[#ef4444] mt-[0.2vh] flex-shrink-0" style={{ fontSize: '1vw' }}>!</span>
                <p className="font-body text-white/65" style={{ fontSize: '1.3vw' }}>API dependency risk if CoinGecko changes terms</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-[0.25vh] bg-gradient-to-r from-transparent via-[#2563eb]/60 to-transparent" />
    </div>
  );
}
