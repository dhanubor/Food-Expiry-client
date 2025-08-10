import React from 'react'

const About = () => {
  return (
    <div className='bg-gray-50 py-16 px-6 lg:px-20'>
      <div className='max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center'>
        {/* Left Side - Image */}
        <div>
          <img
            src='https://via.placeholder.com/500x350'
            alt='About Us'
            className='rounded-2xl shadow-lg'
          />
        </div>

        {/* Right Side - Text */}
        <div>
          <h2 className='text-4xl font-bold text-gray-800 mb-4'>
            About Our Mission
          </h2>
          <p className='text-lg text-gray-600 mb-6'>
            We aim to reduce food waste and help people save money by tracking
            expiry dates, giving smart alerts, and promoting sustainable living.
            Our platform empowers households to take control of their pantry and
            fridge items in the easiest way possible.
          </p>

          {/* Features */}
          <ul className='space-y-3 text-gray-700'>
            <li className='flex items-center gap-2'>
              ✅ Smart expiry tracking
            </li>
            <li className='flex items-center gap-2'>
              ✅ Reduce waste, save money
            </li>
            <li className='flex items-center gap-2'>
              ✅ Easy-to-use mobile-friendly interface
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default About
