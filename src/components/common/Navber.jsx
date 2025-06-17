import React, { use, useState } from 'react'
import { NavLink } from 'react-router'
import { AuthContext } from './../../context/AuthOcntext'
import { motion, AnimatePresence } from 'framer-motion'

const Navbar = () => {
  const { user, sineOut } = use(AuthContext)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [showUserTooltip, setShowUserTooltip] = useState(false)

  // Sign out handler
  const handleSineout = () => {
    sineOut()
      .then(() => {
        console.log('sine out')
      })
      .catch((error) => {
        console.log('sineOut error', error)
      })
  }

  // Toggle mobile menu
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  // Active link styles
  const activeLinkClass = 'text-primary font-semibold border-b-2 border-primary'
  const defaultLinkClass =
    'text-gray-600 hover:text-primary transition-colors duration-200'

  // Navigation links before login
  const publicNavLinks = (
    <>
      <li>
        <NavLink
          to={'/'}
          className={({ isActive }) =>
            `px-3 py-2 rounded-md transition-all duration-200 ${
              isActive ? activeLinkClass : defaultLinkClass
            }`
          }
          onClick={() => setIsMenuOpen(false)}
        >
          Home
        </NavLink>
      </li>
      <li>
        <NavLink
          to={'/fridge'}
          className={({ isActive }) =>
            `px-3 py-2 rounded-md transition-all duration-200 ${
              isActive ? activeLinkClass : defaultLinkClass
            }`
          }
          onClick={() => setIsMenuOpen(false)}
        >
          Fridge
        </NavLink>
      </li>
    </>
  )

  // Navigation links after login
  const privateNavLinks = (
    <>
      <li>
        <NavLink
          to={'/'}
          className={({ isActive }) =>
            `px-3 py-2 rounded-md transition-all duration-200 ${
              isActive ? activeLinkClass : defaultLinkClass
            }`
          }
          onClick={() => setIsMenuOpen(false)}
        >
          Home
        </NavLink>
      </li>
      <li>
        <NavLink
          to={'/fridge'}
          className={({ isActive }) =>
            `px-3 py-2 rounded-md transition-all duration-200 ${
              isActive ? activeLinkClass : defaultLinkClass
            }`
          }
          onClick={() => setIsMenuOpen(false)}
        >
          Fridge
        </NavLink>
      </li>
      <li>
        <NavLink
          to={'/add-food'}
          className={({ isActive }) =>
            `px-3 py-2 rounded-md transition-all duration-200 ${
              isActive ? activeLinkClass : defaultLinkClass
            }`
          }
          onClick={() => setIsMenuOpen(false)}
        >
          Add Food
        </NavLink>
      </li>
      <li>
        <NavLink
          to={'/my-items'}
          className={({ isActive }) =>
            `px-3 py-2 rounded-md transition-all duration-200 ${
              isActive ? activeLinkClass : defaultLinkClass
            }`
          }
          onClick={() => setIsMenuOpen(false)}
        >
          My Items
        </NavLink>
      </li>
      {/* <li>
        <NavLink
          to={'/myNotes'}
          className={({ isActive }) =>
            `px-3 py-2 rounded-md transition-all duration-200 ${
              isActive ? activeLinkClass : defaultLinkClass
            }`
          }
          onClick={() => setIsMenuOpen(false)}
        >
          My Notes
        </NavLink>
      </li> */}
    </>
  )

  return (
    <motion.nav
      className='bg-white shadow-lg border-b border-gray-100 sticky top-0 z-50'
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex justify-between items-center h-16'>
          {/* Logo Section */}
          <motion.div
            className='flex-shrink-0'
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          >
            <NavLink
              to={'/'}
              className='flex items-center space-x-2 text-xl font-bold text-gray-800 hover:text-primary transition-colors duration-200'
            >
              <motion.div
                className='w-8 h-8 bg-gradient-to-r from-green-400 to-blue-500 rounded-lg flex items-center justify-center'
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                <span className='text-white font-bold text-sm'>🥬</span>
              </motion.div>
              <span className='hidden sm:block bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent'>
                Food Expiry Tracker
              </span>
              <span className='sm:hidden bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent'>
                FET
              </span>
            </NavLink>
          </motion.div>

          {/* Desktop Navigation */}
          <div className='hidden md:block'>
            <ul className='flex items-center space-x-1'>
              {user ? privateNavLinks : publicNavLinks}
            </ul>
          </div>

          {/* User Section & Auth Buttons */}
          <div className='flex items-center space-x-4'>
            {user ? (
              <motion.div
                className='flex items-center space-x-3'
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
              >
                {/* User Avatar with Tooltip */}
                <div
                  className='relative'
                  onMouseEnter={() => setShowUserTooltip(true)}
                  onMouseLeave={() => setShowUserTooltip(false)}
                >
                  <motion.div
                    className='w-10 h-10 rounded-full overflow-hidden border-2 border-gray-200 hover:border-primary cursor-pointer'
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.2 }}
                  >
                    {user?.photoURL ? (
                      <img
                        src={user.photoURL}
                        alt='User Avatar'
                        className='w-full h-full object-cover'
                      />
                    ) : (
                      <div className='w-full h-full bg-gradient-to-r from-blue-400 to-purple-500 flex items-center justify-center text-white font-semibold'>
                        {user?.displayName?.charAt(0) || user?.email?.charAt(0)}
                      </div>
                    )}
                  </motion.div>

                  {/* Tooltip */}
                  <AnimatePresence>
                    {showUserTooltip && (
                      <motion.div
                        className='absolute top-12 right-0 bg-gray-800 text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap shadow-lg'
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                      >
                        {user?.displayName || user?.email}
                        <div className='absolute -top-1 right-4 w-2 h-2 bg-gray-800 transform rotate-45'></div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <motion.button
                  onClick={handleSineout}
                  className='bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-medium transition-all duration-200 shadow-md hover:shadow-lg'
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Logout
                </motion.button>
              </motion.div>
            ) : (
              <motion.div
                className='flex items-center space-x-2'
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
              >
                <NavLink
                  to={'/login'}
                  className='bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg font-medium transition-all duration-200 shadow-md hover:shadow-lg'
                >
                  Login
                </NavLink>
                <NavLink
                  to={'/register'}
                  className='border-2 border-primary text-primary hover:bg-primary hover:text-white px-4 py-2 rounded-lg font-medium transition-all duration-200'
                >
                  Register
                </NavLink>
              </motion.div>
            )}

            {/* Mobile Menu Button */}
            <div className='md:hidden'>
              <motion.button
                onClick={toggleMenu}
                className='text-gray-600 hover:text-gray-800 focus:outline-none focus:text-gray-800 p-2'
                whileTap={{ scale: 0.95 }}
              >
                <motion.div
                  animate={isMenuOpen ? { rotate: 180 } : { rotate: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {isMenuOpen ? (
                    <svg
                      className='h-6 w-6'
                      fill='none'
                      viewBox='0 0 24 24'
                      stroke='currentColor'
                    >
                      <path
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        strokeWidth={2}
                        d='M6 18L18 6M6 6l12 12'
                      />
                    </svg>
                  ) : (
                    <svg
                      className='h-6 w-6'
                      fill='none'
                      viewBox='0 0 24 24'
                      stroke='currentColor'
                    >
                      <path
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        strokeWidth={2}
                        d='M4 6h16M4 12h16M4 18h16'
                      />
                    </svg>
                  )}
                </motion.div>
              </motion.button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              className='md:hidden bg-white border-t border-gray-100'
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className='px-2 pt-2 pb-3 space-y-1'>
                <ul className='flex flex-col space-y-2'>
                  {user ? privateNavLinks : publicNavLinks}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  )
}

export default Navbar
