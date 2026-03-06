import Link from 'next/link'
import { dishes } from '@/data/dishes'
import SectionTitle from '@/components/ui/SectionTitle'

export default function FeaturedDishes() {
  // Show first 3 dishes as featured
  const featuredDishes = dishes.slice(0, 3)

  return (
    <section className="py-20 bg-black-900">
      <div className="container-custom">
        <SectionTitle>Featured Dishes</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredDishes.map((dish) => (
            <div key={dish.id} className="group">
              <div className="bg-black-800 border border-gray-800 hover:border-gold transition-all duration-300 overflow-hidden">
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={dish.image} 
                    alt={dish.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-semibold text-gold">{dish.name}</h3>
                    <span className="text-gold font-bold">{dish.price}</span>
                  </div>
                  <p className="text-gray-400 text-sm mb-4">{dish.description}</p>
                  <Link 
                    href="/menu" 
                    className="inline-block text-gold hover:text-white transition-colors text-sm font-medium"
                  >
                    View Full Menu →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Link href="/menu" className="btn-primary">
            Explore All Dishes
          </Link>
        </div>
      </div>
    </section>
  )
}