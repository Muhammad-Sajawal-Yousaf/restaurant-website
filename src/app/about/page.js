import Image from 'next/image'
import SectionTitle from '@/components/ui/SectionTitle'

export default function AboutPage() {
  const stats = [
    { label: 'Years of Experience', value: '10+' },
    { label: 'Happy Customers', value: '50K+' },
    { label: 'Expert Chefs', value: '15' },
    { label: 'Daily Customers', value: '200+' }
  ]

  const values = [
    {
      title: 'Quality Ingredients',
      description: 'We source only the finest, freshest ingredients from local suppliers',
      icon: '🥗'
    },
    {
      title: 'Expert Craftsmanship',
      description: 'Our chefs bring years of experience and passion to every dish',
      icon: '👨‍🍳'
    },
    {
      title: 'Exceptional Service',
      description: 'We treat every guest like family with warm, attentive service',
      icon: '🤝'
    },
    {
      title: 'Elegant Atmosphere',
      description: 'Dine in a sophisticated yet comfortable setting',
      icon: '✨'
    }
  ]

  return (
    <div className="pt-20 bg-black-900">
      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center">
        <div className="absolute inset-0 bg-black/70 z-10"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ 
            backgroundImage: "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80')"
          }}
        ></div>
        <div className="relative z-20 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gold mb-4">Our Story</h1>
          <p className="text-xl text-gray-300">A journey of passion, flavor, and excellence</p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <SectionTitle>Our Journey</SectionTitle>
              <p className="text-gray-300 mb-4 leading-relaxed">
                Founded in 2020, Delicious Bites began as a dream shared by three friends 
                passionate about creating extraordinary dining experiences. What started as 
                a small bistro has grown into one of the city's most beloved restaurants.
              </p>
              <p className="text-gray-300 mb-4 leading-relaxed">
                Our philosophy is simple: use the finest ingredients, prepare them with skill 
                and creativity, and serve them with warmth and pride. Every dish tells a story 
                of dedication and love for culinary arts.
              </p>
              <p className="text-gray-300 leading-relaxed">
                Today, we're proud to serve our community with dishes that combine traditional 
                techniques with modern innovation, all while maintaining the cozy, welcoming 
                atmosphere that made us famous.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
                alt="Restaurant interior"
                className="rounded-lg h-64 object-cover"
              />
              <img 
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
                alt="Chef preparing food"
                className="rounded-lg h-64 object-cover mt-8"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-black py-16">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-gold mb-2">{stat.value}</div>
                <div className="text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16">
        <div className="container-custom">
          <SectionTitle>Our Values</SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-black-800 p-6 text-center border border-gray-800 hover:border-gold transition-all duration-300">
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-semibold text-gold mb-2">{value.title}</h3>
                <p className="text-gray-400">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-black py-16">
        <div className="container-custom">
          <SectionTitle>Meet Our Team</SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
              <div key={item} className="text-center">
                <div className="w-48 h-48 mx-auto mb-4 rounded-full overflow-hidden border-4 border-gold">
                  <img 
                    src={`https://images.unsplash.com/photo-${item === 1 ? '1581299898476-3c8f9d1b1c1d' : item === 2 ? '1577217918920-3e2e5e3b5f5f' : '1581299898476-3c8f9d1b1c1d'}?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80`}
                    alt="Chef"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold text-gold">
                  {item === 1 ? 'Marco Rossi' : item === 2 ? 'Sophie Chen' : 'James Wilson'}
                </h3>
                <p className="text-gray-400">
                  {item === 1 ? 'Executive Chef' : item === 2 ? 'Pastry Chef' : 'Sous Chef'}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}