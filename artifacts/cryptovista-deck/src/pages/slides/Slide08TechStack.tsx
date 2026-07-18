export default function Slide08TechStack() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#080c14]">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0d1a35]/60 via-[#080c14] to-[#080c14]" />
      <div className="absolute bottom-[-5vh] right-[-5vw] w-[45vw] h-[50vh] rounded-full bg-[#8b5cf6]/6 blur-[9vw]" />

      <div className="absolute top-[3.5vh] left-[4.5vw] text-[#2563eb] font-body tracking-[0.25em] uppercase font-medium" style={{ fontSize: '1.25vw' }}>Technology</div>
      <div className="absolute top-[3.5vh] right-[4.5vw] text-white/20 font-body" style={{ fontSize: '1.25vw' }}>08 / 25</div>

      <div className="absolute inset-0 flex flex-col px-[5vw] pt-[10vh] pb-[5vh]">
        <div className="mb-[3.5vh]">
          <h2 className="font-display font-black text-white leading-tight" style={{ fontSize: '4vw' }}>Technology Stack</h2>
          <p className="font-body text-white/40" style={{ fontSize: '1.6vw' }}>Modern, type-safe tools chosen for performance and developer experience.</p>
        </div>

        <div className="grid grid-cols-5 gap-[1.8vw] flex-1">
          {/* Frontend */}
          <div className="col-span-2 bg-gradient-to-b from-[#2563eb]/12 to-[#2563eb]/4 border border-[#2563eb]/25 rounded-[1.5vw] px-[2vw] py-[2.5vh]">
            <p className="font-body text-[#60a5fa] tracking-[0.2em] uppercase font-medium mb-[2vh]" style={{ fontSize: '1.2vw' }}>Frontend</p>
            <div className="flex flex-col gap-[1.5vh]">
              <div className="flex items-center gap-[1vw]">
                <div className="w-[2.2vw] h-[2.2vw] rounded-[0.5vw] bg-[#2563eb]/20 border border-[#2563eb]/30 flex items-center justify-center flex-shrink-0">
                  <span className="text-[#60a5fa] font-display font-black" style={{ fontSize: '0.8vw' }}>R</span>
                </div>
                <div>
                  <p className="font-display font-semibold text-white" style={{ fontSize: '1.4vw' }}>React 18</p>
                  <p className="font-body text-white/35" style={{ fontSize: '1.1vw' }}>Component UI framework</p>
                </div>
              </div>
              <div className="flex items-center gap-[1vw]">
                <div className="w-[2.2vw] h-[2.2vw] rounded-[0.5vw] bg-[#2563eb]/20 border border-[#2563eb]/30 flex items-center justify-center flex-shrink-0">
                  <span className="text-[#60a5fa] font-display font-black" style={{ fontSize: '0.8vw' }}>TS</span>
                </div>
                <div>
                  <p className="font-display font-semibold text-white" style={{ fontSize: '1.4vw' }}>TypeScript</p>
                  <p className="font-body text-white/35" style={{ fontSize: '1.1vw' }}>End-to-end type safety</p>
                </div>
              </div>
              <div className="flex items-center gap-[1vw]">
                <div className="w-[2.2vw] h-[2.2vw] rounded-[0.5vw] bg-[#2563eb]/20 border border-[#2563eb]/30 flex items-center justify-center flex-shrink-0">
                  <span className="text-[#60a5fa] font-display font-black" style={{ fontSize: '0.8vw' }}>TW</span>
                </div>
                <div>
                  <p className="font-display font-semibold text-white" style={{ fontSize: '1.4vw' }}>TailwindCSS</p>
                  <p className="font-body text-white/35" style={{ fontSize: '1.1vw' }}>Utility-first styling</p>
                </div>
              </div>
              <div className="flex items-center gap-[1vw]">
                <div className="w-[2.2vw] h-[2.2vw] rounded-[0.5vw] bg-[#2563eb]/20 border border-[#2563eb]/30 flex items-center justify-center flex-shrink-0">
                  <span className="text-[#60a5fa] font-display font-black" style={{ fontSize: '0.8vw' }}>FM</span>
                </div>
                <div>
                  <p className="font-display font-semibold text-white" style={{ fontSize: '1.4vw' }}>Framer Motion</p>
                  <p className="font-body text-white/35" style={{ fontSize: '1.1vw' }}>Fluid animations</p>
                </div>
              </div>
            </div>
          </div>

          {/* Backend */}
          <div className="bg-white/4 border border-white/10 rounded-[1.5vw] px-[2vw] py-[2.5vh]">
            <p className="font-body text-white/50 tracking-[0.2em] uppercase font-medium mb-[2vh]" style={{ fontSize: '1.2vw' }}>Backend</p>
            <div className="flex flex-col gap-[1.5vh]">
              <div>
                <p className="font-display font-semibold text-white" style={{ fontSize: '1.4vw' }}>Node.js</p>
                <p className="font-body text-white/30" style={{ fontSize: '1.1vw' }}>Runtime</p>
              </div>
              <div>
                <p className="font-display font-semibold text-white" style={{ fontSize: '1.4vw' }}>Express.js</p>
                <p className="font-body text-white/30" style={{ fontSize: '1.1vw' }}>REST API framework</p>
              </div>
              <div>
                <p className="font-display font-semibold text-white" style={{ fontSize: '1.4vw' }}>Zod</p>
                <p className="font-body text-white/30" style={{ fontSize: '1.1vw' }}>Schema validation</p>
              </div>
            </div>
          </div>

          {/* Database + Charts */}
          <div className="flex flex-col gap-[1.8vw]">
            <div className="bg-gradient-to-b from-[#10b981]/12 to-transparent border border-[#10b981]/20 rounded-[1.5vw] px-[1.8vw] py-[2vh] flex-1">
              <p className="font-body text-[#10b981] tracking-[0.2em] uppercase font-medium mb-[1.5vh]" style={{ fontSize: '1.1vw' }}>Database</p>
              <p className="font-display font-semibold text-white mb-[0.3vh]" style={{ fontSize: '1.4vw' }}>PostgreSQL</p>
              <p className="font-body text-white/30 mb-[1vh]" style={{ fontSize: '1.1vw' }}>Relational storage</p>
              <p className="font-display font-semibold text-white mb-[0.3vh]" style={{ fontSize: '1.4vw' }}>Drizzle ORM</p>
              <p className="font-body text-white/30" style={{ fontSize: '1.1vw' }}>Type-safe queries</p>
            </div>
            <div className="bg-gradient-to-b from-[#f59e0b]/12 to-transparent border border-[#f59e0b]/20 rounded-[1.5vw] px-[1.8vw] py-[2vh] flex-1">
              <p className="font-body text-[#fbbf24] tracking-[0.2em] uppercase font-medium mb-[1.5vh]" style={{ fontSize: '1.1vw' }}>Charts</p>
              <p className="font-display font-semibold text-white mb-[0.3vh]" style={{ fontSize: '1.4vw' }}>Recharts</p>
              <p className="font-body text-white/30" style={{ fontSize: '1.1vw' }}>React chart library</p>
            </div>
          </div>

          {/* API + AI */}
          <div className="flex flex-col gap-[1.8vw]">
            <div className="bg-gradient-to-b from-[#38bdf8]/12 to-transparent border border-[#38bdf8]/20 rounded-[1.5vw] px-[1.8vw] py-[2vh] flex-1">
              <p className="font-body text-[#38bdf8] tracking-[0.2em] uppercase font-medium mb-[1.5vh]" style={{ fontSize: '1.1vw' }}>Data API</p>
              <p className="font-display font-semibold text-white mb-[0.3vh]" style={{ fontSize: '1.4vw' }}>CoinGecko</p>
              <p className="font-body text-white/30" style={{ fontSize: '1.1vw' }}>Market data</p>
            </div>
            <div className="bg-gradient-to-b from-[#8b5cf6]/12 to-transparent border border-[#8b5cf6]/20 rounded-[1.5vw] px-[1.8vw] py-[2vh] flex-1">
              <p className="font-body text-[#a78bfa] tracking-[0.2em] uppercase font-medium mb-[1.5vh]" style={{ fontSize: '1.1vw' }}>AI</p>
              <p className="font-display font-semibold text-white mb-[0.3vh]" style={{ fontSize: '1.4vw' }}>OpenAI</p>
              <p className="font-body text-white/30 mb-[0.8vh]" style={{ fontSize: '1.1vw' }}>Insights engine</p>
              <p className="font-display font-semibold text-white mb-[0.3vh]" style={{ fontSize: '1.4vw' }}>Lucide</p>
              <p className="font-body text-white/30" style={{ fontSize: '1.1vw' }}>Icon system</p>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-[0.25vh] bg-gradient-to-r from-transparent via-[#2563eb]/60 to-transparent" />
    </div>
  );
}
