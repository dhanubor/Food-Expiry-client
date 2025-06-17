import React, { useEffect, useState } from 'react'
import { Link } from 'react-router'
import FoodCard from './FoodCard'
import { ArrowRight } from 'lucide-react'

const NearlyExpiryItems = ({ foodsPromise }) => {
  const [foods, setFoods] = useState([])

  useEffect(() => {
    foodsPromise.then((data) => {
      setFoods(data)
    })
  }, [foodsPromise])

  // Show only first 6 items
  const displayFoods = foods.slice(0, 6)
  const hasMoreItems = foods.length > 6

  return (
    <div className='container mx-auto px-4'>
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6'>
        {displayFoods.map((food) => (
          <FoodCard key={food._id} food={food}></FoodCard>
        ))}
      </div>

      {/* View More Button - Navigate to route */}
      {hasMoreItems && (
        <div className='text-center mt-6'>
          <Link to='/fridge'>
            <button className='bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 px-6 sm:px-8 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 mx-auto text-sm sm:text-base'>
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
