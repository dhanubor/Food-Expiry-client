import React, { useState, useMemo } from 'react'
import { useLoaderData } from 'react-router'

const Expiring = () => {
  const expiringSoon = useLoaderData() // array of food items

  // স্টেট: সার্চ টার্ম এবং ক্যাটাগরি ফিল্টার
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  // ইউনিক ক্যাটাগরি সংগ্রহ
  const categories = useMemo(() => {
    const cats = expiringSoon.map((item) => item.category)
    return ['All', ...new Set(cats)]
  }, [expiringSoon])

  // ফিল্টারড ডেটা: সার্চ ও ক্যাটাগরি অনুযায়ী
  const filteredData = useMemo(() => {
    return expiringSoon.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory

      const matchesSearch = item.foodTitle
        .toLowerCase()
        .includes(searchTerm.toLowerCase())

      return matchesCategory && matchesSearch
    })
  }, [expiringSoon, searchTerm, selectedCategory])

  return (
    <div className='max-w-7xl mx-auto p-4'>
      <h1 className='text-3xl font-semibold mb-6 text-center'>
        Expiring Soon Foods
      </h1>

      {/* Search & Category Filter */}
      <div className='flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4'>
        {/* সার্চ বার */}
        <input
          type='text'
          placeholder='Search food title...'
          className='border border-gray-300 rounded-md px-4 py-2 flex-grow focus:outline-none focus:ring-2 focus:ring-green-500'
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        {/* ক্যাটাগরি ড্রপডাউন */}
        <select
          className='border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500'
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* ফুড আইটেম গ্রিড */}
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6'>
        {filteredData.length > 0 ? (
          filteredData.map((item) => (
            <div
              key={item._id}
              className='border rounded-lg shadow hover:shadow-lg transition p-4 bg-white'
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
                <span className='text-green-600'>{item.category}</span>
              </p>
              <p className='text-sm mb-1'>
                Quantity: <span className='font-semibold'>{item.quantity}</span>
              </p>
              <p className='text-sm text-red-600 font-semibold'>
                Expiry Date: {new Date(item.expiryDate).toLocaleDateString()}
              </p>
            </div>
          ))
        ) : (
          <p className='col-span-full text-center text-gray-500'>
            No expiring foods found.
          </p>
        )}
      </div>
    </div>
  )
}

export default Expiring
