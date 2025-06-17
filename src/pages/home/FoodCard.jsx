import React from 'react'
import { Link } from 'react-router'
import { Clock, Calendar, Package, ArrowRight, Eye } from 'lucide-react'

const FoodCard = ({ food }) => {
  const {
    foodTitle,
    foodImage,
    category,
    quantity,
    expiryDate,
    description,
    addedDate,
    _id,
  } = food

  // Calculate days until expiry
  const today = new Date()
  const expiry = new Date(expiryDate)
  const daysUntilExpiry = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24))

  // Determine expiry status with enhanced styling
  const getExpiryStatus = () => {
    if (daysUntilExpiry < 0)
      return {
        text: 'Expired',
        color: 'bg-gradient-to-r from-red-500 to-red-600 text-white',
        textColor: 'text-red-600',
        bgColor: 'bg-red-50',
        borderColor: 'border-red-200',
      }
    if (daysUntilExpiry <= 3)
      return {
        text: 'Expires Soon',
        color: 'bg-gradient-to-r from-orange-500 to-orange-600 text-white',
        textColor: 'text-orange-600',
        bgColor: 'bg-orange-50',
        borderColor: 'border-orange-200',
      }
    return {
      text: 'Fresh',
      color: 'bg-gradient-to-r from-green-500 to-green-600 text-white',
      textColor: 'text-green-600',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
    }
  }

  const expiryStatus = getExpiryStatus()

  // Get category color
  const getCategoryColor = (category) => {
    const colors = {
      Dairy: 'bg-blue-100 text-blue-800',
      Meat: 'bg-red-100 text-red-800',
      Vegetables: 'bg-green-100 text-green-800',
      Snacks: 'bg-purple-100 text-purple-800',
      Fruits: 'bg-yellow-100 text-yellow-800',
      Beverages: 'bg-cyan-100 text-cyan-800',
    }
    return colors[category] || 'bg-gray-100 text-gray-800'
  }

  return (
    <div className='group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 overflow-hidden'>
      {/* Food Image with Overlay */}
      <div className='relative overflow-hidden'>
        <img
          src={foodImage}
          alt={foodTitle}
          className='w-full h-56 object-cover transition-transform duration-700 group-hover:scale-110'
        />

        {/* Gradient Overlay */}
        <div className='absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300'></div>

        {/* Expiry Status Badge */}
        <div
          className={`absolute top-4 right-4 px-3 py-1.5 rounded-full text-xs font-bold shadow-lg ${expiryStatus.color} backdrop-blur-sm`}
        >
          {expiryStatus.text}
        </div>

        {/* Category Badge */}
        <div
          className={`absolute top-4 left-4 px-3 py-1.5 rounded-full text-xs font-semibold ${getCategoryColor(
            category
          )} backdrop-blur-sm shadow-lg`}
        >
          {category}
        </div>
      </div>

      {/* Card Content */}
      <div className='p-6'>
        {/* Title */}
        <h3 className='text-xl font-bold text-gray-900 mb-2 line-clamp-1 group-hover:text-blue-600 transition-colors duration-300'>
          {foodTitle}
        </h3>

        {/* Description */}
        <p className='text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed'>
          {description}
        </p>

        {/* Details Grid */}
        <div className='space-y-3 mb-6'>
          {/* Quantity */}
          <div className='flex items-center justify-between'>
            <div className='flex items-center gap-2'>
              <Package className='w-4 h-4 text-blue-500' />
              <span className='text-sm text-gray-500'>Quantity</span>
            </div>
            <span className='font-semibold text-gray-900'>{quantity}</span>
          </div>

          {/* Expiry Date */}
          <div className='flex items-center justify-between'>
            <div className='flex items-center gap-2'>
              <Clock className='w-4 h-4 text-orange-500' />
              <span className='text-sm text-gray-500'>Expires</span>
            </div>
            <span className='font-semibold text-gray-900'>
              {new Date(expiryDate).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })}
            </span>
          </div>

          {/* Added Date */}
          <div className='flex items-center justify-between'>
            <div className='flex items-center gap-2'>
              <Calendar className='w-4 h-4 text-green-500' />
              <span className='text-sm text-gray-500'>Added</span>
            </div>
            <span className='font-semibold text-gray-900'>
              {new Date(addedDate).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
              })}
            </span>
          </div>
        </div>

        {/* Days until expiry with enhanced styling */}
        <div
          className={`mb-6 p-4 rounded-xl ${expiryStatus.bgColor} ${expiryStatus.borderColor} border-2`}
        >
          <div className='text-center'>
            <p className={`text-sm font-bold ${expiryStatus.textColor}`}>
              {daysUntilExpiry < 0
                ? `Expired ${Math.abs(daysUntilExpiry)} days ago`
                : daysUntilExpiry === 0
                ? 'Expires Today!'
                : `${daysUntilExpiry} days remaining`}
            </p>
          </div>
        </div>

        {/* Action Button */}
        <Link to={`/food/${_id}`} className='block'>
          <button className='w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 group'>
            <Eye className='w-4 h-4' />
            <span>See Details</span>
            <ArrowRight className='w-4 h-4 transition-transform duration-300 group-hover:translate-x-1' />
          </button>
        </Link>
      </div>

      {/* Subtle glow effect */}
      <div className='absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-400/5 to-purple-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none'></div>
    </div>
  )
}

export default FoodCard
