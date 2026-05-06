export default function About() {
  const features = [
    { icon: '🐔', title: 'Fresh Daily', desc: 'Every day fresh stock from trusted farms' },
    { icon: '✨', title: 'Hygienic', desc: 'Clean and hygienic processing guaranteed' },
    { icon: '💰', title: 'Best Prices', desc: 'Competitive daily market rates' },
    { icon: '🚚', title: 'Delivery', desc: 'Free delivery within 2 km radius' },
  ]

  return (
    <section id="about" className="py-20 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 gradient-primary" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <span className="text-primary-500 font-semibold text-sm uppercase tracking-wider">About Us</span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold mt-3 text-gray-900">
            Welcome to <span className="text-gradient">Adhik Chicken Shop</span>
          </h2>
          <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">
            நாட்டு கோழி, சிக்கன், காடை மற்றும் புதிய முட்டைகளை நேரடியாக விற்பனை செய்கிறோம்.
          </p>
          <p className="text-gray-500 mt-2">📍 Thennai Salai Road, Puducherry 605001</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <div key={i} className="group bg-stone-50 hover:bg-white rounded-2xl p-6 text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border border-transparent hover:border-primary-100">
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">{f.icon}</div>
              <h3 className="font-display font-bold text-lg text-gray-900">{f.title}</h3>
              <p className="text-gray-500 text-sm mt-2">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
