export default function Slide15UserJourney() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#080c14]">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0d1a35]/60 via-[#080c14] to-[#080c14]" />
      <div className="absolute top-[-5vh] left-[20vw] w-[55vw] h-[40vh] rounded-full bg-[#2563eb]/7 blur-[10vw]" />

      <div className="absolute top-[3.5vh] left-[4.5vw] text-[#2563eb] font-body tracking-[0.25em] uppercase font-medium" style={{ fontSize: '1.25vw' }}>Journey</div>
      <div className="absolute top-[3.5vh] right-[4.5vw] text-white/20 font-body" style={{ fontSize: '1.25vw' }}>15 / 25</div>

      <div className="absolute inset-0 flex flex-col px-[5vw] pt-[10vh] pb-[5vh]">
        <div className="text-center mb-[4vh]">
          <h2 className="font-display font-black text-white leading-tight mb-[1vh]" style={{ fontSize: '4vw' }}>User Journey</h2>
          <p className="font-body text-white/40" style={{ fontSize: '1.6vw' }}>From first visit to confident investment decision — in one seamless flow.</p>
        </div>

        {/* Two-row flow */}
        <div className="flex flex-col gap-[3vh] flex-1 justify-center">
          {/* Row 1 — 5 steps */}
          <div className="flex items-center gap-0">
            <div className="flex flex-col items-center bg-gradient-to-b from-[#2563eb]/15 to-transparent border border-[#2563eb]/30 rounded-[1.2vw] px-[1.5vw] py-[2vh] flex-1">
              <div className="w-[2.2vw] h-[2.2vw] rounded-full bg-[#2563eb] flex items-center justify-center mb-[1vh]">
                <span className="font-display font-black text-white" style={{ fontSize: '1vw' }}>1</span>
              </div>
              <p className="font-display font-bold text-white text-center" style={{ fontSize: '1.35vw' }}>Landing Page</p>
              <p className="font-body text-white/35 text-center" style={{ fontSize: '1.05vw' }}>Discover the platform</p>
            </div>
            <div className="flex items-center px-[0.8vw]">
              <div className="h-[0.15vh] w-[2vw] bg-[#2563eb]/50" />
              <span className="text-[#2563eb]/60" style={{ fontSize: '1.2vw' }}>&#8594;</span>
            </div>
            <div className="flex flex-col items-center bg-white/4 border border-white/8 rounded-[1.2vw] px-[1.5vw] py-[2vh] flex-1">
              <div className="w-[2.2vw] h-[2.2vw] rounded-full bg-white/15 flex items-center justify-center mb-[1vh]">
                <span className="font-display font-black text-white" style={{ fontSize: '1vw' }}>2</span>
              </div>
              <p className="font-display font-bold text-white text-center" style={{ fontSize: '1.35vw' }}>Search Coin</p>
              <p className="font-body text-white/35 text-center" style={{ fontSize: '1.05vw' }}>Find any of 17K+ coins</p>
            </div>
            <div className="flex items-center px-[0.8vw]">
              <div className="h-[0.15vh] w-[2vw] bg-white/20" />
              <span className="text-white/25" style={{ fontSize: '1.2vw' }}>&#8594;</span>
            </div>
            <div className="flex flex-col items-center bg-white/4 border border-white/8 rounded-[1.2vw] px-[1.5vw] py-[2vh] flex-1">
              <div className="w-[2.2vw] h-[2.2vw] rounded-full bg-white/15 flex items-center justify-center mb-[1vh]">
                <span className="font-display font-black text-white" style={{ fontSize: '1vw' }}>3</span>
              </div>
              <p className="font-display font-bold text-white text-center" style={{ fontSize: '1.35vw' }}>Analyze Coin</p>
              <p className="font-body text-white/35 text-center" style={{ fontSize: '1.05vw' }}>Deep-dive statistics</p>
            </div>
            <div className="flex items-center px-[0.8vw]">
              <div className="h-[0.15vh] w-[2vw] bg-white/20" />
              <span className="text-white/25" style={{ fontSize: '1.2vw' }}>&#8594;</span>
            </div>
            <div className="flex flex-col items-center bg-white/4 border border-white/8 rounded-[1.2vw] px-[1.5vw] py-[2vh] flex-1">
              <div className="w-[2.2vw] h-[2.2vw] rounded-full bg-white/15 flex items-center justify-center mb-[1vh]">
                <span className="font-display font-black text-white" style={{ fontSize: '1vw' }}>4</span>
              </div>
              <p className="font-display font-bold text-white text-center" style={{ fontSize: '1.35vw' }}>View Charts</p>
              <p className="font-body text-white/35 text-center" style={{ fontSize: '1.05vw' }}>Interactive price charts</p>
            </div>
            <div className="flex items-center px-[0.8vw]">
              <div className="h-[0.15vh] w-[2vw] bg-white/20" />
              <span className="text-white/25" style={{ fontSize: '1.2vw' }}>&#8594;</span>
            </div>
            <div className="flex flex-col items-center bg-white/4 border border-white/8 rounded-[1.2vw] px-[1.5vw] py-[2vh] flex-1">
              <div className="w-[2.2vw] h-[2.2vw] rounded-full bg-white/15 flex items-center justify-center mb-[1vh]">
                <span className="font-display font-black text-white" style={{ fontSize: '1vw' }}>5</span>
              </div>
              <p className="font-display font-bold text-white text-center" style={{ fontSize: '1.35vw' }}>AI Insights</p>
              <p className="font-body text-white/35 text-center" style={{ fontSize: '1.05vw' }}>Get AI analysis</p>
            </div>
          </div>

          {/* Connector line down-right */}
          <div className="flex justify-end pr-[0vw]">
            <div className="flex items-center gap-0">
              <div className="w-[0.15vw] h-[3vh] bg-white/20 ml-auto mr-[10.5vw]" />
            </div>
          </div>

          {/* Row 2 — reversed — 4 steps */}
          <div className="flex items-center gap-0">
            <div className="flex flex-col items-center bg-gradient-to-b from-[#10b981]/15 to-transparent border border-[#10b981]/30 rounded-[1.2vw] px-[1.5vw] py-[2vh] flex-1">
              <div className="w-[2.2vw] h-[2.2vw] rounded-full bg-[#10b981] flex items-center justify-center mb-[1vh]">
                <span className="font-display font-black text-white" style={{ fontSize: '1vw' }}>9</span>
              </div>
              <p className="font-display font-bold text-[#10b981] text-center" style={{ fontSize: '1.35vw' }}>Investment Decision</p>
              <p className="font-body text-white/35 text-center" style={{ fontSize: '1.05vw' }}>Confident, data-driven</p>
            </div>
            <div className="flex items-center px-[0.8vw]">
              <span className="text-white/25" style={{ fontSize: '1.2vw' }}>&#8592;</span>
              <div className="h-[0.15vh] w-[2vw] bg-white/20" />
            </div>
            <div className="flex flex-col items-center bg-white/4 border border-white/8 rounded-[1.2vw] px-[1.5vw] py-[2vh] flex-1">
              <div className="w-[2.2vw] h-[2.2vw] rounded-full bg-white/15 flex items-center justify-center mb-[1vh]">
                <span className="font-display font-black text-white" style={{ fontSize: '1vw' }}>8</span>
              </div>
              <p className="font-display font-bold text-white text-center" style={{ fontSize: '1.35vw' }}>AI Recommendations</p>
              <p className="font-body text-white/35 text-center" style={{ fontSize: '1.05vw' }}>Personalised guidance</p>
            </div>
            <div className="flex items-center px-[0.8vw]">
              <span className="text-white/25" style={{ fontSize: '1.2vw' }}>&#8592;</span>
              <div className="h-[0.15vh] w-[2vw] bg-white/20" />
            </div>
            <div className="flex flex-col items-center bg-white/4 border border-white/8 rounded-[1.2vw] px-[1.5vw] py-[2vh] flex-1">
              <div className="w-[2.2vw] h-[2.2vw] rounded-full bg-white/15 flex items-center justify-center mb-[1vh]">
                <span className="font-display font-black text-white" style={{ fontSize: '1vw' }}>7</span>
              </div>
              <p className="font-display font-bold text-white text-center" style={{ fontSize: '1.35vw' }}>Portfolio Analysis</p>
              <p className="font-body text-white/35 text-center" style={{ fontSize: '1.05vw' }}>Risk and allocation review</p>
            </div>
            <div className="flex items-center px-[0.8vw]">
              <span className="text-white/25" style={{ fontSize: '1.2vw' }}>&#8592;</span>
              <div className="h-[0.15vh] w-[2vw] bg-white/20" />
            </div>
            <div className="flex flex-col items-center bg-white/4 border border-white/8 rounded-[1.2vw] px-[1.5vw] py-[2vh] flex-1">
              <div className="w-[2.2vw] h-[2.2vw] rounded-full bg-white/15 flex items-center justify-center mb-[1vh]">
                <span className="font-display font-black text-white" style={{ fontSize: '1vw' }}>6</span>
              </div>
              <p className="font-display font-bold text-white text-center" style={{ fontSize: '1.35vw' }}>Add to Portfolio</p>
              <p className="font-body text-white/35 text-center" style={{ fontSize: '1.05vw' }}>Track your holding</p>
            </div>
            <div className="w-[calc(20%+2vw)]" />
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-[0.25vh] bg-gradient-to-r from-transparent via-[#2563eb]/60 to-transparent" />
    </div>
  );
}
