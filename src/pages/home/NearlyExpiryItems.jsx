import React, { useEffect, useState } from 'react'
import { Link } from 'react-router'
import FoodCard from './FoodCard'
import { ArrowRight } from 'lucide-react'

const NearlyExpiryItems = ({ foodsPromise }) => {
  const [foods, setFoods] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    foodsPromise
      .then((data) => {
        setFoods(data)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [foodsPromise])

  const displayFoods = foods.slice(0, 8)
  const hasMoreItems = foods.length > 8

  return (
    <div className='container mx-auto px-4  '>
      {/* Heading */}
      <div className='my-12 sm:my-16 text-center'>
        <h1 className='font-bold text-3xl sm:text-4xl text-black'>
          Featured Food Categories
        </h1>
        <h3 className='font-medium mt-4 text-lg sm:text-2xl text-black max-w-2xl mx-auto'>
          Manage different types of food with specialized tracking for optimal
          freshness
        </h3>
      </div>

      {/* Food Cards Grid */}
      {loading ? (
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6'>
          {Array.from({ length: 8 }).map((_, idx) => (
            <div
              key={idx}
              className='h-64 bg-gray-200 animate-pulse rounded-xl'
            ></div>
          ))}
        </div>
      ) : (
        <div className='grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6'>
          {displayFoods.map((food) => (
            <FoodCard key={food._id} food={food} />
          ))}
        </div>
      )}

      {/* View More Button */}
      {hasMoreItems && !loading && (
        <div className='text-center my-14 '>
          <Link to='/fridge' aria-label='View all nearly expiry items'>
            <button className='bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-semibold py-3 px-6 sm:px-8 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 mx-auto text-sm sm:text-base'>
              <span>View All Nearly Expiry Items</span>
              <ArrowRight className='w-4 h-4 sm:w-5 sm:h-5' />
            </button>
          </Link>
        </div>
      )}
    </div>
  )
}

export default NearlyExpiryItems
