export default function Slide12Portfolio() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#080c14]">
      <div className="absolute inset-0 bg-gradient-to-bl from-[#0a1a2e]/70 via-[#080c14] to-[#080c14]" />
      <div className="absolute top-[-5vh] left-[25vw] w-[45vw] h-[35vh] rounded-full bg-[#10b981]/7 blur-[9vw]" />

      <div className="absolute top-[3.5vh] left-[4.5vw] text-[#10b981] font-body tracking-[0.25em] uppercase font-medium" style={{ fontSize: '1.25vw' }}>Portfolio</div>
      <div className="absolute top-[3.5vh] right-[4.5vw] text-white/20 font-body" style={{ fontSize: '1.25vw' }}>12 / 25</div>

      <div className="absolute inset-0 flex gap-[3vw] px-[5vw] pt-[10vh] pb-[5vh]">
        {/* Left */}
        <div className="w-[38vw] flex flex-col justify-center">
          <h2 className="font-display font-black text-white leading-tight mb-[2vh]" style={{ fontSize: '4vw' }}>Portfolio Intelligence</h2>
          <p className="font-body text-white/40 mb-[3vh]" style={{ fontSize: '1.6vw' }}>Track every holding, understand your risk, and receive AI-driven allocation advice.</p>
          <div className="grid grid-cols-2 gap-[1.5vw]">
            <div className="bg-white/4 border border-white/8 rounded-[1.2vw] px-[1.5vw] py-[1.8vh]">
              <p className="font-body text-white/35 mb-[0.3vh]" style={{ fontSize: '1.1vw' }}>Total Value</p>
              <p className="font-display font-black text-white" style={{ fontSize: '2.2vw' }}>$24,891</p>
            </div>
            <div className="bg-white/4 border border-white/8 rounded-[1.2vw] px-[1.5vw] py-[1.8vh]">
              <p className="font-body text-white/35 mb-[0.3vh]" style={{ fontSize: '1.1vw' }}>Total P&amp;L</p>
              <p className="font-display font-black text-[#10b981]" style={{ fontSize: '2.2vw' }}>+$4,284</p>
            </div>
            <div className="bg-white/4 border border-white/8 rounded-[1.2vw] px-[1.5vw] py-[1.8vh]">
              <p className="font-body text-white/35 mb-[0.3vh]" style={{ fontSize: '1.1vw' }}>Risk Score</p>
              <p className="font-display font-black text-[#f59e0b]" style={{ fontSize: '2.2vw' }}>6.4 / 10</p>
            </div>
            <div className="bg-white/4 border border-white/8 rounded-[1.2vw] px-[1.5vw] py-[1.8vh]">
              <p className="font-body text-white/35 mb-[0.3vh]" style={{ fontSize: '1.1vw' }}>Return Rate</p>
              <p className="font-display font-black text-[#10b981]" style={{ fontSize: '2.2vw' }}>+20.8%</p>
            </div>
          </div>
          <div className="mt-[2.5vh] bg-gradient-to-r from-[#10b981]/12 to-transparent border border-[#10b981]/20 rounded-[1.2vw] px-[1.8vw] py-[2vh]">
            <p className="font-display font-bold text-[#10b981] mb-[0.5vh]" style={{ fontSize: '1.4vw' }}>AI Suggestion</p>
            <p className="font-body text-white/50" style={{ fontSize: '1.3vw' }}>Your BTC allocation (62%) exceeds recommended 40%. Consider diversifying into ETH or SOL to reduce concentration risk.</p>
          </div>
        </div>

        {/* Right — portfolio chart */}
        <div className="flex-1 flex flex-col gap-[1.5vh]">
          {/* Allocation donut mock */}
          <div className="bg-[#0d1526] border border-white/8 rounded-[1.5vw] p-[1.8vw] flex items-center gap-[3vw] flex-1">
            {/* Donut */}
            <div className="relative w-[16vw] h-[16vw] flex-shrink-0">
              <svg viewBox="0 0 200 200" className="w-full h-full" style={{ transform: 'rotate(-90deg)' }}>
                <circle cx="100" cy="100" r="70" fill="none" stroke="#1e293b" strokeWidth="30" />
                <circle cx="100" cy="100" r="70" fill="none" stroke="#f59e0b" strokeWidth="30"
                  strokeDasharray="263 176" strokeLinecap="round" />
                <circle cx="100" cy="100" r="70" fill="none" stroke="#2563eb" strokeWidth="30"
                  strokeDasharray="110 329" strokeDashoffset="-263" strokeLinecap="round" />
                <circle cx="100" cy="100" r="70" fill="none" stroke="#8b5cf6" strokeWidth="30"
                  strokeDasharray="66 373" strokeDashoffset="-373" strokeLinecap="round" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <p className="font-body text-white/35" style={{ fontSize: '1vw' }}>Holdings</p>
                <p className="font-display font-black text-white" style={{ fontSize: '1.8vw' }}>5</p>
              </div>
            </div>
            {/* Legend */}
            <div className="flex flex-col gap-[1.5vh]">
              <div className="flex items-center gap-[1vw]">
                <div className="w-[1vw] h-[1vw] rounded-full bg-[#f59e0b] flex-shrink-0" />
                <div>
                  <p className="text-white font-display font-semibold" style={{ fontSize: '1.4vw' }}>Bitcoin</p>
                  <p className="text-white/35 font-body" style={{ fontSize: '1.1vw' }}>62% · $15,432</p>
                </div>
              </div>
              <div className="flex items-center gap-[1vw]">
                <div className="w-[1vw] h-[1vw] rounded-full bg-[#2563eb] flex-shrink-0" />
                <div>
                  <p className="text-white font-display font-semibold" style={{ fontSize: '1.4vw' }}>Ethereum</p>
                  <p className="text-white/35 font-body" style={{ fontSize: '1.1vw' }}>25% · $6,223</p>
                </div>
              </div>
              <div className="flex items-center gap-[1vw]">
                <div className="w-[1vw] h-[1vw] rounded-full bg-[#8b5cf6] flex-shrink-0" />
                <div>
                  <p className="text-white font-display font-semibold" style={{ fontSize: '1.4vw' }}>Others</p>
                  <p className="text-white/35 font-body" style={{ fontSize: '1.1vw' }}>13% · $3,236</p>
                </div>
              </div>
            </div>
          </div>

          {/* Holdings table */}
          <div className="bg-[#0d1526] border border-white/8 rounded-[1.5vw] p-[1.8vw]">
            <p className="font-display font-bold text-white mb-[1.2vh]" style={{ fontSize: '1.4vw' }}>Holdings</p>
            <div className="flex flex-col gap-[1vh]">
              <div className="flex justify-between items-center border-b border-white/5 pb-[1vh]">
                <span className="text-white/35 font-body" style={{ fontSize: '1.1vw' }}>Asset</span>
                <span className="text-white/35 font-body" style={{ fontSize: '1.1vw' }}>Qty</span>
                <span className="text-white/35 font-body" style={{ fontSize: '1.1vw' }}>Value</span>
                <span className="text-white/35 font-body" style={{ fontSize: '1.1vw' }}>P&amp;L</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-white font-body" style={{ fontSize: '1.2vw' }}>BTC</span>
                <span className="text-white/60 font-body" style={{ fontSize: '1.2vw' }}>0.2289</span>
                <span className="text-white font-body" style={{ fontSize: '1.2vw' }}>$15,432</span>
                <span className="text-[#10b981] font-display font-semibold" style={{ fontSize: '1.2vw' }}>+22.1%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-white font-body" style={{ fontSize: '1.2vw' }}>ETH</span>
                <span className="text-white/60 font-body" style={{ fontSize: '1.2vw' }}>1.784</span>
                <span className="text-white font-body" style={{ fontSize: '1.2vw' }}>$6,223</span>
                <span className="text-[#10b981] font-display font-semibold" style={{ fontSize: '1.2vw' }}>+15.8%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-white font-body" style={{ fontSize: '1.2vw' }}>SOL</span>
                <span className="text-white/60 font-body" style={{ fontSize: '1.2vw' }}>17.6</span>
                <span className="text-white font-body" style={{ fontSize: '1.2vw' }}>$3,236</span>
                <span className="text-[#ef4444] font-display font-semibold" style={{ fontSize: '1.2vw' }}>-4.2%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-[0.25vh] bg-gradient-to-r from-transparent via-[#10b981]/50 to-transparent" />
    </div>
  );
}
