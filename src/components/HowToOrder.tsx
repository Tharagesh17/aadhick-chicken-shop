export default function HowToOrder() {
  const steps = [
    {
      num: '01',
      title: 'Browse Products',
      desc: 'See our fresh chicken, kadai & eggs available for you.',
      color: 'bg-primary-100 text-primary-600',
    },
    {
      num: '02',
      title: "Ask Today's Price",
      desc: 'Click any WhatsApp button to get the latest market rates.',
      color: 'bg-accent-100 text-accent-600',
    },
    {
      num: '03',
      title: 'Place Order',
      desc: 'Confirm your order and we deliver within 2 km of our store!',
      color: 'bg-green-100 text-green-600',
    },
  ]

  return (
    <section id="order" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <span className="text-primary-500 font-semibold text-sm uppercase tracking-wider">Process</span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold mt-3 text-gray-900">
            How to Order <span className="text-gradient">(Very Easy)</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {steps.map((s, i) => (
            <div key={i} className="relative group">
              {i < 2 && (
                <div className="hidden md:block absolute top-10 left-full w-full h-px bg-stone-200 -z-10" />
              )}
              <div className="text-center">
                <div className={`w-20 h-20 ${s.color} rounded-3xl mx-auto flex items-center justify-center text-2xl font-black font-display shadow-sm group-hover:scale-110 transition-transform`}>
                  {s.num}
                </div>
                <h3 className="font-display font-bold text-xl mt-8 text-gray-900">{s.title}</h3>
                <p className="text-gray-500 mt-3 leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
