import Link from 'next/link'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-black border-t-2 border-gold py-12">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="text-gold font-bold text-lg mb-4">Delicious Bites</h3>
            <p className="text-gray-400 text-sm">
              Experience the finest dining with our authentic recipes and fresh ingredients.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-gold font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {['Menu', 'About', 'Gallery', 'Contact'].map((item) => (
                <li key={item}>
                  <Link 
                    href={`/${item.toLowerCase()}`}
                    className="text-gray-400 hover:text-gold transition-colors text-sm"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-gold font-bold text-lg mb-4">Contact</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>📍 123 Main Street</li>
              <li>📞 (555) 123-4567</li>
              <li>✉️ info@deliciousbites.com</li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-gold font-bold text-lg mb-4">Hours</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Mon-Fri: 11am - 10pm</li>
              <li>Sat-Sun: 10am - 11pm</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500 text-sm">
          <p>&copy; {currentYear} Delicious Bites. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}