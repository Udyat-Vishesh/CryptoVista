const base = import.meta.env.BASE_URL;

export default function Slide25ThankYou() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#080c14]">
      <img src={`${base}hero.jpg`} crossOrigin="anonymous" className="absolute inset-0 w-full h-full object-cover opacity-30" alt="" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#080c14]/70 via-[#080c14]/80 to-[#080c14]/98" />
      {/* Blue glow */}
      <div className="absolute top-[5vh] left-[15vw] w-[65vw] h-[40vh] rounded-full bg-[#2563eb]/12 blur-[10vw]" />

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        {/* Logo */}
        <div className="flex items-center gap-[0.8vw] mb-[4vh]">
          <div className="w-[3.5vw] h-[3.5vw] rounded-[0.8vw] bg-gradient-to-br from-[#2563eb] to-[#38bdf8] flex items-center justify-center">
            <span className="text-white font-display font-black" style={{ fontSize: '1.7vw' }}>C</span>
          </div>
          <span className="text-white font-display font-black" style={{ fontSize: '2.5vw' }}>CryptoVista</span>
        </div>

        {/* Main */}
        <h1
          className="font-display font-black leading-tight bg-gradient-to-br from-white to-[#60a5fa] bg-clip-text text-transparent mb-[2vh]"
          style={{ fontSize: '8vw' }}
        >
          Thank You
        </h1>
        <p className="font-body text-white/50 mb-[6vh]" style={{ fontSize: '2vw' }}>
          Questions are welcome.
        </p>

        {/* Divider */}
        <div className="w-[6vw] h-[0.2vh] bg-gradient-to-r from-transparent via-[#2563eb] to-transparent mb-[6vh]" />

        {/* Contact grid */}
        <div className="flex gap-[4vw] items-center">
          <div className="text-center">
            <p className="font-body text-white/30 tracking-[0.2em] uppercase mb-[0.5vh]" style={{ fontSize: '1.1vw' }}>Email</p>
            <p className="font-display font-semibold text-white" style={{ fontSize: '1.5vw' }}>hello@cryptovista.app</p>
          </div>
          <div className="w-[0.15vw] h-[5vh] bg-white/10" />
          <div className="text-center">
            <p className="font-body text-white/30 tracking-[0.2em] uppercase mb-[0.5vh]" style={{ fontSize: '1.1vw' }}>GitHub</p>
            <p className="font-display font-semibold text-white" style={{ fontSize: '1.5vw' }}>github.com/cryptovista</p>
          </div>
          <div className="w-[0.15vw] h-[5vh] bg-white/10" />
          <div className="text-center">
            <p className="font-body text-white/30 tracking-[0.2em] uppercase mb-[0.5vh]" style={{ fontSize: '1.1vw' }}>Website</p>
            <p className="font-display font-semibold text-white" style={{ fontSize: '1.5vw' }}>cryptovista.app</p>
          </div>
          <div className="w-[0.15vw] h-[5vh] bg-white/10" />
          <div className="text-center">
            <p className="font-body text-white/30 tracking-[0.2em] uppercase mb-[0.5vh]" style={{ fontSize: '1.1vw' }}>LinkedIn</p>
            <p className="font-display font-semibold text-white" style={{ fontSize: '1.5vw' }}>linkedin.com/in/cryptovista</p>
          </div>
        </div>
      </div>

      {/* Bottom tagline */}
      <div className="absolute bottom-[4vh] inset-x-0 flex justify-center">
        <p className="font-display font-bold text-[#60a5fa]/60 tracking-[0.3em] uppercase" style={{ fontSize: '1.3vw' }}>
          "Track. Analyze. Decide."
        </p>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-[0.25vh] bg-gradient-to-r from-transparent via-[#2563eb]/60 to-transparent" />
    </div>
  );
}
