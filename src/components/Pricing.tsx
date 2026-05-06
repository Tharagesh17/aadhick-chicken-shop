const WA_LINK = "https://wa.me/918072981361?text=Hi%20Adhik%20Chicken%20Shop%2C%20please%20send%20today%27s%20price%20list"

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-accent-50 via-white to-primary-50" />
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <span className="text-accent-600 font-semibold text-sm uppercase tracking-wider">Pricing</span>
        <h2 className="font-display text-4xl sm:text-5xl font-bold mt-3 text-gray-900">
          Daily Market <span className="text-gradient">Prices</span>
        </h2>
        <p className="text-lg text-gray-600 mt-6 max-w-2xl mx-auto">
          Prices change every day according to market rates. We always give you the most competitive daily rates in Puducherry.
        </p>

        <div className="mt-10 bg-white rounded-3xl shadow-xl border border-gray-100 p-8 sm:p-12">
          <div className="text-6xl mb-4">📊</div>
          <h3 className="font-display text-2xl font-bold text-gray-900">Today's Rates</h3>
          <p className="text-gray-500 mt-2">WhatsApp us to get today's best price instantly!</p>
          <a href={WA_LINK} target="_blank" rel="noopener noreferrer"
            className="shimmer mt-8 inline-flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white text-lg font-bold px-10 py-4 rounded-2xl transition-all hover:scale-105 shadow-xl shadow-green-500/25">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492a.5.5 0 00.611.611l4.458-1.495A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.387 0-4.592-.826-6.324-2.209l-.354-.289-3.244 1.088 1.088-3.244-.289-.354A9.935 9.935 0 012 12C2 6.486 6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z"/></svg>
            Get Price List on WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
