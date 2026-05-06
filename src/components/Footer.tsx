export default function Footer() {
  return (
    <footer className="gradient-footer text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
          <div>
            <div className="text-4xl font-black font-display mb-4">ஆதிக் சிக்கன் ஷாப்</div>
            <p className="text-xl font-bold font-display opacity-90">Adhik Chicken Shop</p>
            <p className="mt-6 text-white/70 max-w-sm leading-relaxed">
              Providing the freshest and most hygienic chicken, kadai (quail), and eggs in Puducherry for years. 
              Quality you can trust, prices you'll love.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-10 lg:justify-end">
            <div>
              <h4 className="font-bold text-lg mb-6 text-accent-400">Contact Us</h4>
              <ul className="space-y-4 text-white/80">
                <li className="flex items-start gap-3">
                  <span className="text-accent-400">📍</span>
                  <span>Thennai Salai Road, Puducherry 605001</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-accent-400">📞</span>
                  <a href="tel:8072981361" className="hover:text-white transition-colors underline decoration-accent-400 underline-offset-4">80729 81361</a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-6 text-accent-400">Quick Links</h4>
              <ul className="space-y-4 text-white/80">
                <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#products" className="hover:text-white transition-colors">Products</a></li>
                <li><a href="#pricing" className="hover:text-white transition-colors">Prices</a></li>
                <li><a href="#order" className="hover:text-white transition-colors">How to Order</a></li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/10 text-center text-sm text-white/40">
          <p>© {new Date().getFullYear()} Adhik Chicken Shop. All rights reserved.</p>
          <p className="mt-2">Daily Market Prices • Fresh Daily • Hygienic Processing</p>
        </div>
      </div>
    </footer>
  )
}
