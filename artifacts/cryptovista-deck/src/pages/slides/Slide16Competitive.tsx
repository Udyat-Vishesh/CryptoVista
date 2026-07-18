export default function Slide16Competitive() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#080c14]">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0d1a35]/60 via-[#080c14] to-[#080c14]" />
      <div className="absolute bottom-[-5vh] right-[-5vw] w-[40vw] h-[45vh] rounded-full bg-[#2563eb]/6 blur-[9vw]" />

      <div className="absolute top-[3.5vh] left-[4.5vw] text-[#2563eb] font-body tracking-[0.25em] uppercase font-medium" style={{ fontSize: '1.25vw' }}>Competitive</div>
      <div className="absolute top-[3.5vh] right-[4.5vw] text-white/20 font-body" style={{ fontSize: '1.25vw' }}>16 / 25</div>

      <div className="absolute inset-0 flex flex-col px-[5vw] pt-[9.5vh] pb-[4vh]">
        <div className="mb-[2.5vh]">
          <h2 className="font-display font-black text-white leading-tight" style={{ fontSize: '3.8vw' }}>Competitive Analysis</h2>
          <p className="font-body text-white/40" style={{ fontSize: '1.5vw' }}>CryptoVista leads on the features that matter most to investors.</p>
        </div>

        {/* Table */}
        <div className="flex-1 overflow-hidden">
          <table className="w-full border-collapse" style={{ tableLayout: 'fixed' }}>
            <thead>
              <tr>
                <th className="text-left pb-[1.5vh] pr-[1vw]" style={{ width: '22%' }}>
                  <span className="font-body text-white/35 tracking-[0.15em] uppercase" style={{ fontSize: '1.1vw' }}>Feature</span>
                </th>
                <th className="pb-[1.5vh] px-[0.5vw]" style={{ width: '13%' }}>
                  <div className="bg-[#2563eb]/20 border border-[#2563eb]/35 rounded-[0.6vw] py-[0.6vh]">
                    <span className="font-display font-bold text-[#60a5fa]" style={{ fontSize: '1.15vw' }}>CryptoVista</span>
                  </div>
                </th>
                <th className="pb-[1.5vh] px-[0.5vw]" style={{ width: '13%' }}>
                  <span className="font-body text-white/40" style={{ fontSize: '1.1vw' }}>CoinMktCap</span>
                </th>
                <th className="pb-[1.5vh] px-[0.5vw]" style={{ width: '13%' }}>
                  <span className="font-body text-white/40" style={{ fontSize: '1.1vw' }}>TradingView</span>
                </th>
                <th className="pb-[1.5vh] px-[0.5vw]" style={{ width: '13%' }}>
                  <span className="font-body text-white/40" style={{ fontSize: '1.1vw' }}>Binance</span>
                </th>
                <th className="pb-[1.5vh] px-[0.5vw]" style={{ width: '13%' }}>
                  <span className="font-body text-white/40" style={{ fontSize: '1.1vw' }}>Coinbase</span>
                </th>
                <th className="pb-[1.5vh] px-[0.5vw]" style={{ width: '13%' }}>
                  <span className="font-body text-white/40" style={{ fontSize: '1.1vw' }}>CoinDCX</span>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-white/6">
                <td className="py-[1.1vh] pr-[1vw]"><span className="font-body text-white/60" style={{ fontSize: '1.2vw' }}>Live Data</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#10b981] font-display font-bold" style={{ fontSize: '1.2vw' }}>✓</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#10b981]" style={{ fontSize: '1.2vw' }}>✓</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#10b981]" style={{ fontSize: '1.2vw' }}>✓</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#10b981]" style={{ fontSize: '1.2vw' }}>✓</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#10b981]" style={{ fontSize: '1.2vw' }}>✓</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#10b981]" style={{ fontSize: '1.2vw' }}>✓</span></td>
              </tr>
              <tr className="border-t border-white/6">
                <td className="py-[1.1vh] pr-[1vw]"><span className="font-body text-white/60" style={{ fontSize: '1.2vw' }}>Portfolio Tracking</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#10b981] font-display font-bold" style={{ fontSize: '1.2vw' }}>✓</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#10b981]" style={{ fontSize: '1.2vw' }}>✓</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#ef4444]" style={{ fontSize: '1.2vw' }}>✗</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#10b981]" style={{ fontSize: '1.2vw' }}>✓</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#10b981]" style={{ fontSize: '1.2vw' }}>✓</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#10b981]" style={{ fontSize: '1.2vw' }}>✓</span></td>
              </tr>
              <tr className="border-t border-white/6">
                <td className="py-[1.1vh] pr-[1vw]"><span className="font-body text-white/60" style={{ fontSize: '1.2vw' }}>AI Assistant</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#10b981] font-display font-bold" style={{ fontSize: '1.2vw' }}>✓</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#ef4444]" style={{ fontSize: '1.2vw' }}>✗</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#ef4444]" style={{ fontSize: '1.2vw' }}>✗</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#ef4444]" style={{ fontSize: '1.2vw' }}>✗</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#ef4444]" style={{ fontSize: '1.2vw' }}>✗</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#ef4444]" style={{ fontSize: '1.2vw' }}>✗</span></td>
              </tr>
              <tr className="border-t border-white/6">
                <td className="py-[1.1vh] pr-[1vw]"><span className="font-body text-white/60" style={{ fontSize: '1.2vw' }}>Technical Analysis</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#10b981] font-display font-bold" style={{ fontSize: '1.2vw' }}>✓</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#ef4444]" style={{ fontSize: '1.2vw' }}>✗</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#10b981]" style={{ fontSize: '1.2vw' }}>✓</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#10b981]" style={{ fontSize: '1.2vw' }}>✓</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#ef4444]" style={{ fontSize: '1.2vw' }}>✗</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#ef4444]" style={{ fontSize: '1.2vw' }}>✗</span></td>
              </tr>
              <tr className="border-t border-white/6">
                <td className="py-[1.1vh] pr-[1vw]"><span className="font-body text-white/60" style={{ fontSize: '1.2vw' }}>Watchlist</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#10b981] font-display font-bold" style={{ fontSize: '1.2vw' }}>✓</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#10b981]" style={{ fontSize: '1.2vw' }}>✓</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#10b981]" style={{ fontSize: '1.2vw' }}>✓</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#10b981]" style={{ fontSize: '1.2vw' }}>✓</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#10b981]" style={{ fontSize: '1.2vw' }}>✓</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#10b981]" style={{ fontSize: '1.2vw' }}>✓</span></td>
              </tr>
              <tr className="border-t border-white/6">
                <td className="py-[1.1vh] pr-[1vw]"><span className="font-body text-white/60" style={{ fontSize: '1.2vw' }}>Portfolio Intelligence</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#10b981] font-display font-bold" style={{ fontSize: '1.2vw' }}>✓</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#ef4444]" style={{ fontSize: '1.2vw' }}>✗</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#ef4444]" style={{ fontSize: '1.2vw' }}>✗</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#ef4444]" style={{ fontSize: '1.2vw' }}>✗</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#ef4444]" style={{ fontSize: '1.2vw' }}>✗</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#ef4444]" style={{ fontSize: '1.2vw' }}>✗</span></td>
              </tr>
              <tr className="border-t border-white/6">
                <td className="py-[1.1vh] pr-[1vw]"><span className="font-body text-white/60" style={{ fontSize: '1.2vw' }}>Heatmap</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#10b981] font-display font-bold" style={{ fontSize: '1.2vw' }}>✓</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#10b981]" style={{ fontSize: '1.2vw' }}>✓</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#ef4444]" style={{ fontSize: '1.2vw' }}>✗</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#ef4444]" style={{ fontSize: '1.2vw' }}>✗</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#ef4444]" style={{ fontSize: '1.2vw' }}>✗</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#ef4444]" style={{ fontSize: '1.2vw' }}>✗</span></td>
              </tr>
              <tr className="border-t border-white/6">
                <td className="py-[1.1vh] pr-[1vw]"><span className="font-body text-white/60" style={{ fontSize: '1.2vw' }}>Command Palette</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#10b981] font-display font-bold" style={{ fontSize: '1.2vw' }}>✓</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#ef4444]" style={{ fontSize: '1.2vw' }}>✗</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#ef4444]" style={{ fontSize: '1.2vw' }}>✗</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#ef4444]" style={{ fontSize: '1.2vw' }}>✗</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#ef4444]" style={{ fontSize: '1.2vw' }}>✗</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#ef4444]" style={{ fontSize: '1.2vw' }}>✗</span></td>
              </tr>
              <tr className="border-t border-white/6">
                <td className="py-[1.1vh] pr-[1vw]"><span className="font-body text-white/60" style={{ fontSize: '1.2vw' }}>Coin Comparison</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#10b981] font-display font-bold" style={{ fontSize: '1.2vw' }}>✓</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#10b981]" style={{ fontSize: '1.2vw' }}>✓</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#10b981]" style={{ fontSize: '1.2vw' }}>✓</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#ef4444]" style={{ fontSize: '1.2vw' }}>✗</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#ef4444]" style={{ fontSize: '1.2vw' }}>✗</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#ef4444]" style={{ fontSize: '1.2vw' }}>✗</span></td>
              </tr>
              <tr className="border-t border-white/6">
                <td className="py-[1.1vh] pr-[1vw]"><span className="font-body text-white/60" style={{ fontSize: '1.2vw' }}>Chart Annotation</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#10b981] font-display font-bold" style={{ fontSize: '1.2vw' }}>✓</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#ef4444]" style={{ fontSize: '1.2vw' }}>✗</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#10b981]" style={{ fontSize: '1.2vw' }}>✓</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#ef4444]" style={{ fontSize: '1.2vw' }}>✗</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#ef4444]" style={{ fontSize: '1.2vw' }}>✗</span></td>
                <td className="py-[1.1vh] px-[0.5vw] text-center"><span className="text-[#ef4444]" style={{ fontSize: '1.2vw' }}>✗</span></td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-[2vh] bg-gradient-to-r from-[#2563eb]/12 to-transparent border border-[#2563eb]/20 rounded-[1vw] px-[2vw] py-[1.2vh]">
          <p className="font-body text-white/50" style={{ fontSize: '1.25vw' }}>CryptoVista is the <span className="text-[#60a5fa] font-display font-semibold">only platform</span> that combines live data, portfolio intelligence, AI assistance, and advanced analytics in a single unified experience.</p>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-[0.25vh] bg-gradient-to-r from-transparent via-[#2563eb]/60 to-transparent" />
    </div>
  );
}
