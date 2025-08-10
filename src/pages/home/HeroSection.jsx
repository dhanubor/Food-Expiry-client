import React from 'react'
import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'

const HeroSection = () => {
  return (
    <section className='relative w-full bg-gray-50 overflow-hidden'>
      {/* Background Image */}
      <div
        className='absolute inset-0 bg-cover bg-center'
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1974&q=80')",
          filter: 'brightness(0.7)',
        }}
      ></div>

      {/* Overlay */}
      <div className='absolute inset-0 bg-gradient-to-r from-black/50 to-black/20'></div>

      {/* Content */}
      <div className='relative z-10 max-w-7xl mx-auto px-6 py-20 md:py-32 grid md:grid-cols-2 gap-8 items-center'>
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className='text-white'
        >
          <span className='inline-block px-3 py-1 mb-4 text-sm rounded-full bg-white/20 backdrop-blur-sm'>
            Save up to 40% on groceries
          </span>
          <h1 className='text-4xl md:text-6xl font-bold leading-tight mb-4'>
            Track Your Food Expiry & Reduce Waste
          </h1>
          <p className='text-lg text-gray-200 mb-8 max-w-md'>
            Keep track of your food items and get smart reminders before they
            expire. Save money and contribute to a sustainable future.
          </p>
          <div className='flex flex-wrap gap-4'>
            <button className='px-6 py-3 rounded-full bg-green-500 hover:bg-green-600 text-white font-semibold flex items-center gap-2 transition'>
              Get Started <ChevronRight size={18} />
            </button>
            <button className='px-6 py-3 rounded-full bg-white/20 hover:bg-white/30 text-white font-semibold transition'>
              Learn More
            </button>
          </div>
        </motion.div>

        {/* Image / Illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className='hidden md:block'
        >
          <img
            src='https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=800&q=80'
            alt='Food Storage'
            className='rounded-2xl shadow-lg border border-white/20'
          />
        </motion.div>
      </div>
    </section>
  )
}

export default HeroSection
