export default function Slide14AdvancedFeatures() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#080c14]">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0d1a35]/60 via-[#080c14] to-[#080c14]" />
      <div className="absolute top-[-3vh] left-[30vw] w-[45vw] h-[35vh] rounded-full bg-[#2563eb]/7 blur-[8vw]" />

      <div className="absolute top-[3.5vh] left-[4.5vw] text-[#2563eb] font-body tracking-[0.25em] uppercase font-medium" style={{ fontSize: '1.25vw' }}>Advanced</div>
      <div className="absolute top-[3.5vh] right-[4.5vw] text-white/20 font-body" style={{ fontSize: '1.25vw' }}>14 / 25</div>

      <div className="absolute inset-0 flex flex-col px-[5vw] pt-[10vh] pb-[4vh]">
        <div className="mb-[3vh]">
          <h2 className="font-display font-black text-white leading-tight" style={{ fontSize: '4vw' }}>Advanced Features</h2>
          <p className="font-body text-white/40" style={{ fontSize: '1.6vw' }}>Power-user tools that set CryptoVista apart from every other platform.</p>
        </div>

        {/* 5-column grid of 13 features */}
        <div className="grid grid-cols-5 gap-[1.2vw] flex-1">
          <div className="bg-white/4 border border-white/8 rounded-[1.2vw] px-[1.4vw] py-[1.8vh] flex flex-col">
            <div className="w-[1.8vw] h-[1.8vw] rounded-[0.4vw] bg-[#2563eb]/20 border border-[#2563eb]/25 flex items-center justify-center mb-[1vh]">
              <span className="text-[#60a5fa]" style={{ fontSize: '0.85vw' }}>CMD</span>
            </div>
            <p className="font-display font-semibold text-white mb-[0.4vh]" style={{ fontSize: '1.35vw' }}>Command Palette</p>
            <p className="font-body text-white/35" style={{ fontSize: '1.1vw' }}>Keyboard-driven global search and navigation</p>
          </div>
          <div className="bg-white/4 border border-white/8 rounded-[1.2vw] px-[1.4vw] py-[1.8vh] flex flex-col">
            <div className="w-[1.8vw] h-[1.8vw] rounded-[0.4vw] bg-[#f59e0b]/20 border border-[#f59e0b]/25 flex items-center justify-center mb-[1vh]">
              <span className="text-[#fbbf24]" style={{ fontSize: '0.85vw' }}>HM</span>
            </div>
            <p className="font-display font-semibold text-white mb-[0.4vh]" style={{ fontSize: '1.35vw' }}>Crypto Heatmap</p>
            <p className="font-body text-white/35" style={{ fontSize: '1.1vw' }}>Visual market cap grid by sector performance</p>
          </div>
          <div className="bg-white/4 border border-white/8 rounded-[1.2vw] px-[1.4vw] py-[1.8vh] flex flex-col">
            <div className="w-[1.8vw] h-[1.8vw] rounded-[0.4vw] bg-[#10b981]/20 border border-[#10b981]/25 flex items-center justify-center mb-[1vh]">
              <span className="text-[#10b981]" style={{ fontSize: '0.85vw' }}>PR</span>
            </div>
            <p className="font-display font-semibold text-white mb-[0.4vh]" style={{ fontSize: '1.35vw' }}>Portfolio Replay</p>
            <p className="font-body text-white/35" style={{ fontSize: '1.1vw' }}>Simulate historical portfolio performance over time</p>
          </div>
          <div className="bg-white/4 border border-white/8 rounded-[1.2vw] px-[1.4vw] py-[1.8vh] flex flex-col">
            <div className="w-[1.8vw] h-[1.8vw] rounded-[0.4vw] bg-[#38bdf8]/20 border border-[#38bdf8]/25 flex items-center justify-center mb-[1vh]">
              <span className="text-[#38bdf8]" style={{ fontSize: '0.85vw' }}>WL</span>
            </div>
            <p className="font-display font-semibold text-white mb-[0.4vh]" style={{ fontSize: '1.35vw' }}>Smart Watchlists</p>
            <p className="font-body text-white/35" style={{ fontSize: '1.1vw' }}>Track coins with live updates and alerts</p>
          </div>
          <div className="bg-white/4 border border-white/8 rounded-[1.2vw] px-[1.4vw] py-[1.8vh] flex flex-col">
            <div className="w-[1.8vw] h-[1.8vw] rounded-[0.4vw] bg-[#8b5cf6]/20 border border-[#8b5cf6]/25 flex items-center justify-center mb-[1vh]">
              <span className="text-[#a78bfa]" style={{ fontSize: '0.85vw' }}>SC</span>
            </div>
            <p className="font-display font-semibold text-white mb-[0.4vh]" style={{ fontSize: '1.35vw' }}>Screenshot Mode</p>
            <p className="font-body text-white/35" style={{ fontSize: '1.1vw' }}>Share clean portfolio snapshots instantly</p>
          </div>
          <div className="bg-white/4 border border-white/8 rounded-[1.2vw] px-[1.4vw] py-[1.8vh] flex flex-col">
            <div className="w-[1.8vw] h-[1.8vw] rounded-[0.4vw] bg-[#ec4899]/20 border border-[#ec4899]/25 flex items-center justify-center mb-[1vh]">
              <span className="text-[#f472b6]" style={{ fontSize: '0.85vw' }}>AI</span>
            </div>
            <p className="font-display font-semibold text-white mb-[0.4vh]" style={{ fontSize: '1.35vw' }}>Daily AI Brief</p>
            <p className="font-body text-white/35" style={{ fontSize: '1.1vw' }}>Morning market summary personalised by AI</p>
          </div>
          <div className="bg-white/4 border border-white/8 rounded-[1.2vw] px-[1.4vw] py-[1.8vh] flex flex-col">
            <div className="w-[1.8vw] h-[1.8vw] rounded-[0.4vw] bg-[#2563eb]/20 border border-[#2563eb]/25 flex items-center justify-center mb-[1vh]">
              <span className="text-[#60a5fa]" style={{ fontSize: '0.85vw' }}>EC</span>
            </div>
            <p className="font-display font-semibold text-white mb-[0.4vh]" style={{ fontSize: '1.35vw' }}>Economic Calendar</p>
            <p className="font-body text-white/35" style={{ fontSize: '1.1vw' }}>Upcoming macro events that move markets</p>
          </div>
          <div className="bg-white/4 border border-white/8 rounded-[1.2vw] px-[1.4vw] py-[1.8vh] flex flex-col">
            <div className="w-[1.8vw] h-[1.8vw] rounded-[0.4vw] bg-[#f59e0b]/20 border border-[#f59e0b]/25 flex items-center justify-center mb-[1vh]">
              <span className="text-[#fbbf24]" style={{ fontSize: '0.85vw' }}>=</span>
            </div>
            <p className="font-display font-semibold text-white mb-[0.4vh]" style={{ fontSize: '1.35vw' }}>Coin Comparison</p>
            <p className="font-body text-white/35" style={{ fontSize: '1.1vw' }}>Side-by-side metrics for up to 3 coins</p>
          </div>
          <div className="bg-white/4 border border-white/8 rounded-[1.2vw] px-[1.4vw] py-[1.8vh] flex flex-col">
            <div className="w-[1.8vw] h-[1.8vw] rounded-[0.4vw] bg-[#10b981]/20 border border-[#10b981]/25 flex items-center justify-center mb-[1vh]">
              <span className="text-[#10b981]" style={{ fontSize: '0.85vw' }}>DCA</span>
            </div>
            <p className="font-display font-semibold text-white mb-[0.4vh]" style={{ fontSize: '1.35vw' }}>DCA Calculator</p>
            <p className="font-body text-white/35" style={{ fontSize: '1.1vw' }}>Simulate dollar-cost averaging scenarios</p>
          </div>
          <div className="bg-white/4 border border-white/8 rounded-[1.2vw] px-[1.4vw] py-[1.8vh] flex flex-col">
            <div className="w-[1.8vw] h-[1.8vw] rounded-[0.4vw] bg-[#38bdf8]/20 border border-[#38bdf8]/25 flex items-center justify-center mb-[1vh]">
              <span className="text-[#38bdf8]" style={{ fontSize: '0.85vw' }}>EX</span>
            </div>
            <p className="font-display font-semibold text-white mb-[0.4vh]" style={{ fontSize: '1.35vw' }}>Export Center</p>
            <p className="font-body text-white/35" style={{ fontSize: '1.1vw' }}>Download portfolio data as CSV or PDF</p>
          </div>
          <div className="bg-white/4 border border-white/8 rounded-[1.2vw] px-[1.4vw] py-[1.8vh] flex flex-col">
            <div className="w-[1.8vw] h-[1.8vw] rounded-[0.4vw] bg-[#8b5cf6]/20 border border-[#8b5cf6]/25 flex items-center justify-center mb-[1vh]">
              <span className="text-[#a78bfa]" style={{ fontSize: '0.85vw' }}>NT</span>
            </div>
            <p className="font-display font-semibold text-white mb-[0.4vh]" style={{ fontSize: '1.35vw' }}>Personal Notes</p>
            <p className="font-body text-white/35" style={{ fontSize: '1.1vw' }}>Annotate coins with your own investment thesis</p>
          </div>
          <div className="bg-white/4 border border-white/8 rounded-[1.2vw] px-[1.4vw] py-[1.8vh] flex flex-col">
            <div className="w-[1.8vw] h-[1.8vw] rounded-[0.4vw] bg-[#ec4899]/20 border border-[#ec4899]/25 flex items-center justify-center mb-[1vh]">
              <span className="text-[#f472b6]" style={{ fontSize: '0.85vw' }}>MR</span>
            </div>
            <p className="font-display font-semibold text-white mb-[0.4vh]" style={{ fontSize: '1.35vw' }}>Market Replay</p>
            <p className="font-body text-white/35" style={{ fontSize: '1.1vw' }}>Replay historical price action day by day</p>
          </div>
          <div className="bg-gradient-to-br from-[#2563eb]/15 to-[#38bdf8]/8 border border-[#2563eb]/30 rounded-[1.2vw] px-[1.4vw] py-[1.8vh] flex items-center justify-center col-span-3">
            <div className="flex items-center gap-[1.5vw]">
              <div className="w-[1.8vw] h-[1.8vw] rounded-[0.4vw] bg-[#f59e0b]/20 border border-[#f59e0b]/25 flex items-center justify-center">
                <span className="text-[#fbbf24]" style={{ fontSize: '0.85vw' }}>&#9733;</span>
              </div>
              <p className="font-display font-bold text-[#60a5fa]" style={{ fontSize: '1.4vw' }}>Achievement System — Gamified learning milestones for crypto education</p>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-[0.25vh] bg-gradient-to-r from-transparent via-[#2563eb]/60 to-transparent" />
    </div>
  );
}
