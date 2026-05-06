const WA_LINK = "https://wa.me/918072981361?text=Hi%20Adhik%20Chicken%20Shop%2C%20please%20send%20today%27s%20price%20and%20I%20want%20to%20order"

export default function Hero() {
  return (
    <header className="gradient-hero relative min-h-screen flex items-center overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-accent-400/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-32 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="text-center lg:text-left animate-fade-in-up">
          <div className="inline-block bg-white/10 backdrop-blur-sm text-white/90 text-sm font-semibold px-4 py-2 rounded-full mb-6 border border-white/20">
            📍 Thennai Salai Road, Puducherry
          </div>
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-[1.1]">
            ஃப்ரெஷ் சிக்கன்
            <span className="block text-accent-300">&amp; காடை</span>
          </h1>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white/90 mt-4">
            Adhik Chicken Shop
          </h2>
          <p className="text-lg text-white/80 mt-6 max-w-lg mx-auto lg:mx-0">
            நாட்டு கோழி • சிக்கன் • காடை • முட்டை
          </p>
          <p className="text-white/70 mt-2">
            Fresh • Hygienic • Best Quality in Puducherry
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <a href={WA_LINK} target="_blank" rel="noopener noreferrer"
              className="shimmer bg-green-500 hover:bg-green-600 text-white text-lg font-bold px-8 py-4 rounded-2xl flex items-center justify-center gap-3 shadow-xl shadow-green-600/30 transition-all hover:scale-105">
              <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492a.5.5 0 00.611.611l4.458-1.495A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.387 0-4.592-.826-6.324-2.209l-.354-.289-3.244 1.088 1.088-3.244-.289-.354A9.935 9.935 0 012 12C2 6.486 6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z"/></svg>
              GET TODAY'S PRICE
            </a>
            <a href="tel:8072981361"
              className="border-2 border-white/40 text-white text-lg font-bold px-8 py-4 rounded-2xl flex items-center justify-center gap-2 hover:bg-white hover:text-primary-700 transition-all">
              📞 80729 81361
            </a>
          </div>

          <div className="mt-8 flex items-center gap-2 justify-center lg:justify-start text-white/60 text-sm">
            <span className="inline-block w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            🚚 Delivery within 2 km • Daily Market Prices
          </div>
        </div>

        {/* Right Image */}
        <div className="flex justify-center animate-fade-in-up delay-200">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-accent-400/30 to-primary-500/30 rounded-3xl blur-2xl scale-110" />
            <img src="/images/hero.png" alt="Adhik Chicken Shop"
              className="relative rounded-3xl shadow-2xl max-h-[500px] object-cover border-2 border-white/20" />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 animate-bounce">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </header>
  )
}
