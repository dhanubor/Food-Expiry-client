import React from 'react'
import { motion } from 'framer-motion'
import { AlertTriangle } from 'lucide-react'

// Mock data for demonstration
const mockExpiredFoods = [
  {
    id: 1,
    name: 'Organic Milk',
    image:
      'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=300&h=200&fit=crop',
    category: 'Dairy',
    quantity: '1 Liter',
    expiryDate: '2025-06-10',
    addedDate: '2025-06-01',
  },
  {
    id: 2,
    name: 'Whole Wheat Bread',
    image:
      'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=300&h=200&fit=crop',
    category: 'Bakery',
    quantity: '1 Loaf',
    expiryDate: '2025-06-08',
    addedDate: '2025-06-02',
  },
  {
    id: 3,
    name: 'Greek Yogurt',
    image:
      'https://images.unsplash.com/photo-1571212515416-68c4ba482813?w=300&h=200&fit=crop',
    category: 'Dairy',
    quantity: '500g',
    expiryDate: '2025-06-12',
    addedDate: '2025-06-05',
  },
  {
    id: 4,
    name: 'Fresh Spinach',
    image:
      'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=300&h=200&fit=crop',
    category: 'Vegetables',
    quantity: '200g',
    expiryDate: '2025-06-09',
    addedDate: '2025-06-03',
  },
  {
    id: 5,
    name: 'Chicken Breast',
    image:
      'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=300&h=200&fit=crop',
    category: 'Meat',
    quantity: '500g',
    expiryDate: '2025-06-11',
    addedDate: '2025-06-04',
  },
  {
    id: 6,
    name: 'Strawberries',
    image:
      'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=300&h=200&fit=crop',
    category: 'Fruits',
    quantity: '250g',
    expiryDate: '2025-06-07',
    addedDate: '2025-06-01',
  },
]

const ExpiredFoodSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const cardVariants = {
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
        type: 'spring',
        damping: 20,
        stiffness: 100,
      },
    },
    hover: {
      y: -8,
      scale: 1.02,
      transition: {
        type: 'spring',
        damping: 15,
        stiffness: 200,
      },
    },
  }

  const getDaysExpired = (expiryDate) => {
    const today = new Date()
    const expiry = new Date(expiryDate)
    const diffTime = today - expiry
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  return (
    <section className='py-16 bg-gradient-to-br from-red-50 to-orange-50'>
      <div className='container mx-auto px-4'>
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className='text-center mb-12'
        >
          <div className='flex items-center justify-center mb-4'>
            <motion.div
              animate={{ rotate: [0, -10, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            >
              <AlertTriangle className='w-12 h-12 text-red-500 mr-3' />
            </motion.div>
            <h2 className='text-4xl font-bold text-gray-800'>
              Expired Food Items
            </h2>
          </div>
          <p className='text-lg text-gray-600 max-w-2xl mx-auto'>
            Items that have passed their expiry date. Consider safe disposal or
            check if they're still usable.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial='hidden'
          animate='visible'
          className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
        >
          {mockExpiredFoods.map((food) => (
            <motion.div
              key={food.id}
              variants={cardVariants}
              whileHover='hover'
              className='bg-white rounded-xl shadow-lg overflow-hidden border-l-4 border-red-500'
            >
              <div className='relative'>
                <img
                  src={food.image}
                  alt={food.name}
                  className='w-full h-48 object-cover'
                />
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3, type: 'spring' }}
                  className='absolute top-3 right-3 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold'
                >
                  EXPIRED
                </motion.div>
              </div>

              <div className='p-6'>
                <h3 className='text-xl font-semibold text-gray-800 mb-2'>
                  {food.name}
                </h3>
                <div className='space-y-2 text-sm text-gray-600'>
                  <div className='flex justify-between'>
                    <span className='font-medium'>Category:</span>
                    <span className='bg-gray-100 px-2 py-1 rounded'>
                      {food.category}
                    </span>
                  </div>
                  <div className='flex justify-between'>
                    <span className='font-medium'>Quantity:</span>
                    <span>{food.quantity}</span>
                  </div>
                  <div className='flex justify-between'>
                    <span className='font-medium'>Expired:</span>
                    <span className='text-red-500 font-semibold'>
                      {getDaysExpired(food.expiryDate)} days ago
                    </span>
                  </div>
                  <div className='flex justify-between'>
                    <span className='font-medium'>Expiry Date:</span>
                    <span>
                      {new Date(food.expiryDate).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className='mt-4 w-full bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-lg font-medium transition-colors'
                >
                  See Details
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default ExpiredFoodSection
