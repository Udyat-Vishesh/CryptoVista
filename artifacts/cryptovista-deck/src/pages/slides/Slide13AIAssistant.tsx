export default function Slide13AIAssistant() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#080c14]">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0d1026]/80 via-[#080c14] to-[#080c14]" />
      <div className="absolute top-[-5vh] right-[5vw] w-[45vw] h-[45vh] rounded-full bg-[#8b5cf6]/8 blur-[10vw]" />

      <div className="absolute top-[3.5vh] left-[4.5vw] text-[#8b5cf6] font-body tracking-[0.25em] uppercase font-medium" style={{ fontSize: '1.25vw' }}>AI</div>
      <div className="absolute top-[3.5vh] right-[4.5vw] text-white/20 font-body" style={{ fontSize: '1.25vw' }}>13 / 25</div>

      <div className="absolute inset-0 flex gap-[4vw] px-[5vw] pt-[10vh] pb-[5vh]">
        {/* Left */}
        <div className="w-[36vw] flex flex-col justify-center">
          <div className="inline-flex items-center gap-[0.6vw] bg-[#8b5cf6]/12 border border-[#8b5cf6]/20 rounded-full px-[1.2vw] py-[0.5vh] mb-[2.5vh]">
            <div className="w-[0.5vw] h-[0.5vw] rounded-full bg-[#a78bfa]" />
            <span className="text-[#a78bfa] font-body" style={{ fontSize: '1.15vw' }}>AI-Powered</span>
          </div>
          <h2 className="font-display font-black text-white leading-tight mb-[2vh]" style={{ fontSize: '4vw' }}>AI Investment Assistant</h2>
          <p className="font-body text-white/40 mb-[3vh]" style={{ fontSize: '1.6vw' }}>Your intelligent crypto co-pilot — ask anything, get professional-grade analysis instantly.</p>

          <div className="flex flex-col gap-[1.5vh]">
            <div className="flex items-center gap-[1.2vw]">
              <div className="w-[1.8vw] h-[1.8vw] rounded-[0.4vw] bg-[#8b5cf6]/20 border border-[#8b5cf6]/25 flex items-center justify-center flex-shrink-0">
                <span className="text-[#a78bfa]" style={{ fontSize: '0.9vw' }}>P</span>
              </div>
              <p className="font-body text-white/55" style={{ fontSize: '1.4vw' }}>Portfolio Review &amp; Risk Analysis</p>
            </div>
            <div className="flex items-center gap-[1.2vw]">
              <div className="w-[1.8vw] h-[1.8vw] rounded-[0.4vw] bg-[#8b5cf6]/20 border border-[#8b5cf6]/25 flex items-center justify-center flex-shrink-0">
                <span className="text-[#a78bfa]" style={{ fontSize: '0.9vw' }}>C</span>
              </div>
              <p className="font-body text-white/55" style={{ fontSize: '1.4vw' }}>Coin Analysis &amp; Investment Guidance</p>
            </div>
            <div className="flex items-center gap-[1.2vw]">
              <div className="w-[1.8vw] h-[1.8vw] rounded-[0.4vw] bg-[#8b5cf6]/20 border border-[#8b5cf6]/25 flex items-center justify-center flex-shrink-0">
                <span className="text-[#a78bfa]" style={{ fontSize: '0.9vw' }}>M</span>
              </div>
              <p className="font-body text-white/55" style={{ fontSize: '1.4vw' }}>Daily Market Summary &amp; News</p>
            </div>
            <div className="flex items-center gap-[1.2vw]">
              <div className="w-[1.8vw] h-[1.8vw] rounded-[0.4vw] bg-[#8b5cf6]/20 border border-[#8b5cf6]/25 flex items-center justify-center flex-shrink-0">
                <span className="text-[#a78bfa]" style={{ fontSize: '0.9vw' }}>G</span>
              </div>
              <p className="font-body text-white/55" style={{ fontSize: '1.4vw' }}>Crypto Glossary &amp; Education</p>
            </div>
            <div className="flex items-center gap-[1.2vw]">
              <div className="w-[1.8vw] h-[1.8vw] rounded-[0.4vw] bg-[#8b5cf6]/20 border border-[#8b5cf6]/25 flex items-center justify-center flex-shrink-0">
                <span className="text-[#a78bfa]" style={{ fontSize: '0.9vw' }}>Q</span>
              </div>
              <p className="font-body text-white/55" style={{ fontSize: '1.4vw' }}>Natural Language Q&amp;A on Any Coin</p>
            </div>
          </div>
        </div>

        {/* Right — chat UI mockup */}
        <div className="flex-1 bg-[#0d1526] border border-[#8b5cf6]/25 rounded-[1.5vw] flex flex-col overflow-hidden">
          {/* Chat header */}
          <div className="bg-[#080c14]/80 border-b border-white/6 px-[2vw] py-[1.5vh] flex items-center gap-[1vw]">
            <div className="w-[2.2vw] h-[2.2vw] rounded-full bg-gradient-to-br from-[#8b5cf6] to-[#ec4899] flex items-center justify-center">
              <span className="text-white font-display font-black" style={{ fontSize: '0.9vw' }}>AI</span>
            </div>
            <div>
              <p className="text-white font-display font-bold" style={{ fontSize: '1.3vw' }}>CryptoVista AI</p>
              <div className="flex items-center gap-[0.4vw]">
                <div className="w-[0.5vw] h-[0.5vw] rounded-full bg-[#10b981]" />
                <span className="text-[#10b981] font-body" style={{ fontSize: '1vw' }}>Online</span>
              </div>
            </div>
          </div>

          {/* Chat messages */}
          <div className="flex-1 flex flex-col gap-[2vh] px-[2vw] py-[2vh] overflow-hidden">
            {/* User message */}
            <div className="flex justify-end">
              <div className="bg-[#2563eb]/25 border border-[#2563eb]/30 rounded-[1vw] rounded-tr-[0.3vw] px-[1.5vw] py-[1vh] max-w-[70%]">
                <p className="text-white font-body" style={{ fontSize: '1.25vw' }}>What is your analysis of Bitcoin right now?</p>
              </div>
            </div>
            {/* AI response */}
            <div className="flex gap-[1vw]">
              <div className="w-[2vw] h-[2vw] rounded-full bg-gradient-to-br from-[#8b5cf6] to-[#ec4899] flex items-center justify-center flex-shrink-0 mt-[0.3vh]">
                <span className="text-white font-display font-black" style={{ fontSize: '0.8vw' }}>AI</span>
              </div>
              <div className="bg-white/5 border border-white/8 rounded-[1vw] rounded-tl-[0.3vw] px-[1.5vw] py-[1.2vh] max-w-[80%]">
                <p className="text-white/80 font-body" style={{ fontSize: '1.25vw', lineHeight: 1.6 }}>Bitcoin shows strong bullish momentum. RSI at 62.4 indicates healthy growth without overbought territory. Key resistance at $69,000 — a clean break opens the path to $75K.</p>
              </div>
            </div>
            {/* User message 2 */}
            <div className="flex justify-end">
              <div className="bg-[#2563eb]/25 border border-[#2563eb]/30 rounded-[1vw] rounded-tr-[0.3vw] px-[1.5vw] py-[1vh] max-w-[70%]">
                <p className="text-white font-body" style={{ fontSize: '1.25vw' }}>Should I add more to my portfolio?</p>
              </div>
            </div>
            {/* AI response 2 */}
            <div className="flex gap-[1vw]">
              <div className="w-[2vw] h-[2vw] rounded-full bg-gradient-to-br from-[#8b5cf6] to-[#ec4899] flex items-center justify-center flex-shrink-0 mt-[0.3vh]">
                <span className="text-white font-display font-black" style={{ fontSize: '0.8vw' }}>AI</span>
              </div>
              <div className="bg-white/5 border border-white/8 rounded-[1vw] rounded-tl-[0.3vw] px-[1.5vw] py-[1.2vh] max-w-[80%]">
                <p className="text-white/80 font-body" style={{ fontSize: '1.25vw', lineHeight: 1.6 }}>Your BTC allocation is already at 62%. Consider DCA into ETH for better diversification before adding more BTC exposure.</p>
              </div>
            </div>
          </div>

          {/* Input bar */}
          <div className="border-t border-white/6 px-[2vw] py-[1.5vh] flex items-center gap-[1vw]">
            <div className="flex-1 bg-white/5 border border-white/10 rounded-full px-[1.5vw] py-[0.8vh]">
              <p className="text-white/30 font-body" style={{ fontSize: '1.2vw' }}>Ask anything about crypto...</p>
            </div>
            <div className="w-[2.8vw] h-[2.8vw] rounded-full bg-[#8b5cf6] flex items-center justify-center flex-shrink-0">
              <span className="text-white" style={{ fontSize: '1vw' }}>&#8594;</span>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-[0.25vh] bg-gradient-to-r from-transparent via-[#8b5cf6]/50 to-transparent" />
    </div>
  );
}
