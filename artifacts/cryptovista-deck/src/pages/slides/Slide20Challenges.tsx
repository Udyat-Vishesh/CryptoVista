export default function Slide20Challenges() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#080c14]">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0d1a35]/60 via-[#080c14] to-[#080c14]" />
      <div className="absolute top-[-5vh] right-[5vw] w-[40vw] h-[40vh] rounded-full bg-[#ef4444]/6 blur-[9vw]" />

      <div className="absolute top-[3.5vh] left-[4.5vw] text-[#ef4444] font-body tracking-[0.25em] uppercase font-medium" style={{ fontSize: '1.25vw' }}>Challenges</div>
      <div className="absolute top-[3.5vh] right-[4.5vw] text-white/20 font-body" style={{ fontSize: '1.25vw' }}>20 / 25</div>

      <div className="absolute inset-0 flex flex-col px-[5vw] pt-[10vh] pb-[5vh]">
        <div className="mb-[3.5vh]">
          <h2 className="font-display font-black text-white leading-tight" style={{ fontSize: '4vw' }}>Challenges Faced</h2>
          <p className="font-body text-white/40" style={{ fontSize: '1.6vw' }}>Every constraint was turned into a design and engineering decision.</p>
        </div>

        <div className="grid grid-cols-2 gap-[2vw] flex-1">
          <div className="flex gap-[1.5vw] bg-white/4 border border-white/8 rounded-[1.5vw] px-[2vw] py-[2.2vh]">
            <div className="flex flex-col items-center gap-[1vh] flex-shrink-0">
              <div className="w-[2vw] h-[2vw] rounded-[0.5vw] bg-[#ef4444]/20 border border-[#ef4444]/25 flex items-center justify-center">
                <span className="text-[#ef4444]" style={{ fontSize: '0.9vw' }}>!</span>
              </div>
              <div className="w-[0.15vw] flex-1 bg-white/8" />
              <div className="w-[2vw] h-[2vw] rounded-[0.5vw] bg-[#10b981]/20 border border-[#10b981]/25 flex items-center justify-center">
                <span className="text-[#10b981]" style={{ fontSize: '0.9vw' }}>&#10003;</span>
              </div>
            </div>
            <div>
              <p className="font-body text-[#ef4444] tracking-[0.15em] uppercase mb-[0.5vh]" style={{ fontSize: '1.1vw' }}>Challenge</p>
              <p className="font-display font-bold text-white mb-[1.5vh]" style={{ fontSize: '1.5vw' }}>API Rate Limits</p>
              <p className="font-body text-[#10b981] tracking-[0.15em] uppercase mb-[0.5vh]" style={{ fontSize: '1.1vw' }}>Solution</p>
              <p className="font-body text-white/55" style={{ fontSize: '1.3vw' }}>Implemented server-side response caching with TTL per endpoint, reducing redundant CoinGecko calls by 80%</p>
            </div>
          </div>
          <div className="flex gap-[1.5vw] bg-white/4 border border-white/8 rounded-[1.5vw] px-[2vw] py-[2.2vh]">
            <div className="flex flex-col items-center gap-[1vh] flex-shrink-0">
              <div className="w-[2vw] h-[2vw] rounded-[0.5vw] bg-[#ef4444]/20 border border-[#ef4444]/25 flex items-center justify-center">
                <span className="text-[#ef4444]" style={{ fontSize: '0.9vw' }}>!</span>
              </div>
              <div className="w-[0.15vw] flex-1 bg-white/8" />
              <div className="w-[2vw] h-[2vw] rounded-[0.5vw] bg-[#10b981]/20 border border-[#10b981]/25 flex items-center justify-center">
                <span className="text-[#10b981]" style={{ fontSize: '0.9vw' }}>&#10003;</span>
              </div>
            </div>
            <div>
              <p className="font-body text-[#ef4444] tracking-[0.15em] uppercase mb-[0.5vh]" style={{ fontSize: '1.1vw' }}>Challenge</p>
              <p className="font-display font-bold text-white mb-[1.5vh]" style={{ fontSize: '1.5vw' }}>Large Datasets</p>
              <p className="font-body text-[#10b981] tracking-[0.15em] uppercase mb-[0.5vh]" style={{ fontSize: '1.1vw' }}>Solution</p>
              <p className="font-body text-white/55" style={{ fontSize: '1.3vw' }}>Pagination and virtual scrolling on the markets table, loading 100 coins at a time with smooth infinite scroll</p>
            </div>
          </div>
          <div className="flex gap-[1.5vw] bg-white/4 border border-white/8 rounded-[1.5vw] px-[2vw] py-[2.2vh]">
            <div className="flex flex-col items-center gap-[1vh] flex-shrink-0">
              <div className="w-[2vw] h-[2vw] rounded-[0.5vw] bg-[#ef4444]/20 border border-[#ef4444]/25 flex items-center justify-center">
                <span className="text-[#ef4444]" style={{ fontSize: '0.9vw' }}>!</span>
              </div>
              <div className="w-[0.15vw] flex-1 bg-white/8" />
              <div className="w-[2vw] h-[2vw] rounded-[0.5vw] bg-[#10b981]/20 border border-[#10b981]/25 flex items-center justify-center">
                <span className="text-[#10b981]" style={{ fontSize: '0.9vw' }}>&#10003;</span>
              </div>
            </div>
            <div>
              <p className="font-body text-[#ef4444] tracking-[0.15em] uppercase mb-[0.5vh]" style={{ fontSize: '1.1vw' }}>Challenge</p>
              <p className="font-display font-bold text-white mb-[1.5vh]" style={{ fontSize: '1.5vw' }}>Chart Performance</p>
              <p className="font-body text-[#10b981] tracking-[0.15em] uppercase mb-[0.5vh]" style={{ fontSize: '1.1vw' }}>Solution</p>
              <p className="font-body text-white/55" style={{ fontSize: '1.3vw' }}>Recharts with memoized components and data downsampling for OHLC history beyond 90 days</p>
            </div>
          </div>
          <div className="flex gap-[1.5vw] bg-white/4 border border-white/8 rounded-[1.5vw] px-[2vw] py-[2.2vh]">
            <div className="flex flex-col items-center gap-[1vh] flex-shrink-0">
              <div className="w-[2vw] h-[2vw] rounded-[0.5vw] bg-[#ef4444]/20 border border-[#ef4444]/25 flex items-center justify-center">
                <span className="text-[#ef4444]" style={{ fontSize: '0.9vw' }}>!</span>
              </div>
              <div className="w-[0.15vw] flex-1 bg-white/8" />
              <div className="w-[2vw] h-[2vw] rounded-[0.5vw] bg-[#10b981]/20 border border-[#10b981]/25 flex items-center justify-center">
                <span className="text-[#10b981]" style={{ fontSize: '0.9vw' }}>&#10003;</span>
              </div>
            </div>
            <div>
              <p className="font-body text-[#ef4444] tracking-[0.15em] uppercase mb-[0.5vh]" style={{ fontSize: '1.1vw' }}>Challenge</p>
              <p className="font-display font-bold text-white mb-[1.5vh]" style={{ fontSize: '1.5vw' }}>Type Safety End-to-End</p>
              <p className="font-body text-[#10b981] tracking-[0.15em] uppercase mb-[0.5vh]" style={{ fontSize: '1.1vw' }}>Solution</p>
              <p className="font-body text-white/55" style={{ fontSize: '1.3vw' }}>OpenAPI spec + Orval codegen generates typed React Query hooks and Zod schemas from a single source of truth</p>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-[0.25vh] bg-gradient-to-r from-transparent via-[#2563eb]/60 to-transparent" />
    </div>
  );
}
