export default function Slide05TargetUsers() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#080c14]">
      <div className="absolute inset-0 bg-gradient-to-tr from-[#0d1a35]/70 via-[#080c14] to-[#080c14]" />
      <div className="absolute top-[0] left-[25vw] w-[50vw] h-[40vh] rounded-full bg-[#38bdf8]/6 blur-[10vw]" />

      <div className="absolute top-[3.5vh] left-[4.5vw] text-[#2563eb] font-body tracking-[0.25em] uppercase font-medium" style={{ fontSize: '1.25vw' }}>Audience</div>
      <div className="absolute top-[3.5vh] right-[4.5vw] text-white/20 font-body" style={{ fontSize: '1.25vw' }}>05 / 25</div>

      <div className="absolute inset-0 flex flex-col items-center px-[5vw] pt-[10vh] pb-[5vh]">
        <div className="text-center mb-[4vh]">
          <h2 className="font-display font-black text-white leading-tight mb-[1vh]" style={{ fontSize: '4vw' }}>Who CryptoVista Serves</h2>
          <p className="font-body text-white/40" style={{ fontSize: '1.7vw' }}>Built for every investor — from first-time buyers to professional portfolio managers.</p>
        </div>

        {/* Persona strip — 7 cards in a row */}
        <div className="grid grid-cols-7 gap-[1.2vw] w-full">
          <div className="flex flex-col items-center bg-white/4 border border-white/8 rounded-[1.5vw] px-[1vw] py-[2.5vh] text-center">
            <div className="w-[3.5vw] h-[3.5vw] rounded-full bg-gradient-to-br from-[#2563eb]/30 to-[#38bdf8]/20 border border-[#2563eb]/30 flex items-center justify-center mb-[1.5vh]">
              <span className="font-display font-black text-[#60a5fa]" style={{ fontSize: '1.5vw' }}>RI</span>
            </div>
            <p className="font-display font-bold text-white mb-[0.5vh]" style={{ fontSize: '1.35vw' }}>Retail Investors</p>
            <p className="font-body text-white/35" style={{ fontSize: '1.1vw' }}>Self-directed traders managing personal portfolios</p>
          </div>
          <div className="flex flex-col items-center bg-white/4 border border-white/8 rounded-[1.5vw] px-[1vw] py-[2.5vh] text-center">
            <div className="w-[3.5vw] h-[3.5vw] rounded-full bg-gradient-to-br from-[#8b5cf6]/30 to-[#ec4899]/20 border border-[#8b5cf6]/30 flex items-center justify-center mb-[1.5vh]">
              <span className="font-display font-black text-[#a78bfa]" style={{ fontSize: '1.5vw' }}>ST</span>
            </div>
            <p className="font-display font-bold text-white mb-[0.5vh]" style={{ fontSize: '1.35vw' }}>Students</p>
            <p className="font-body text-white/35" style={{ fontSize: '1.1vw' }}>Learning blockchain, DeFi, and investment fundamentals</p>
          </div>
          <div className="flex flex-col items-center bg-white/4 border border-white/8 rounded-[1.5vw] px-[1vw] py-[2.5vh] text-center">
            <div className="w-[3.5vw] h-[3.5vw] rounded-full bg-gradient-to-br from-[#10b981]/30 to-[#38bdf8]/20 border border-[#10b981]/30 flex items-center justify-center mb-[1.5vh]">
              <span className="font-display font-black text-[#34d399]" style={{ fontSize: '1.5vw' }}>BG</span>
            </div>
            <p className="font-display font-bold text-white mb-[0.5vh]" style={{ fontSize: '1.35vw' }}>Beginners</p>
            <p className="font-body text-white/35" style={{ fontSize: '1.1vw' }}>New to crypto needing guided, educational tools</p>
          </div>
          <div className="flex flex-col items-center bg-gradient-to-b from-[#2563eb]/15 to-[#2563eb]/5 border border-[#2563eb]/30 rounded-[1.5vw] px-[1vw] py-[2.5vh] text-center">
            <div className="w-[3.5vw] h-[3.5vw] rounded-full bg-gradient-to-br from-[#2563eb]/40 to-[#60a5fa]/20 border border-[#2563eb]/50 flex items-center justify-center mb-[1.5vh]">
              <span className="font-display font-black text-[#2563eb]" style={{ fontSize: '1.5vw' }}>PT</span>
            </div>
            <p className="font-display font-bold text-[#60a5fa] mb-[0.5vh]" style={{ fontSize: '1.35vw' }}>Pro Traders</p>
            <p className="font-body text-white/35" style={{ fontSize: '1.1vw' }}>Technical analysts needing advanced chart tools</p>
          </div>
          <div className="flex flex-col items-center bg-white/4 border border-white/8 rounded-[1.5vw] px-[1vw] py-[2.5vh] text-center">
            <div className="w-[3.5vw] h-[3.5vw] rounded-full bg-gradient-to-br from-[#f59e0b]/30 to-[#ef4444]/20 border border-[#f59e0b]/30 flex items-center justify-center mb-[1.5vh]">
              <span className="font-display font-black text-[#fbbf24]" style={{ fontSize: '1.5vw' }}>RS</span>
            </div>
            <p className="font-display font-bold text-white mb-[0.5vh]" style={{ fontSize: '1.35vw' }}>Researchers</p>
            <p className="font-body text-white/35" style={{ fontSize: '1.1vw' }}>Analysts studying market behavior and on-chain data</p>
          </div>
          <div className="flex flex-col items-center bg-white/4 border border-white/8 rounded-[1.5vw] px-[1vw] py-[2.5vh] text-center">
            <div className="w-[3.5vw] h-[3.5vw] rounded-full bg-gradient-to-br from-[#ec4899]/30 to-[#8b5cf6]/20 border border-[#ec4899]/30 flex items-center justify-center mb-[1.5vh]">
              <span className="font-display font-black text-[#f472b6]" style={{ fontSize: '1.5vw' }}>CE</span>
            </div>
            <p className="font-display font-bold text-white mb-[0.5vh]" style={{ fontSize: '1.35vw' }}>Enthusiasts</p>
            <p className="font-body text-white/35" style={{ fontSize: '1.1vw' }}>Passionate followers of crypto trends and projects</p>
          </div>
          <div className="flex flex-col items-center bg-white/4 border border-white/8 rounded-[1.5vw] px-[1vw] py-[2.5vh] text-center">
            <div className="w-[3.5vw] h-[3.5vw] rounded-full bg-gradient-to-br from-[#38bdf8]/30 to-[#10b981]/20 border border-[#38bdf8]/30 flex items-center justify-center mb-[1.5vh]">
              <span className="font-display font-black text-[#38bdf8]" style={{ fontSize: '1.5vw' }}>PM</span>
            </div>
            <p className="font-display font-bold text-white mb-[0.5vh]" style={{ fontSize: '1.35vw' }}>Portfolio Mgrs</p>
            <p className="font-body text-white/35" style={{ fontSize: '1.1vw' }}>Managing diversified crypto holdings professionally</p>
          </div>
        </div>

        {/* Bottom stat bar */}
        <div className="mt-[4vh] w-full flex items-center justify-center gap-[6vw]">
          <div className="text-center">
            <p className="font-display font-black text-[#60a5fa]" style={{ fontSize: '3vw' }}>420M+</p>
            <p className="font-body text-white/35" style={{ fontSize: '1.3vw' }}>Global crypto users</p>
          </div>
          <div className="w-[0.15vw] h-[6vh] bg-white/10" />
          <div className="text-center">
            <p className="font-display font-black text-[#60a5fa]" style={{ fontSize: '3vw' }}>$2.3T</p>
            <p className="font-body text-white/35" style={{ fontSize: '1.3vw' }}>Total market cap</p>
          </div>
          <div className="w-[0.15vw] h-[6vh] bg-white/10" />
          <div className="text-center">
            <p className="font-display font-black text-[#60a5fa]" style={{ fontSize: '3vw' }}>17K+</p>
            <p className="font-body text-white/35" style={{ fontSize: '1.3vw' }}>Active cryptocurrencies</p>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-[0.25vh] bg-gradient-to-r from-transparent via-[#2563eb]/60 to-transparent" />
    </div>
  );
}
