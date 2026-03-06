import Hero from '@/components/home/Hero'
import FeaturedDishes from '@/components/home/FeaturedDishes'
import HomeAbout from '@/components/home/HomeAbout'
import Testimonials from '@/components/home/Testimonials'

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedDishes />
      <HomeAbout />
      <Testimonials />
    </>
  )
}