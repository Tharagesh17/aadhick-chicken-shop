const products = [
  {
    name: 'நாட்டு கோழி',
    nameEn: 'Nattu Koli (Country Chicken)',
    desc: 'Fresh, tasty, desi chicken. Best quality guaranteed.',
    image: '/images/nattu-koli.png',
    waText: 'Hi%20Adhik%20Chicken%20Shop%2C%20please%20send%20today%27s%20Nattu%20Koli%20price',
    bg: 'from-orange-50 to-amber-50',
  },
  {
    name: 'சிக்கன்',
    nameEn: 'Chicken',
    desc: 'Fresh & tender chicken. Daily supply from trusted farms.',
    image: '/images/chicken.png',
    waText: 'Hi%20Adhik%20Chicken%20Shop%2C%20please%20send%20today%27s%20Chicken%20price',
    bg: 'from-red-50 to-rose-50',
  },
  {
    name: 'காடை',
    nameEn: 'Kadai (Quail)',
    desc: 'Fresh and tasty quail. Premium quality guaranteed.',
    image: '/images/kadai.png',
    waText: 'Hi%20Adhik%20Chicken%20Shop%2C%20please%20send%20today%27s%20Kadai%20price',
    bg: 'from-amber-50 to-yellow-50',
  },
  {
    name: 'முட்டை',
    nameEn: 'Country Eggs & Hen Eggs',
    desc: 'Fresh eggs (Country / Hen). Quail eggs also available.',
    image: '/images/eggs.png',
    waText: 'Hi%20Adhik%20Chicken%20Shop%2C%20please%20send%20today%27s%20Eggs%20price',
    bg: 'from-yellow-50 to-lime-50',
  },
]

export default function Products() {
  return (
    <section id="products" className="py-20 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <span className="text-primary-500 font-semibold text-sm uppercase tracking-wider">Our Products</span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold mt-3 text-gray-900">
            Fresh <span className="text-gradient">Every Day</span>
          </h2>
          <p className="text-gray-500 mt-4">Daily market prices • WhatsApp for today's rates</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((p, i) => (
            <div key={i} className={`product-card bg-gradient-to-br ${p.bg} rounded-3xl overflow-hidden border border-white shadow-lg`}>
              <div className="h-52 overflow-hidden">
                <img src={p.image} alt={p.nameEn}
                  className="product-image w-full h-full object-cover transition-transform duration-500" />
              </div>
              <div className="p-6">
                <h3 className="font-display text-2xl font-bold text-gray-900">{p.name}</h3>
                <p className="text-gray-600 text-sm mt-1">{p.nameEn}</p>
                <p className="text-gray-500 text-sm mt-3">{p.desc}</p>
                <div className="mt-4 flex items-center gap-2">
                  <span className="inline-block w-2 h-2 bg-primary-500 rounded-full animate-pulse" />
                  <span className="text-primary-600 font-bold text-sm">Daily Market Price</span>
                </div>
                <a href={`https://wa.me/918072981361?text=${p.waText}`}
                  target="_blank" rel="noopener noreferrer"
                  className="mt-5 block text-center bg-green-500 hover:bg-green-600 text-white py-3.5 rounded-2xl font-bold text-sm transition-all hover:shadow-lg hover:shadow-green-500/20">
                  Get Today's Price →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
