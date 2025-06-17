import React, { useState, useEffect } from 'react'
import {
  Search,
  Filter,
  Package,
  AlertCircle,
  Refrigerator,
  TrendingUp,
  Clock,
  Grid3X3,
  List,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from 'lucide-react'
import { Link, useLoaderData } from 'react-router'
import FoodCard from '../home/FoodCard'
// Import your FoodCard component

const FridgePage = () => {
  const [foods, setFoods] = useState([])
  const [filteredFoods, setFilteredFoods] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [viewMode, setViewMode] = useState('grid')
  const itemsPerPage = 9

  const mockFoodData = useLoaderData()

  const categories = [
    { name: 'All', color: 'bg-gray-100 text-gray-800', icon: '🗂️' },
    { name: 'Dairy', color: 'bg-blue-100 text-blue-800', icon: '🥛' },
    { name: 'Meat', color: 'bg-red-100 text-red-800', icon: '🥩' },
    { name: 'Vegetables', color: 'bg-green-100 text-green-800', icon: '🥬' },
    { name: 'Snacks', color: 'bg-purple-100 text-purple-800', icon: '🍿' },
    { name: 'Fruits', color: 'bg-yellow-100 text-yellow-800', icon: '🍎' },
    { name: 'Beverages', color: 'bg-cyan-100 text-cyan-800', icon: '🥤' },
  ]

  useEffect(() => {
    const fetchFoods = async () => {
      setLoading(true)
      setTimeout(() => {
        setFoods(mockFoodData)
        setFilteredFoods(mockFoodData)
        setLoading(false)
      }, 1000)
    }

    fetchFoods()
  }, [])

  useEffect(() => {
    let filtered = foods

    if (searchTerm) {
      filtered = filtered.filter(
        (food) =>
          food.foodTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
          food.category.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (selectedCategory && selectedCategory !== 'All') {
      filtered = filtered.filter((food) => food.category === selectedCategory)
    }

    setFilteredFoods(filtered)
    setCurrentPage(1)
  }, [searchTerm, selectedCategory, foods])

  // Statistics
  const totalItems = foods.length
  const expiredItems = foods.filter(
    (food) => new Date(food.expiryDate) < new Date()
  ).length
  const nearlyExpiredItems = foods.filter((food) => {
    const daysUntilExpiry = Math.ceil(
      (new Date(food.expiryDate) - new Date()) / (1000 * 60 * 60 * 24)
    )
    return daysUntilExpiry <= 5 && daysUntilExpiry >= 0
  }).length

  // Pagination logic
  const indexOfLastItem = currentPage * itemsPerPage
  const indexOfFirstItem = indexOfLastItem - itemsPerPage
  const currentItems = filteredFoods.slice(indexOfFirstItem, indexOfLastItem)
  const totalPages = Math.ceil(filteredFoods.length / itemsPerPage)

  const paginate = (pageNumber) => setCurrentPage(pageNumber)

  if (loading) {
    return (
      <div className='min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center'>
        <div className='flex flex-col items-center space-y-4'>
          <div className='animate-spin rounded-full h-16 w-16 border-4 border-blue-200 border-t-blue-600'></div>
          <p className='text-gray-600 font-medium'>Loading your fridge...</p>
        </div>
      </div>
    )
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50'>
      {/* Header Section */}
      <div className='bg-white shadow-xl border-b border-gray-100'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12'>
          {/* Title Section */}
          <div className='text-center mb-10'>
            <div className='flex items-center justify-center gap-4 mb-6'>
              <div className='p-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl shadow-lg'>
                <Refrigerator className='w-10 h-10 text-white' />
              </div>
              <h1 className='text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent'>
                My Smart Fridge
              </h1>
            </div>
            <p className='text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed'>
              Keep track of all your food items with intelligent expiry tracking
            </p>
          </div>

          {/* Statistics Cards */}
          <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mb-10'>
            <div className='bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl p-6 text-white shadow-lg'>
              <div className='flex items-center justify-between'>
                <div>
                  <p className='text-blue-100 text-sm'>Total Items</p>
                  <p className='text-3xl font-bold'>{totalItems}</p>
                </div>
                <Package className='w-8 h-8 text-blue-200' />
              </div>
            </div>

            <div className='bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-6 text-white shadow-lg'>
              <div className='flex items-center justify-between'>
                <div>
                  <p className='text-orange-100 text-sm'>Expiring Soon</p>
                  <p className='text-3xl font-bold'>{nearlyExpiredItems}</p>
                </div>
                <Clock className='w-8 h-8 text-orange-200' />
              </div>
            </div>

            <div className='bg-gradient-to-r from-red-500 to-pink-500 rounded-2xl p-6 text-white shadow-lg'>
              <div className='flex items-center justify-between'>
                <div>
                  <p className='text-red-100 text-sm'>Expired</p>
                  <p className='text-3xl font-bold'>{expiredItems}</p>
                </div>
                <AlertCircle className='w-8 h-8 text-red-200' />
              </div>
            </div>
          </div>

          {/* Search and Filter Section */}
          <div className='bg-gray-50 rounded-2xl p-6 shadow-inner'>
            <div className='flex flex-col lg:flex-row gap-6'>
              {/* Search Bar */}
              <div className='flex-1 relative'>
                <Search className='absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5' />
                <input
                  type='text'
                  placeholder='Search by food name or category...'
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className='w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl text-gray-800 focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all duration-300 bg-white shadow-sm placeholder-gray-400'
                />
              </div>

              {/* View Mode Toggle */}
              <div className='flex items-center bg-white rounded-xl p-1 shadow-sm border-2 border-gray-200'>
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-3 rounded-lg transition-all duration-200 ${
                    viewMode === 'grid'
                      ? 'bg-blue-500 text-white shadow-md'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <Grid3X3 className='w-5 h-5' />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-3 rounded-lg transition-all duration-200 ${
                    viewMode === 'list'
                      ? 'bg-blue-500 text-white shadow-md'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <List className='w-5 h-5' />
                </button>
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className='flex flex-wrap gap-3 mt-6'>
              {categories.map((category) => (
                <button
                  key={category.name}
                  onClick={() =>
                    setSelectedCategory(
                      category.name === 'All' ? '' : category.name
                    )
                  }
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
                    selectedCategory === category.name ||
                    (selectedCategory === '' && category.name === 'All')
                      ? 'bg-blue-500 text-white shadow-lg transform scale-105'
                      : `${category.color} hover:shadow-md hover:scale-105`
                  }`}
                >
                  <span>{category.icon}</span>
                  <span>{category.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Results Info */}
          <div className='flex items-center justify-between mt-8'>
            <div className='flex items-center gap-2'>
              <Sparkles className='w-5 h-5 text-blue-500' />
              <p className='text-gray-600 font-medium'>
                Showing{' '}
                <span className='font-bold text-blue-600'>
                  {currentItems.length}
                </span>{' '}
                of{' '}
                <span className='font-bold text-blue-600'>
                  {filteredFoods.length}
                </span>{' '}
                food items
              </p>
            </div>

            {(searchTerm || selectedCategory) && (
              <button
                onClick={() => {
                  setSearchTerm('')
                  setSelectedCategory('')
                }}
                className='text-blue-600 hover:text-blue-800 font-medium transition-colors duration-200'
              >
                Clear filters
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Food Items Section */}
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12'>
        {currentItems.length === 0 ? (
          <div className='text-center py-20'>
            <div className='mb-8'>
              <div className='mx-auto w-32 h-32 bg-gradient-to-r from-gray-200 to-gray-300 rounded-full flex items-center justify-center mb-6'>
                <Package className='w-16 h-16 text-gray-400' />
              </div>
              <h3 className='text-3xl font-bold text-gray-800 mb-4'>
                {searchTerm || selectedCategory
                  ? 'No items found'
                  : 'Your fridge is empty'}
              </h3>
              <p className='text-lg text-gray-600 max-w-md mx-auto mb-8'>
                {searchTerm || selectedCategory
                  ? 'Try adjusting your search or filter criteria'
                  : 'Start adding food items to your smart fridge!'}
              </p>

              {!searchTerm && !selectedCategory && (
                <Link to='/add-food' className='inline-block'>
                  <button className='bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-4 px-8 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl'>
                    Add Your First Item
                  </button>
                </Link>
              )}
            </div>
          </div>
        ) : (
          <>
            <div
              className={`grid gap-8 mb-12 ${
                viewMode === 'grid'
                  ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
                  : 'grid-cols-1 max-w-4xl mx-auto'
              }`}
            >
              {currentItems.map((food) => (
                <div
                  key={food._id}
                  className='transform transition-all duration-300 hover:scale-105'
                >
                  <FoodCard food={food} />
                </div>
              ))}
            </div>

            {/* Enhanced Pagination */}
            {totalPages > 1 && (
              <div className='flex justify-center items-center space-x-2'>
                <button
                  onClick={() => paginate(currentPage - 1)}
                  disabled={currentPage === 1}
                  className='flex items-center gap-2 px-4 py-3 rounded-xl bg-white border-2 border-gray-200 text-gray-600 hover:bg-gray-50 hover:border-blue-300 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-sm'
                >
                  <ChevronLeft className='w-4 h-4' />
                  <span>Previous</span>
                </button>

                <div className='flex space-x-1'>
                  {[...Array(totalPages)].map((_, index) => (
                    <button
                      key={index + 1}
                      onClick={() => paginate(index + 1)}
                      className={`w-12 h-12 rounded-xl font-semibold transition-all duration-200 ${
                        currentPage === index + 1
                          ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg transform scale-110'
                          : 'bg-white border-2 border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-blue-300 shadow-sm'
                      }`}
                    >
                      {index + 1}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => paginate(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className='flex items-center gap-2 px-4 py-3 rounded-xl bg-white border-2 border-gray-200 text-gray-600 hover:bg-gray-50 hover:border-blue-300 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-sm'
                >
                  <span>Next</span>
                  <ChevronRight className='w-4 h-4' />
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default FridgePage
