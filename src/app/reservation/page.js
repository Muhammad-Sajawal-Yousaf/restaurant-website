'use client'

import { useState } from 'react'
import SectionTitle from '@/components/ui/SectionTitle'

export default function ReservationPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    occasion: '',
    specialRequests: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setSubmitMessage('Reservation request sent! We\'ll confirm shortly.')
    setIsSubmitting(false)
    
    setTimeout(() => setSubmitMessage(''), 5000)
  }

  return (
    <div className="pt-20 bg-black-900">
      {/* Hero Section */}
      <section className="relative h-[40vh] flex items-center justify-center">
        <div className="absolute inset-0 bg-black/70 z-10"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ 
            backgroundImage: "url('https://images.unsplash.com/photo-1512604710982-6f7b4b3e4b0b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80')"
          }}
        ></div>
        <div className="relative z-20 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gold mb-4">Make a Reservation</h1>
          <p className="text-xl text-gray-300">Secure your table for an unforgettable experience</p>
        </div>
      </section>

      {/* Reservation Form */}
      <section className="py-16">
        <div className="container-custom max-w-3xl">
          <div className="bg-black-800 border border-gray-800 p-8">
            <SectionTitle>Reserve Your Table</SectionTitle>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-gold mb-2">Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-black border border-gray-700 text-white focus:border-gold focus:outline-none transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-gold mb-2">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-black border border-gray-700 text-white focus:border-gold focus:outline-none transition-colors"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="phone" className="block text-gold mb-2">Phone *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-black border border-gray-700 text-white focus:border-gold focus:outline-none transition-colors"
                  placeholder="(555) 123-4567"
                />
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <label htmlFor="date" className="block text-gold mb-2">Date *</label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-4 py-3 bg-black border border-gray-700 text-white focus:border-gold focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="time" className="block text-gold mb-2">Time *</label>
                  <select
                    id="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-black border border-gray-700 text-white focus:border-gold focus:outline-none transition-colors"
                  >
                    <option value="">Select time</option>
                    <option value="17:00">5:00 PM</option>
                    <option value="18:00">6:00 PM</option>
                    <option value="19:00">7:00 PM</option>
                    <option value="20:00">8:00 PM</option>
                    <option value="21:00">9:00 PM</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="guests" className="block text-gold mb-2">Guests *</label>
                  <select
                    id="guests"
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-black border border-gray-700 text-white focus:border-gold focus:outline-none transition-colors"
                  >
                    {[1,2,3,4,5,6,7,8].map(num => (
                      <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="occasion" className="block text-gold mb-2">Occasion</label>
                <select
                  id="occasion"
                  name="occasion"
                  value={formData.occasion}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-black border border-gray-700 text-white focus:border-gold focus:outline-none transition-colors"
                >
                  <option value="">Select occasion (optional)</option>
                  <option value="birthday">Birthday</option>
                  <option value="anniversary">Anniversary</option>
                  <option value="date">Date Night</option>
                  <option value="business">Business Dinner</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="specialRequests" className="block text-gold mb-2">Special Requests</label>
                <textarea
                  id="specialRequests"
                  name="specialRequests"
                  value={formData.specialRequests}
                  onChange={handleChange}
                  rows="4"
                  className="w-full px-4 py-3 bg-black border border-gray-700 text-white focus:border-gold focus:outline-none transition-colors resize-none"
                  placeholder="Dietary restrictions, allergies, or special occasions..."
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full"
              >
                {isSubmitting ? 'Processing...' : 'Request Reservation'}
              </button>

              {submitMessage && (
                <p className="text-gold text-center">{submitMessage}</p>
              )}
            </form>

            <p className="text-sm text-gray-500 mt-4 text-center">
              * We'll confirm your reservation within 2 hours during business hours
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}