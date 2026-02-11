export default function Background({ children }) {
  return (
    <div className="relative h-screen w-full overflow-y-scroll overflow-x-hidden snap-y snap-mandatory scroll-smooth bg-[#0A0A14] text-white ">

      <div className="absolute inset-0 bg-gradient-to-tr from-[#0A0A14] via-[#1B1B2F] to-[#0A0A14] opacity-90 pointer-events-none"></div>

      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-mosaic.png')] opacity-10 pointer-events-none"></div>

      <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,#1C1C2D, #1C1C2D 1px, #0A0A14 1px, #0A0A14 10px)] opacity-20 pointer-events-none"></div>

      <div className="absolute bottom-0 right-0 translate-x-1/4 w-80 h-80 bg-pink-500/10 rounded-full blur-2xl animate-pulse pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -translate-x-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-2xl animate-pulse pointer-events-none"></div>

      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}