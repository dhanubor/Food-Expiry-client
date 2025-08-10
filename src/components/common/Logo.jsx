import { Apple } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router'

const Logo = () => {
  return (
    <div>
      {/* Logo */}
      <Link
        to='/'
        className='flex items-center gap-2 hover:opacity-80 transition-opacity'
      >
        <Apple className='h-8 w-8 text-green-600' />
        <span className='text-xl font-bold text-gray-800 hidden sm:block'>
          FoodTracker
        </span>
        <span className='text-lg font-bold text-gray-800 sm:hidden'>FT</span>
      </Link>
    </div>
  )
}

export default Logo
