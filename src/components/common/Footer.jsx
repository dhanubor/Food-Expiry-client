import React from 'react'
import { motion } from 'framer-motion'
import { NavLink } from 'react-router'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  const iconHoverVariants = {
    hover: {
      scale: 1.2,
      rotate: 5,
      transition: { duration: 0.3 },
    },
  }

  return (
    <motion.footer
      className='bg-gradient-to-br from-gray-50 to-gray-100 mt-20'
      initial='hidden'
      whileInView='visible'
      viewport={{ once: true }}
      variants={containerVariants}
    >
      {/* Main Footer Content */}
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12'>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8'>
          {/* Logo and Description Section */}
          <motion.div className='lg:col-span-2' variants={itemVariants}>
            <div className='flex items-center space-x-3 mb-4'>
              <motion.div
                className='w-10 h-10 bg-gradient-to-r from-green-400 to-blue-500 rounded-xl flex items-center justify-center shadow-lg'
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.5 }}
              >
                <span className='text-white font-bold text-lg'>🥬</span>
              </motion.div>
              <div>
                <h3 className='text-2xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent'>
                  Food Expiry Tracker
                </h3>
                <p className='text-sm text-gray-500'>Smart Food Management</p>
              </div>
            </div>

            <p className='text-gray-600 mb-6 leading-relaxed max-w-md'>
              Revolutionize your kitchen with our intelligent food tracking
              system. Reduce waste, save money, and never let fresh food go bad
              again with smart expiry alerts and inventory management.
            </p>

            {/* Social Media Icons */}
            <div className='flex space-x-4'>
              {[
                {
                  icon: (
                    <svg
                      className='w-5 h-5'
                      fill='currentColor'
                      viewBox='0 0 24 24'
                    >
                      <path d='M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z' />
                    </svg>
                  ),
                  color: 'hover:text-blue-400',
                },
                {
                  icon: (
                    <svg
                      className='w-5 h-5'
                      fill='currentColor'
                      viewBox='0 0 24 24'
                    >
                      <path d='M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z' />
                    </svg>
                  ),
                  color: 'hover:text-blue-500',
                },
                {
                  icon: (
                    <svg
                      className='w-5 h-5'
                      fill='currentColor'
                      viewBox='0 0 24 24'
                    >
                      <path d='M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z' />
                    </svg>
                  ),
                  color: 'hover:text-red-500',
                },
                {
                  icon: (
                    <svg
                      className='w-5 h-5'
                      fill='currentColor'
                      viewBox='0 0 24 24'
                    >
                      <path d='M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z' />
                    </svg>
                  ),
                  color: 'hover:text-blue-600',
                },
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href='#'
                  className={`w-10 h-10 bg-white rounded-full flex items-center justify-center text-gray-400 transition-all duration-300 shadow-md hover:shadow-lg ${social.color}`}
                  variants={iconHoverVariants}
                  whileHover='hover'
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants}>
            <h6 className='text-lg font-semibold text-gray-800 mb-4 pb-2 border-b-2 border-green-200'>
              Quick Links
            </h6>
            <ul className='space-y-3'>
              {[
                { to: '/', label: 'Home' },
                { to: '/fridge', label: 'Fridge' },
                { to: '/add-food', label: 'Add Food' },
                { to: '/my-items', label: 'My Items' },
              ].map((link, index) => (
                <motion.li
                  key={index}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <NavLink
                    to={link.to}
                    className='text-gray-600 hover:text-green-600 transition-colors duration-200 flex items-center group'
                  >
                    <span className='mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200'>
                      →
                    </span>
                    {link.label}
                  </NavLink>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Features */}
          <motion.div variants={itemVariants}>
            <h6 className='text-lg font-semibold text-gray-800 mb-4 pb-2 border-b-2 border-blue-200'>
              Key Features
            </h6>
            <ul className='space-y-3'>
              {[
                '📱 Track Food Items',
                '⏰ Expiry Alerts',
                '♻️ Reduce Food Waste',
                '📊 Inventory Management',
                '🔔 Smart Notifications',
                '📈 Usage Analytics',
              ].map((feature, index) => (
                <motion.li
                  key={index}
                  className='text-gray-600 flex items-center'
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <span className='text-sm'>{feature}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Newsletter Subscription */}
        <motion.div
          className='mt-12 p-6 bg-gradient-to-r from-green-50 to-blue-50 rounded-xl border border-green-100'
          variants={itemVariants}
        >
          <div className='text-center'>
            <h4 className='text-xl font-semibold text-gray-800 mb-2'>
              Stay Updated with Food Tips!
            </h4>
            <p className='text-gray-600 mb-4'>
              Get weekly tips on food storage, recipes for leftovers, and
              updates on new features.
            </p>
            <div className='flex flex-col sm:flex-row gap-3 max-w-md mx-auto'>
              <input
                type='email'
                placeholder='Enter your email'
                className='flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent'
              />
              <motion.button
                className='bg-gradient-to-r from-green-500 to-blue-500 text-white px-6 py-2 rounded-lg font-medium hover:from-green-600 hover:to-blue-600 transition-all duration-200 shadow-md hover:shadow-lg'
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Subscribe
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Copyright Section */}
      <motion.div
        className='bg-gray-800 text-white py-6'
        variants={itemVariants}
      >
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='flex flex-col md:flex-row justify-between items-center'>
            <div className='text-center md:text-left mb-4 md:mb-0'>
              <p className='text-gray-300'>
                © {currentYear} Food Expiry Tracker. All rights reserved.
              </p>
              <p className='text-sm text-gray-400 mt-1'>
                Built with ❤️ for a sustainable future
              </p>
            </div>

            <div className='flex flex-wrap justify-center md:justify-end space-x-6 text-sm'>
              <a
                href='#'
                className='text-gray-300 hover:text-white transition-colors duration-200'
              >
                Privacy Policy
              </a>
              <a
                href='#'
                className='text-gray-300 hover:text-white transition-colors duration-200'
              >
                Terms of Service
              </a>
              <a
                href='#'
                className='text-gray-300 hover:text-white transition-colors duration-200'
              >
                Contact Us
              </a>
              <a
                href='#'
                className='text-gray-300 hover:text-white transition-colors duration-200'
              >
                Help Center
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.footer>
  )
}

export default Footer
