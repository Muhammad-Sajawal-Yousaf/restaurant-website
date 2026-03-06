import Link from 'next/link'

export default function HomeAbout() {
  return (
    <section className='py-20 bg-black'>
      <div className='container-custom'>
        <div className='grid lg:grid-cols-2 gap-12 items-center'>
          <div>
            <h2 className='section-title'>Our Story</h2>
            <p className='text-gray-300 mb-6 leading-relaxed'>
              Founded in 2020, Delicious Bites began as a dream shared by three friends 
              passionate about creating extraordinary dining experiences.
            </p>
            <p className='text-gray-300 mb-8 leading-relaxed'>
              Our philosophy is simple: use the finest ingredients, prepare them with skill 
              and creativity, and serve them with warmth and pride.
            </p>
            <Link href='/about' className='btn-primary'>
              Read More About Us
            </Link>
          </div>
          <div className='grid grid-cols-2 gap-4'>
            <img 
              src='https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80'
              alt='Restaurant interior'
              className='w-full h-64 object-cover'
            />
            <img 
              src='https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80'
              alt='Chef preparing food'
              className='w-full h-64 object-cover mt-8'
            />
          </div>
        </div>
      </div>
    </section>
  )
}
