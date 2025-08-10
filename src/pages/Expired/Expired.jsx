import React from 'react'
import { useLoaderData } from 'react-router'

const Expired = () => {
  const expiredFood = useLoaderData() // array of expired food items

  return (
    <div className='max-w-7xl mx-auto p-4'>
      <h1 className='text-3xl font-bold mb-6 text-center text-red-600'>
        Expired Foods
      </h1>

      {expiredFood.length === 0 ? (
        <p className='text-center text-gray-600'>No expired foods found.</p>
      ) : (
        <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6'>
          {expiredFood.map((item) => (
            <div
              key={item._id}
              className='border rounded-md shadow p-4 bg-white hover:shadow-lg transition'
            >
              <img
                src={item.foodImage}
                alt={item.foodTitle}
                className='w-full h-40 object-cover rounded-md mb-3'
              />
              <h2 className='text-xl font-semibold mb-1'>{item.foodTitle}</h2>
              <p className='text-sm text-gray-600 mb-1'>{item.description}</p>
              <p className='text-sm font-medium mb-1'>
                Category:{' '}
                <span className='text-indigo-600'>{item.category}</span>
              </p>
              <p className='text-sm text-red-700 font-semibold'>
                Expired On: {new Date(item.expiryDate).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Expired
