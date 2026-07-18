export default function Slide23Business() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#080c14]">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0d1a35]/70 via-[#080c14] to-[#080c14]" />
      <div className="absolute bottom-[-5vh] right-[-5vw] w-[45vw] h-[45vh] rounded-full bg-[#10b981]/7 blur-[9vw]" />

      <div className="absolute top-[3.5vh] left-[4.5vw] text-[#10b981] font-body tracking-[0.25em] uppercase font-medium" style={{ fontSize: '1.25vw' }}>Business</div>
      <div className="absolute top-[3.5vh] right-[4.5vw] text-white/20 font-body" style={{ fontSize: '1.25vw' }}>23 / 25</div>

      <div className="absolute inset-0 flex flex-col px-[5vw] pt-[10vh] pb-[5vh]">
        <div className="mb-[3.5vh]">
          <h2 className="font-display font-black text-white leading-tight" style={{ fontSize: '4vw' }}>Business Model</h2>
          <p className="font-body text-white/40" style={{ fontSize: '1.6vw' }}>A freemium foundation with clear paths to revenue at every stage of user growth.</p>
        </div>

        <div className="grid grid-cols-3 gap-[2vw] flex-1">
          {/* Free */}
          <div className="bg-white/4 border border-white/10 rounded-[1.5vw] px-[2vw] py-[2.5vh] flex flex-col">
            <div className="mb-[2vh]">
              <p className="font-body text-white/35 tracking-[0.2em] uppercase mb-[0.5vh]" style={{ fontSize: '1.1vw' }}>Tier 01</p>
              <p className="font-display font-black text-white" style={{ fontSize: '2.5vw' }}>Free</p>
              <p className="font-display font-black text-white/30" style={{ fontSize: '3vw' }}>$0 / mo</p>
            </div>
            <div className="flex flex-col gap-[1vh] flex-1">
              <div className="flex items-center gap-[0.8vw]">
                <span className="text-[#10b981]" style={{ fontSize: '1.1vw' }}>✓</span>
                <p className="font-body text-white/55" style={{ fontSize: '1.3vw' }}>Live market data</p>
              </div>
              <div className="flex items-center gap-[0.8vw]">
                <span className="text-[#10b981]" style={{ fontSize: '1.1vw' }}>✓</span>
                <p className="font-body text-white/55" style={{ fontSize: '1.3vw' }}>Basic portfolio (up to 5 holdings)</p>
              </div>
              <div className="flex items-center gap-[0.8vw]">
                <span className="text-[#10b981]" style={{ fontSize: '1.1vw' }}>✓</span>
                <p className="font-body text-white/55" style={{ fontSize: '1.3vw' }}>Watchlist (up to 10 coins)</p>
              </div>
              <div className="flex items-center gap-[0.8vw]">
                <span className="text-[#10b981]" style={{ fontSize: '1.1vw' }}>✓</span>
                <p className="font-body text-white/55" style={{ fontSize: '1.3vw' }}>AI assistant (5 queries / day)</p>
              </div>
              <div className="flex items-center gap-[0.8vw]">
                <span className="text-[#10b981]" style={{ fontSize: '1.1vw' }}>✓</span>
                <p className="font-body text-white/55" style={{ fontSize: '1.3vw' }}>Ad-supported experience</p>
              </div>
            </div>
          </div>

          {/* Pro */}
          <div className="bg-gradient-to-b from-[#2563eb]/20 to-[#2563eb]/5 border border-[#2563eb]/35 rounded-[1.5vw] px-[2vw] py-[2.5vh] flex flex-col relative overflow-hidden">
            <div className="absolute top-[2vh] right-[1.5vw] bg-[#2563eb] rounded-full px-[1vw] py-[0.4vh]">
              <span className="font-body text-white" style={{ fontSize: '1vw' }}>Popular</span>
            </div>
            <div className="mb-[2vh]">
              <p className="font-body text-[#60a5fa] tracking-[0.2em] uppercase mb-[0.5vh]" style={{ fontSize: '1.1vw' }}>Tier 02</p>
              <p className="font-display font-black text-white" style={{ fontSize: '2.5vw' }}>Portfolio Pro</p>
              <p className="font-display font-black text-[#60a5fa]" style={{ fontSize: '3vw' }}>$9 / mo</p>
            </div>
            <div className="flex flex-col gap-[1vh] flex-1">
              <div className="flex items-center gap-[0.8vw]">
                <span className="text-[#10b981]" style={{ fontSize: '1.1vw' }}>✓</span>
                <p className="font-body text-white/70" style={{ fontSize: '1.3vw' }}>Everything in Free</p>
              </div>
              <div className="flex items-center gap-[0.8vw]">
                <span className="text-[#10b981]" style={{ fontSize: '1.1vw' }}>✓</span>
                <p className="font-body text-white/70" style={{ fontSize: '1.3vw' }}>Unlimited portfolio holdings</p>
              </div>
              <div className="flex items-center gap-[0.8vw]">
                <span className="text-[#10b981]" style={{ fontSize: '1.1vw' }}>✓</span>
                <p className="font-body text-white/70" style={{ fontSize: '1.3vw' }}>Unlimited AI assistant queries</p>
              </div>
              <div className="flex items-center gap-[0.8vw]">
                <span className="text-[#10b981]" style={{ fontSize: '1.1vw' }}>✓</span>
                <p className="font-body text-white/70" style={{ fontSize: '1.3vw' }}>Advanced analytics and alerts</p>
              </div>
              <div className="flex items-center gap-[0.8vw]">
                <span className="text-[#10b981]" style={{ fontSize: '1.1vw' }}>✓</span>
                <p className="font-body text-white/70" style={{ fontSize: '1.3vw' }}>Ad-free, cloud sync</p>
              </div>
            </div>
          </div>

          {/* Institutional */}
          <div className="bg-gradient-to-b from-[#8b5cf6]/15 to-transparent border border-[#8b5cf6]/25 rounded-[1.5vw] px-[2vw] py-[2.5vh] flex flex-col">
            <div className="mb-[2vh]">
              <p className="font-body text-[#a78bfa] tracking-[0.2em] uppercase mb-[0.5vh]" style={{ fontSize: '1.1vw' }}>Tier 03</p>
              <p className="font-display font-black text-white" style={{ fontSize: '2.5vw' }}>Institutional</p>
              <p className="font-display font-black text-[#a78bfa]" style={{ fontSize: '3vw' }}>Custom</p>
            </div>
            <div className="flex flex-col gap-[1vh] flex-1">
              <div className="flex items-center gap-[0.8vw]">
                <span className="text-[#10b981]" style={{ fontSize: '1.1vw' }}>✓</span>
                <p className="font-body text-white/70" style={{ fontSize: '1.3vw' }}>Everything in Pro</p>
              </div>
              <div className="flex items-center gap-[0.8vw]">
                <span className="text-[#10b981]" style={{ fontSize: '1.1vw' }}>✓</span>
                <p className="font-body text-white/70" style={{ fontSize: '1.3vw' }}>Institutional dashboard</p>
              </div>
              <div className="flex items-center gap-[0.8vw]">
                <span className="text-[#10b981]" style={{ fontSize: '1.1vw' }}>✓</span>
                <p className="font-body text-white/70" style={{ fontSize: '1.3vw' }}>API access for programmatic use</p>
              </div>
              <div className="flex items-center gap-[0.8vw]">
                <span className="text-[#10b981]" style={{ fontSize: '1.1vw' }}>✓</span>
                <p className="font-body text-white/70" style={{ fontSize: '1.3vw' }}>Dedicated support and SLAs</p>
              </div>
              <div className="flex items-center gap-[0.8vw]">
                <span className="text-[#10b981]" style={{ fontSize: '1.1vw' }}>✓</span>
                <p className="font-body text-white/70" style={{ fontSize: '1.3vw' }}>Multi-user team workspaces</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-[2.5vh] flex gap-[4vw] items-center justify-center">
          <div className="text-center">
            <p className="font-display font-black text-[#60a5fa]" style={{ fontSize: '2.5vw' }}>Freemium</p>
            <p className="font-body text-white/35" style={{ fontSize: '1.2vw' }}>Core model</p>
          </div>
          <div className="w-[0.15vw] h-[5vh] bg-white/10" />
          <div className="text-center">
            <p className="font-display font-black text-[#60a5fa]" style={{ fontSize: '2.5vw' }}>Premium Analytics</p>
            <p className="font-body text-white/35" style={{ fontSize: '1.2vw' }}>Revenue driver</p>
          </div>
          <div className="w-[0.15vw] h-[5vh] bg-white/10" />
          <div className="text-center">
            <p className="font-display font-black text-[#60a5fa]" style={{ fontSize: '2.5vw' }}>API Access</p>
            <p className="font-body text-white/35" style={{ fontSize: '1.2vw' }}>Developer revenue</p>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-[0.25vh] bg-gradient-to-r from-transparent via-[#10b981]/50 to-transparent" />
    </div>
  );
}
