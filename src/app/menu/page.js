'use client'

import { useState } from 'react'
import Image from 'next/image'
import { dishes } from '@/data/dishes'
import SectionTitle from '@/components/ui/SectionTitle'

export default function MenuPage() {
  const [selectedItem, setSelectedItem] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  // Group dishes by category
  const categories = {
    'Starters': dishes.filter(d => d.category === 'starter'),
    'Main Course': dishes.filter(d => d.category === 'main'),
    'Desserts': dishes.filter(d => d.category === 'dessert'),
    'Beverages': dishes.filter(d => d.category === 'beverage'),
    'Specials': dishes.filter(d => d.category === 'special')
  }

  const openModal = (item) => {
    setSelectedItem(item)
    setIsModalOpen(true)
    document.body.style.overflow = 'hidden'
  }

  const closeModal = () => {
    setIsModalOpen(false)
    document.body.style.overflow = 'unset'
  }

  return (
    <div className="pt-20 bg-black-900 min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center">
        <div className="absolute inset-0 bg-black/80 z-10"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ 
            backgroundImage: "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80')"
          }}
        ></div>
        <div className="relative z-20 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gold mb-4 animate-fade-in">Our Menu</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto px-4">
            Culinary excellence on every plate, crafted with passion and the finest ingredients
          </p>
        </div>
      </section>

      {/* Category Filter Tabs */}
      <div className="sticky top-20 bg-black-900/95 backdrop-blur-sm z-30 border-b border-gold/20">
        <div className="container-custom py-4">
          <div className="flex flex-wrap justify-center gap-4">
            {Object.keys(categories).map((category) => (
              <a
                key={category}
                href={`#${category.toLowerCase().replace(' ', '-')}`}
                className="px-6 py-2 text-gold border border-gold/30 hover:bg-gold hover:text-black transition-all duration-300 rounded-full text-sm font-medium"
              >
                {category}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Menu Sections */}
      <div className="container-custom py-16">
        {Object.entries(categories).map(([category, items]) => (
          items.length > 0 && (
            <section 
              key={category} 
              id={category.toLowerCase().replace(' ', '-')}
              className="mb-20 scroll-mt-32"
            >
              <SectionTitle>{category}</SectionTitle>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {items.map((item) => (
                  <div 
                    key={item.id} 
                    className="bg-black-800 border border-gray-800 hover:border-gold transition-all duration-300 group cursor-pointer transform hover:-translate-y-2"
                    onClick={() => openModal(item)}
                  >
                    <div className="relative h-56 overflow-hidden">
                      <img 
                        src={item.image} 
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      {item.popular && (
                        <span className="absolute top-4 right-4 bg-gold text-black px-3 py-1 text-xs font-bold rounded-full">
                          Popular
                        </span>
                      )}
                    </div>
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-xl font-semibold text-gold group-hover:text-gold/90">
                          {item.name}
                        </h3>
                        <span className="text-gold font-bold text-lg">{item.price}</span>
                      </div>
                      <p className="text-gray-400 text-sm mb-3 line-clamp-2">{item.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {item.spicy && <span className="text-xs text-red-500">🌶️ Spicy</span>}
                        {item.vegetarian && <span className="text-xs text-green-500">🌱 Vegetarian</span>}
                        {item.glutenFree && <span className="text-xs text-yellow-500">🌾 Gluten Free</span>}
                      </div>
                      <button className="mt-4 text-gold text-sm font-medium inline-flex items-center group-hover:text-white transition-colors">
                        View Details 
                        <svg className="w-4 h-4 ml-1 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )
        ))}
      </div>

      {/* Chef's Special Banner */}
      <section className="bg-gradient-to-r from-black via-black-900 to-black py-20 border-t border-b border-gold/20">
        <div className="container-custom text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-gold mb-4">Chef's Special</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Ask your server about our daily chef's specials, crafted with the freshest seasonal ingredients
          </p>
          <button className="btn-primary text-lg px-12 py-4">
            Ask About Today's Special
          </button>
        </div>
      </section>

      {/* Modal/Popup */}
      {isModalOpen && selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90" onClick={closeModal}>
          <div 
            className="relative max-w-4xl w-full bg-black-900 border-2 border-gold rounded-lg overflow-hidden animate-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={closeModal}
              className="absolute top-4 right-4 text-gold hover:text-white text-2xl z-10 w-10 h-10 flex items-center justify-center bg-black/50 rounded-full"
            >
              ✕
            </button>
            
            <div className="grid md:grid-cols-2">
              <div className="relative h-80 md:h-full">
                <img 
                  src={selectedItem.image} 
                  alt={selectedItem.name}
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <h2 className="text-3xl font-bold text-gold">{selectedItem.name}</h2>
                  <span className="text-2xl font-bold text-gold">{selectedItem.price}</span>
                </div>
                
                <p className="text-gray-300 text-lg mb-6">{selectedItem.description}</p>
                
                <div className="space-y-4 mb-8">
                  <h3 className="text-lg font-semibold text-gold">Details</h3>
                  <div className="flex flex-wrap gap-3">
                    {selectedItem.spicy && (
                      <span className="px-4 py-2 bg-red-500/20 text-red-500 rounded-full text-sm">🌶️ Spicy</span>
                    )}
                    {selectedItem.vegetarian && (
                      <span className="px-4 py-2 bg-green-500/20 text-green-500 rounded-full text-sm">🌱 Vegetarian</span>
                    )}
                    {selectedItem.glutenFree && (
                      <span className="px-4 py-2 bg-yellow-500/20 text-yellow-500 rounded-full text-sm">🌾 Gluten Free</span>
                    )}
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gold">Ingredients</h3>
                  <p className="text-gray-400">
                    {selectedItem.ingredients || 'Fresh ingredients prepared to perfection.'}
                  </p>
                </div>
                
                <div className="mt-8 flex gap-4">
                  <button className="btn-primary flex-1">
                    Add to Order
                  </button>
                  <button className="px-6 py-3 border border-gold text-gold hover:bg-gold hover:text-black transition-all duration-300">
                    Customize
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}