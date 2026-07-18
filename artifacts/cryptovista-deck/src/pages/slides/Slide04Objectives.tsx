export default function Slide04Objectives() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#080c14]">
      <div className="absolute inset-0 bg-gradient-to-bl from-[#0d1a35]/60 via-[#080c14] to-[#080c14]" />
      <div className="absolute bottom-[-10vh] right-[-5vw] w-[45vw] h-[50vh] rounded-full bg-[#2563eb]/8 blur-[9vw]" />

      <div className="absolute top-[3.5vh] left-[4.5vw] text-[#2563eb] font-body tracking-[0.25em] uppercase font-medium" style={{ fontSize: '1.25vw' }}>Objectives</div>
      <div className="absolute top-[3.5vh] right-[4.5vw] text-white/20 font-body" style={{ fontSize: '1.25vw' }}>04 / 25</div>

      <div className="absolute inset-0 flex flex-col px-[6vw] pt-[10vh] pb-[5vh]">
        <div className="mb-[4vh]">
          <h2 className="font-display font-black text-white leading-tight mb-[1vh]" style={{ fontSize: '4vw' }}>
            What We Set Out to Build
          </h2>
          <p className="font-body text-white/40" style={{ fontSize: '1.7vw' }}>Six guiding objectives that shaped every design and engineering decision.</p>
        </div>

        {/* 2x3 objective cards */}
        <div className="grid grid-cols-2 gap-[2vw] flex-1">
          <div className="flex items-start gap-[1.5vw] bg-white/4 border border-white/8 rounded-[1.5vw] px-[2.2vw] py-[2.5vh]">
            <span className="font-display font-black text-[#2563eb]/40 leading-none flex-shrink-0" style={{ fontSize: '4vw' }}>01</span>
            <div className="pt-[0.5vh]">
              <p className="font-display font-bold text-white mb-[0.5vh]" style={{ fontSize: '1.7vw' }}>Unified Crypto Dashboard</p>
              <p className="font-body text-white/40" style={{ fontSize: '1.35vw' }}>Create a single hub combining market data, portfolio, news, and AI in one place</p>
            </div>
          </div>
          <div className="flex items-start gap-[1.5vw] bg-white/4 border border-white/8 rounded-[1.5vw] px-[2.2vw] py-[2.5vh]">
            <span className="font-display font-black text-[#2563eb]/40 leading-none flex-shrink-0" style={{ fontSize: '4vw' }}>02</span>
            <div className="pt-[0.5vh]">
              <p className="font-display font-bold text-white mb-[0.5vh]" style={{ fontSize: '1.7vw' }}>Improve Decision-Making</p>
              <p className="font-body text-white/40" style={{ fontSize: '1.35vw' }}>Empower investors with clear data, real-time signals, and actionable insights</p>
            </div>
          </div>
          <div className="flex items-start gap-[1.5vw] bg-white/4 border border-white/8 rounded-[1.5vw] px-[2.2vw] py-[2.5vh]">
            <span className="font-display font-black text-[#2563eb]/40 leading-none flex-shrink-0" style={{ fontSize: '4vw' }}>03</span>
            <div className="pt-[0.5vh]">
              <p className="font-display font-bold text-white mb-[0.5vh]" style={{ fontSize: '1.7vw' }}>AI-Powered Guidance</p>
              <p className="font-body text-white/40" style={{ fontSize: '1.35vw' }}>Provide an intelligent assistant for portfolio review, risk analysis, and market questions</p>
            </div>
          </div>
          <div className="flex items-start gap-[1.5vw] bg-white/4 border border-white/8 rounded-[1.5vw] px-[2.2vw] py-[2.5vh]">
            <span className="font-display font-black text-[#2563eb]/40 leading-none flex-shrink-0" style={{ fontSize: '4vw' }}>04</span>
            <div className="pt-[0.5vh]">
              <p className="font-display font-bold text-white mb-[0.5vh]" style={{ fontSize: '1.7vw' }}>Visualize Market Trends</p>
              <p className="font-body text-white/40" style={{ fontSize: '1.35vw' }}>Render professional-grade charts, heatmaps, and trend indicators interactively</p>
            </div>
          </div>
          <div className="flex items-start gap-[1.5vw] bg-white/4 border border-white/8 rounded-[1.5vw] px-[2.2vw] py-[2.5vh]">
            <span className="font-display font-black text-[#2563eb]/40 leading-none flex-shrink-0" style={{ fontSize: '4vw' }}>05</span>
            <div className="pt-[0.5vh]">
              <p className="font-display font-bold text-white mb-[0.5vh]" style={{ fontSize: '1.7vw' }}>Intelligent Portfolio Analysis</p>
              <p className="font-body text-white/40" style={{ fontSize: '1.35vw' }}>Analyze holdings with risk scoring, diversification metrics, and AI suggestions</p>
            </div>
          </div>
          <div className="flex items-start gap-[1.5vw] bg-gradient-to-br from-[#2563eb]/12 to-[#38bdf8]/8 border border-[#2563eb]/25 rounded-[1.5vw] px-[2.2vw] py-[2.5vh]">
            <span className="font-display font-black text-[#2563eb]/60 leading-none flex-shrink-0" style={{ fontSize: '4vw' }}>06</span>
            <div className="pt-[0.5vh]">
              <p className="font-display font-bold text-white mb-[0.5vh]" style={{ fontSize: '1.7vw' }}>Professional-Grade Intelligence</p>
              <p className="font-body text-white/40" style={{ fontSize: '1.35vw' }}>Deliver institutional-quality market intelligence to every type of investor</p>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-[0.25vh] bg-gradient-to-r from-transparent via-[#2563eb]/60 to-transparent" />
    </div>
  );
}
