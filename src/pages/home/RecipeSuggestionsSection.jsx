import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Clock, ChefHat, BookOpen } from 'lucide-react'

const recipes = [
  {
    id: 1,
    title: 'Banana Bread',
    description: 'Perfect for overripe bananas',
    image:
      'https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?w=300&h=200&fit=crop',
    ingredients: ['Overripe Bananas', 'Flour', 'Sugar', 'Eggs'],
    time: '45 mins',
  },
  {
    id: 2,
    title: 'Vegetable Soup',
    description: 'Use up wilting vegetables',
    image:
      'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=300&h=200&fit=crop',
    ingredients: ['Mixed Vegetables', 'Broth', 'Herbs', 'Onions'],
    time: '30 mins',
  },
  {
    id: 3,
    title: 'Fruit Smoothie',
    description: 'Blend soft fruits into delicious drinks',
    image:
      'https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=300&h=200&fit=crop',
    ingredients: ['Soft Fruits', 'Yogurt', 'Honey', 'Ice'],
    time: '5 mins',
  },
]

const RecipeSuggestionsSection = () => {
  const [selectedRecipe, setSelectedRecipe] = useState(null)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        damping: 20,
      },
    },
    hover: {
      y: -10,
      transition: {
        type: 'spring',
        damping: 15,
      },
    },
  }

  return (
    <section className='py-16 bg-gradient-to-br from-orange-50 to-yellow-50'>
      <div className='container mx-auto px-4'>
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className='text-center mb-12'
        >
          <div className='flex items-center justify-center mb-4'>
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
            >
              <ChefHat className='w-12 h-12 text-orange-500 mr-3' />
            </motion.div>
            <h2 className='text-4xl font-bold text-gray-800'>
              Recipe Suggestions
            </h2>
          </div>
          <p className='text-lg text-gray-600 max-w-2xl mx-auto'>
            Transform your expiring ingredients into delicious meals with these
            smart recipe suggestions
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial='hidden'
          animate='visible'
          className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'
        >
          {recipes.map((recipe) => (
            <motion.div
              key={recipe.id}
              variants={cardVariants}
              whileHover='hover'
              className='bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer'
              onClick={() => setSelectedRecipe(recipe)}
            >
              <div className='relative'>
                <img
                  src={recipe.image}
                  alt={recipe.title}
                  className='w-full h-48 object-cover'
                />
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3, type: 'spring' }}
                  className='absolute top-3 right-3 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center'
                >
                  <Clock className='w-4 h-4 mr-1' />
                  {recipe.time}
                </motion.div>
              </div>

              <div className='p-6'>
                <h3 className='text-xl font-semibold text-gray-800 mb-2'>
                  {recipe.title}
                </h3>
                <p className='text-gray-600 mb-4'>{recipe.description}</p>

                <div className='mb-4'>
                  <h4 className='font-medium text-gray-700 mb-2'>
                    Key Ingredients:
                  </h4>
                  <div className='flex flex-wrap gap-2'>
                    {recipe.ingredients.map((ingredient, index) => (
                      <motion.span
                        key={index}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.5 + index * 0.1 }}
                        className='bg-orange-100 text-orange-700 px-2 py-1 rounded-full text-xs'
                      >
                        {ingredient}
                      </motion.span>
                    ))}
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className='w-full bg-orange-500 hover:bg-orange-600 text-white py-2 px-4 rounded-lg font-medium transition-colors flex items-center justify-center'
                >
                  <BookOpen className='w-4 h-4 mr-2' />
                  View Recipe
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Recipe Modal */}
        <AnimatePresence>
          {selectedRecipe && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50'
              onClick={() => setSelectedRecipe(null)}
            >
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.5, opacity: 0 }}
                transition={{ type: 'spring', damping: 20 }}
                className='bg-white rounded-2xl p-8 max-w-lg w-full'
                onClick={(e) => e.stopPropagation()}
              >
                <h3 className='text-2xl font-bold text-gray-800 mb-4'>
                  {selectedRecipe.title}
                </h3>
                <img
                  src={selectedRecipe.image}
                  alt={selectedRecipe.title}
                  className='w-full h-48 object-cover rounded-lg mb-4'
                />
                <p className='text-gray-600 mb-4'>
                  {selectedRecipe.description}
                </p>
                <div className='mb-6'>
                  <h4 className='font-semibold mb-2'>Ingredients:</h4>
                  <ul className='list-disc list-inside text-gray-600'>
                    {selectedRecipe.ingredients.map((ingredient, index) => (
                      <li key={index}>{ingredient}</li>
                    ))}
                  </ul>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedRecipe(null)}
                  className='w-full bg-orange-500 hover:bg-orange-600 text-white py-2 px-4 rounded-lg font-medium transition-colors'
                >
                  Close
                </motion.button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}

export default RecipeSuggestionsSection
