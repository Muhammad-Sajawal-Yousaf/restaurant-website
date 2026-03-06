'use client'

import { useState } from 'react'
import SectionTitle from '@/components/ui/SectionTitle'

const galleryImages = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1544025162-d76694265947?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    category: 'interior',
    title: 'Elegant Dining Room'
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    category: 'food',
    title: 'Grilled Salmon'
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    category: 'interior',
    title: 'Cozy Bar Area'
  },
  {
    id: 4,
    src: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    category: 'food',
    title: 'Pasta Carbonara'
  },
  {
    id: 5,
    src: 'https://images.unsplash.com/photo-1552566624-52f8a3b8c8c8?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    category: 'events',
    title: 'Private Event'
  },
  {
    id: 6,
    src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    category: 'food',
    title: 'Steak Dinner'
  },
  {
    id: 7,
    src: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    category: 'interior',
    title: 'Outdoor Seating'
  },
  {
    id: 8,
    src: 'https://images.unsplash.com/photo-1563379926898-34156630508f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    category: 'food',
    title: 'Decadent Desserts'
  },
  {
    id: 9,
    src: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    category: 'events',
    title: 'Wedding Reception'
  }
]

const categories = ['all', 'interior', 'food', 'events']

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [selectedImage, setSelectedImage] = useState(null)

  const filteredImages = activeCategory === 'all' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeCategory)

  return (
    <div className="pt-20 bg-black-900">
      {/* Hero Section */}
      <section className="relative h-[40vh] flex items-center justify-center">
        <div className="absolute inset-0 bg-black/70 z-10"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ 
            backgroundImage: "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80')"
          }}
        ></div>
        <div className="relative z-20 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gold mb-4">Our Gallery</h1>
          <p className="text-xl text-gray-300">A visual journey through Delicious Bites</p>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-16">
        <div className="container-custom">
          {/* Category Filter */}
          <div className="flex justify-center space-x-4 mb-12">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 capitalize transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-gold text-black'
                    : 'bg-black-800 text-gray-400 hover:text-gold border border-gray-800'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Image Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredImages.map((image) => (
              <div
                key={image.id}
                className="group relative h-64 overflow-hidden cursor-pointer border border-gray-800 hover:border-gold transition-all duration-300"
                onClick={() => setSelectedImage(image)}
              >
                <img
                  src={image.src}
                  alt={image.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <p className="text-gold text-lg font-semibold">{image.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl w-full">
            <img
              src={selectedImage.src}
              alt={selectedImage.title}
              className="w-full h-auto border-4 border-gold"
            />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 text-gold text-2xl hover:text-white transition-colors"
            >
              ✕ Close
            </button>
            <p className="absolute -bottom-8 left-0 text-gold text-lg">
              {selectedImage.title}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}