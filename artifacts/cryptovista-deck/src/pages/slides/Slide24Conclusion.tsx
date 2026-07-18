export default function Slide24Conclusion() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#080c14]">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0d1a35]/70 via-[#080c14] to-[#080c14]" />
      <div className="absolute top-[-5vh] left-[10vw] w-[75vw] h-[50vh] rounded-full bg-[#2563eb]/10 blur-[12vw]" />

      <div className="absolute top-[3.5vh] left-[4.5vw] text-[#2563eb] font-body tracking-[0.25em] uppercase font-medium" style={{ fontSize: '1.25vw' }}>Conclusion</div>
      <div className="absolute top-[3.5vh] right-[4.5vw] text-white/20 font-body" style={{ fontSize: '1.25vw' }}>24 / 25</div>

      <div className="absolute inset-0 flex flex-col items-center justify-center px-[8vw] text-center">
        {/* Quote mark */}
        <div className="font-display font-black text-[#2563eb]/20 leading-none mb-[1vh]" style={{ fontSize: '12vw' }}>"</div>

        <div className="mt-[-5vh]">
          <p className="font-display font-black text-white leading-tight mb-[3vh]" style={{ fontSize: '2.8vw', textWrap: 'balance' }}>
            CryptoVista successfully creates an intelligent cryptocurrency investment platform by combining real-time market data, portfolio analytics, AI assistance, and modern visualization into one seamless experience.
          </p>

          <div className="w-[6vw] h-[0.2vh] bg-gradient-to-r from-transparent via-[#2563eb] to-transparent mx-auto mb-[3vh]" />

          <p className="font-body text-white/40 mb-[5vh]" style={{ fontSize: '1.7vw', textWrap: 'balance' }}>
            From a university capstone to a production-ready fintech platform — built with modern engineering, designed with professional intent, and powered by real-time data.
          </p>

          {/* Key takeaway */}
          <div className="inline-block bg-gradient-to-br from-[#2563eb]/20 to-[#38bdf8]/10 border border-[#2563eb]/35 rounded-[1.5vw] px-[4vw] py-[2.5vh]">
            <p className="font-body text-[#60a5fa] tracking-[0.2em] uppercase mb-[0.5vh]" style={{ fontSize: '1.2vw' }}>Key Takeaway</p>
            <p className="font-display font-black text-white" style={{ fontSize: '3vw' }}>
              "Smarter Data. Better Decisions."
            </p>
          </div>
        </div>
      </div>

      {/* Floating stat chips */}
      <div className="absolute bottom-[6vh] left-[5vw] flex gap-[2vw]">
        <div className="bg-white/5 border border-white/8 rounded-full px-[1.5vw] py-[0.8vh] flex items-center gap-[0.8vw]">
          <div className="w-[0.6vw] h-[0.6vw] rounded-full bg-[#10b981]" />
          <span className="font-body text-white/50" style={{ fontSize: '1.2vw' }}>10 pages</span>
        </div>
        <div className="bg-white/5 border border-white/8 rounded-full px-[1.5vw] py-[0.8vh] flex items-center gap-[0.8vw]">
          <div className="w-[0.6vw] h-[0.6vw] rounded-full bg-[#2563eb]" />
          <span className="font-body text-white/50" style={{ fontSize: '1.2vw' }}>30+ features</span>
        </div>
        <div className="bg-white/5 border border-white/8 rounded-full px-[1.5vw] py-[0.8vh] flex items-center gap-[0.8vw]">
          <div className="w-[0.6vw] h-[0.6vw] rounded-full bg-[#8b5cf6]" />
          <span className="font-body text-white/50" style={{ fontSize: '1.2vw' }}>17K+ coins</span>
        </div>
        <div className="bg-white/5 border border-white/8 rounded-full px-[1.5vw] py-[0.8vh] flex items-center gap-[0.8vw]">
          <div className="w-[0.6vw] h-[0.6vw] rounded-full bg-[#f59e0b]" />
          <span className="font-body text-white/50" style={{ fontSize: '1.2vw' }}>AI-powered</span>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-[0.25vh] bg-gradient-to-r from-transparent via-[#2563eb]/60 to-transparent" />
    </div>
  );
}
