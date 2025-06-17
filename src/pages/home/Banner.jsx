import React, { useState, useEffect } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Shield,
  Heart,
  Play,
  Pause,
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const Banner = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const [progress, setProgress] = useState(0)

  // Banner slides data
  const slides = [
    {
      id: 1,
      image:
        'https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80',
      title: 'Track Your Food Expiry',
      subtitle: 'Never Let Food Go to Waste Again',
      description:
        'Keep track of all your food items and get notified before they expire. Save money and reduce food waste with our smart tracking system.',
      buttonText: 'Get Started Today',
      icon: <Clock className='w-8 h-8' />,
      gradient: 'from-blue-600 to-purple-600',
      stats: 'Save up to 40% on grocery bills',
    },
    {
      id: 2,
      image:
        'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
      title: 'Smart Food Management',
      subtitle: 'Organize Your Kitchen Like a Pro',
      description:
        'Efficiently manage your food inventory with our intuitive interface. Add, update, and monitor all your food items in one place.',
      buttonText: 'Explore Features',
      icon: <Shield className='w-8 h-8' />,
      gradient: 'from-green-600 to-teal-600',
      stats: 'Join 50,000+ happy users',
    },
    {
      id: 3,
      image:
        'https://images.unsplash.com/photo-1498837167922-ddd27525d352?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
      title: 'Reduce Food Waste',
      subtitle: 'Make a Positive Impact',
      description:
        'Join thousands of users who are making a difference by reducing food waste. Every saved meal counts towards a sustainable future.',
      buttonText: 'Start Your Journey',
      icon: <Heart className='w-8 h-8' />,
      gradient: 'from-red-500 to-pink-600',
      stats: 'Reduce waste by 60%',
    },
  ]

  const slideInterval = 5000 // 5 seconds

  // Auto slide functionality with progress
  useEffect(() => {
    if (!isPlaying) return

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setCurrentSlide((current) => (current + 1) % slides.length)
          return 0
        }
        return prev + 100 / (slideInterval / 100)
      })
    }, 100)

    return () => clearInterval(progressInterval)
  }, [isPlaying, slides.length])

  // Reset progress when slide changes manually
  useEffect(() => {
    setProgress(0)
  }, [currentSlide])

  // Navigate to next slide
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  // Navigate to previous slide
  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  // Go to specific slide
  const goToSlide = (index) => {
    setCurrentSlide(index)
  }

  // Toggle play/pause
  const togglePlayPause = () => {
    setIsPlaying(!isPlaying)
  }

  // Animation variants
  // const slideVariants = {
  //   enter: (direction) => ({
  //     x: direction > 0 ? 1000 : -1000,
  //     opacity: 0
  //   }),
  //   center: {
  //     zIndex: 1,
  //     x: 0,
  //     opacity: 1
  //   },
  //   exit: (direction) => ({
  //     zIndex: 0,
  //     x: direction < 0 ? 1000 : -1000,
  //     opacity: 0
  //   })
  // }

  const contentVariants = {
    hidden: {
      opacity: 0,
      y: 50,
      scale: 0.9,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  const iconVariants = {
    hidden: { scale: 0, rotate: -180 },
    visible: {
      scale: 1,
      rotate: 0,
      transition: {
        type: 'spring',
        stiffness: 260,
        damping: 20,
      },
    },
  }

  return (
    <div className='relative w-full h-[500px] md:h-[600px] lg:h-[700px] overflow-hidden rounded-2xl shadow-2xl mx-4 my-8'>
      {/* Background with parallax effect */}
      <motion.div
        className='absolute inset-0'
        animate={{ scale: 1.1 }}
        transition={{ duration: 20, repeat: Infinity, repeatType: 'reverse' }}
      >
        <div
          className='w-full h-full bg-cover bg-center bg-no-repeat transition-all duration-1000'
          style={{
            backgroundImage: `url(${slides[currentSlide].image})`,
            filter: 'brightness(0.7) contrast(1.1)',
          }}
        />
      </motion.div>

      {/* Gradient Overlay */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${slides[currentSlide].gradient} opacity-70 transition-all duration-1000`}
      />

      {/* Additional Pattern Overlay */}
      <div
        className='absolute inset-0 opacity-10 '
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='m36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Main Content */}
      <div className='relative z-10 flex items-center justify-center h-full px-4'>
        <AnimatePresence mode='wait'>
          <motion.div
            key={currentSlide}
            className='text-center text-white max-w-5xl mx-auto'
            variants={contentVariants}
            initial='hidden'
            animate='visible'
            exit='hidden'
          >
            {/* Stats Badge */}
            <motion.div
              variants={itemVariants}
              className='inline-block mb-4 px-4 py-2 bg-white bg-opacity-20 backdrop-blur-sm rounded-full text-sm font-medium border border-white border-opacity-30'
            >
              ✨ {slides[currentSlide].stats}
            </motion.div>

            {/* Icon with Animation */}
            <motion.div
              variants={iconVariants}
              className='flex justify-center mb-6'
            >
              <div className='p-4 bg-white bg-opacity-20 backdrop-blur-sm rounded-full border border-white border-opacity-30'>
                {slides[currentSlide].icon}
              </div>
            </motion.div>

            {/* Title with Gradient Text */}
            <motion.h1
              variants={itemVariants}
              className='text-4xl md:text-5xl lg:text-7xl font-bold mb-4 leading-tight'
            >
              <span className='bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent'>
                {slides[currentSlide].title}
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.h2
              variants={itemVariants}
              className='text-xl md:text-2xl lg:text-3xl font-semibold mb-6 text-gray-100'
            >
              {slides[currentSlide].subtitle}
            </motion.h2>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className='text-base md:text-lg lg:text-xl mb-8 text-gray-200 max-w-3xl mx-auto leading-relaxed'
            >
              {slides[currentSlide].description}
            </motion.p>

            {/* CTA Button with Enhanced Styling */}
            <motion.button
              variants={itemVariants}
              className='group relative px-8 py-4 bg-white text-gray-800 rounded-full font-bold text-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:scale-105'
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className='relative z-10 flex items-center space-x-2'>
                <span>{slides[currentSlide].buttonText}</span>
                <ChevronRight className='w-5 h-5 group-hover:translate-x-1 transition-transform duration-300' />
              </span>
              <div
                className={`absolute inset-0 bg-gradient-to-r ${slides[currentSlide].gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
              />
            </motion.button>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Enhanced Navigation Controls */}
      <div className='absolute inset-x-4 top-1/2 transform -translate-y-1/2 flex justify-between pointer-events-none z-20'>
        <motion.button
          onClick={prevSlide}
          className='p-3 bg-white bg-opacity-20 backdrop-blur-sm hover:bg-opacity-30 text-white rounded-full transition-all duration-300 border border-white border-opacity-30 pointer-events-auto'
          whileHover={{ scale: 1.1, x: -5 }}
          whileTap={{ scale: 0.9 }}
          aria-label='Previous slide'
        >
          <ChevronLeft className='w-6 h-6' />
        </motion.button>

        <motion.button
          onClick={nextSlide}
          className='p-3 bg-white bg-opacity-20 backdrop-blur-sm hover:bg-opacity-30 text-white rounded-full transition-all duration-300 border border-white border-opacity-30 pointer-events-auto'
          whileHover={{ scale: 1.1, x: 5 }}
          whileTap={{ scale: 0.9 }}
          aria-label='Next slide'
        >
          <ChevronRight className='w-6 h-6' />
        </motion.button>
      </div>

      {/* Bottom Controls */}
      <div className='absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20'>
        <div className='flex items-center space-x-4 bg-white bg-opacity-20 backdrop-blur-sm rounded-full px-6 py-3 border border-white border-opacity-30'>
          {/* Play/Pause Button */}
          <motion.button
            onClick={togglePlayPause}
            className='p-2 hover:bg-white hover:bg-opacity-20 rounded-full transition-all duration-300'
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
          >
            {isPlaying ? (
              <Pause className='w-4 h-4 text-white' />
            ) : (
              <Play className='w-4 h-4 text-white' />
            )}
          </motion.button>

          {/* Slide Indicators */}
          <div className='flex space-x-2'>
            {slides.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => goToSlide(index)}
                className={`relative w-8 h-2 rounded-full transition-all duration-300 overflow-hidden ${
                  index === currentSlide
                    ? 'bg-white'
                    : 'bg-white bg-opacity-40 hover:bg-opacity-60'
                }`}
                whileHover={{ scale: 1.2 }}
                aria-label={`Go to slide ${index + 1}`}
              >
                {index === currentSlide && (
                  <motion.div
                    className='absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-50'
                    initial={{ x: '-100%' }}
                    animate={{ x: `${progress - 100}%` }}
                    transition={{ duration: 0.1 }}
                  />
                )}
              </motion.button>
            ))}
          </div>

          {/* Slide Counter */}
          <div className='text-white text-sm font-medium'>
            {currentSlide + 1} / {slides.length}
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className='absolute bottom-0 left-0 w-full h-1 bg-white bg-opacity-20 z-20'>
        <motion.div
          className='h-full bg-gradient-to-r from-white to-gray-200'
          style={{ width: `${progress}%` }}
          transition={{ duration: 0.1 }}
        />
      </div>
    </div>
  )
}

export default Banner
