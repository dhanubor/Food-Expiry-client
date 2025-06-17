import { Package, Plus, User } from 'lucide-react'
import React, { use } from 'react'
import { AuthContext } from './../../context/AuthOcntext'

const AddFood = () => {
  const { user } = use(AuthContext)

  // Get current user from context
  const currentUser = user || {
    email: 'user@example.com',
    displayName: 'Guest User',
  }
  return (
    <div>
      <section className='container mx-auto'>
        {/* Header */}
        <div className='text-center mb-8'>
          <div className='inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-full mb-4'>
            <Plus className='h-8 w-8 text-white' />
          </div>
          <h1 className='text-3xl font-bold my-2'>Add New Food Item</h1>
          <p>Keep track of your food inventory and reduce waste</p>
        </div>
        {/* User Info */}
        <div className='bg-white rounded-lg shadow-sm p-4 mb-6'>
          <div className='flex items-center gap-3'>
            <User className='h-5 w-5 text-gray-500' />
            <span className='text-gray-700'>Adding as: </span>
            <span className='font-medium text-gray-900'>
              {currentUser.email}
            </span>
          </div>
        </div>
        <form className='bg-white rounded-2xl shadow-xl overflow-hidden'>
          <div className='bg-gradient-to-r from-green-500 to-blue-500 px-6 py-4'>
            <h2 className='text-xl font-semibold text-white'>Food Details</h2>
          </div>
          <div className='my-3'>
            <label className='block text-sm font-medium text-gray-700 mb-2'>
              <Package className='inline h-4 w-4 mr-1' />
              Food Title
            </label>
            <input
              type='text'
              name='foodTitle'
              id=''
              placeholder='e.g., Fresh Milk, Chicken Breast'
              className={`w-full text-black px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 `}
            />
          </div>
        </form>
      </section>
    </div>
  )
}

export default AddFood
