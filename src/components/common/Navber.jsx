import React, { useContext, useState, useEffect, useRef } from 'react'
import { NavLink, Link } from 'react-router'
import { AuthContext } from './../../context/AuthOcntext'
import {
  Home,
  Star,
  DollarSign,
  Users,
  Phone,
  LayoutDashboard,
  Apple,
  Plus,
  Clock,
  ShoppingCart,
  ChefHat,
  BarChart3,
  Settings,
  Bell,
  LogOut,
  Menu,
  X,
  User,
  ChevronDown,
} from 'lucide-react'

const Navbar = () => {
  const { user, sineOut } = useContext(AuthContext)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [notificationCount] = useState(3)
  const dropdownRef = useRef(null)

  const loggedOutItems = [
    { name: 'Home', icon: Home, href: '/' },
    { name: 'Fridge', icon: Star, href: '/fridge' },
    { name: 'Pricing', icon: DollarSign, href: '/pricing' },
    { name: 'About Us', icon: Users, href: '/about' },
    { name: 'Contact', icon: Phone, href: '/contact' },
  ]

  const loggedInItems = [
    { name: 'Dashboard', icon: LayoutDashboard, href: '/dashboard' },
    { name: 'My Foods', icon: Apple, href: '/foods' },
    { name: 'Add Item', icon: Plus, href: '/add-food' },
    { name: 'Expiring Soon', icon: Clock, href: '/expiring' },
    { name: 'Expired Food', icon: Clock, href: '/expired' },
    { name: 'Shopping List', icon: ShoppingCart, href: '/shopping' },
    { name: 'Recipes', icon: ChefHat, href: '/recipes' },
    { name: 'Statistics', icon: BarChart3, href: '/stats' },
    { name: 'Settings', icon: Settings, href: '/settings' },
  ]

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [location?.pathname])

  const handleSignOut = () => {
    sineOut()
      .then(() => {
        console.log('Signed out')
        setIsDropdownOpen(false)
      })
      .catch((err) => console.error('Sign out error', err))
  }

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
  }
  //them
  const [theme, setTheme] = useState(
    localStorage.getItem('theme') === 'light' ? 'light' : 'dark'
  )

  // Load theme from localStorage on component mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme')
    setTheme(savedTheme)
    document.querySelector('html').setAttribute('data-theme', savedTheme)
  }, [theme])

  // Toggle theme function
  const handleThemeChange = (event) => {
    const newTheme = event.target.checked ? 'dark' : 'light'
    setTheme(newTheme)
    localStorage.setItem('theme', newTheme)
  }

  return (
    <nav className='bg-white shadow-lg border-b border-gray-100 sticky top-0 z-50'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex justify-between items-center h-16'>
          {/* Logo */}
          <Link
            to='/'
            className='flex items-center gap-2 hover:opacity-80 transition-opacity'
          >
            <Apple className='h-8 w-8 text-green-600' />
            <span className='text-xl font-bold text-gray-800 hidden sm:block'>
              FoodTracker
            </span>
            <span className='text-lg font-bold text-gray-800 sm:hidden'>
              FT
            </span>
          </Link>

          {/* Desktop Navigation - Public */}
          {!user && (
            <div className='hidden md:flex items-center space-x-1'>
              {loggedOutItems.map((link, index) => {
                const Icon = link.icon
                return (
                  <NavLink
                    key={index}
                    to={link.href}
                    className={({ isActive }) =>
                      `flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                        isActive
                          ? 'text-green-600 bg-green-50'
                          : 'text-gray-700 hover:text-green-600 hover:bg-green-50'
                      }`
                    }
                  >
                    <Icon size={16} />
                    {link.name}
                  </NavLink>
                )
              })}
            </div>
          )}

          {/* Desktop Navigation - Auth Buttons */}
          {!user && (
            <div className='hidden md:flex items-center gap-3'>
              <NavLink
                to='/login'
                className='px-4 py-2 text-green-600 border border-green-600 rounded-lg hover:bg-green-600 hover:text-white transition-all duration-200 text-sm font-medium'
              >
                Login
              </NavLink>
              <NavLink
                to='/register'
                className='px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all duration-200 text-sm font-medium shadow-sm'
              >
                Sign Up
              </NavLink>
            </div>
          )}

          {/* Desktop Navigation - Logged In User */}
          {user && (
            <div className='hidden md:flex items-center gap-4'>
              {/* Main Navigation Items */}
              <div className='flex items-center gap-1'>
                <NavLink
                  to='/dashboard'
                  className={({ isActive }) =>
                    `flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'text-green-600 bg-green-50'
                        : 'text-gray-700 hover:text-green-600 hover:bg-green-50'
                    }`
                  }
                >
                  <LayoutDashboard size={16} />
                  <span className='hidden lg:inline'>Dashboard</span>
                </NavLink>

                <NavLink
                  to='/foods'
                  className={({ isActive }) =>
                    `flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'text-green-600 bg-green-50'
                        : 'text-gray-700 hover:text-green-600 hover:bg-green-50'
                    }`
                  }
                >
                  <Apple size={16} />
                  <span className='hidden lg:inline'>My Foods</span>
                </NavLink>

                <NavLink
                  to='/Fridge'
                  className={({ isActive }) =>
                    `flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 relative ${
                      isActive
                        ? 'text-orange-600 bg-orange-50'
                        : 'text-gray-700 hover:text-orange-600 hover:bg-orange-50'
                    }`
                  }
                >
                  <Clock size={16} />
                  <span className='hidden lg:inline'>Fridge</span>
                </NavLink>

                <NavLink
                  to='/contact'
                  className={({ isActive }) =>
                    `flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 relative ${
                      isActive
                        ? 'text-blue-600 bg-blue-50'
                        : 'text-gray-700 hover:text-blue-600 hover:bg-blue-50'
                    }`
                  }
                >
                  <Phone size={16} />
                  <span className='hidden lg:inline'>Contact</span>
                </NavLink>
              </div>
              {/* Quick Action Buttons */}
              <div className='flex items-center gap-2 border-l border-gray-200 pl-4'>
                <NavLink
                  to='/add-food'
                  className='flex items-center gap-1 px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all duration-200 text-sm font-medium shadow-sm'
                >
                  <Plus size={16} />
                  <span className='hidden xl:inline'>Add Item</span>
                </NavLink>

                <NavLink
                  to='/pricing'
                  className='flex items-center gap-1 px-3 py-2 text-purple-600 border border-purple-600 rounded-lg hover:bg-purple-600 hover:text-white transition-all duration-200 text-sm font-medium'
                >
                  <ChefHat size={16} />
                  <span className='hidden xl:inline'>Pricing</span>
                </NavLink>
              </div>
              {/* Notifications */}
              <button className='relative p-2 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-lg transition-all duration-200'>
                <Bell size={20} />
                {notificationCount > 0 && (
                  <span className='absolute -top-1 -right-1 bg-red-500 text-white rounded-full text-xs px-1.5 py-0.5 min-w-[18px] text-center'>
                    {notificationCount > 99 ? '99+' : notificationCount}
                  </span>
                )}
              </button>
              {/* Theme Toggle */}
              <input
                type='checkbox'
                value='dark'
                className='toggle theme-controller mr-6'
                checked={theme === 'dark'}
                onChange={handleThemeChange}
              />
              ;{/* Profile Dropdown */}
              <div className='relative' ref={dropdownRef}>
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className='flex items-center gap-2 p-1 rounded-lg hover:bg-gray-50 transition-all duration-200'
                >
                  <img
                    src={
                      user.photoURL ||
                      'https://ui-avatars.com/api/?name=' +
                        encodeURIComponent(
                          user.displayName || user.email || 'User'
                        ) +
                        '&background=10b981&color=fff'
                    }
                    alt='Profile'
                    className='h-8 w-8 rounded-full border-2 border-gray-200 object-cover'
                  />
                  <ChevronDown
                    size={16}
                    className={`text-gray-500 transition-transform duration-200 ${
                      isDropdownOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {/* Dropdown Menu */}
                {isDropdownOpen && (
                  <div className='absolute right-0 mt-2 w-64 bg-white shadow-xl rounded-xl border border-gray-100 overflow-hidden z-50 animate-in slide-in-from-top-2 duration-200'>
                    {/* User Info */}
                    <div className='px-4 py-3 bg-gray-50 border-b border-gray-100'>
                      <p className='text-sm font-medium text-gray-800'>
                        {user.displayName || 'User'}
                      </p>
                      <p className='text-xs text-gray-600 truncate'>
                        {user.email}
                      </p>
                    </div>

                    {/* Menu Items */}
                    <div className='py-2'>
                      {loggedInItems.map((link, index) => {
                        const Icon = link.icon
                        return (
                          <NavLink
                            key={index}
                            to={link.href}
                            className={({ isActive }) =>
                              `flex items-center gap-3 px-4 py-2.5 text-sm transition-all duration-200 ${
                                isActive
                                  ? 'text-green-600 bg-green-50'
                                  : 'text-gray-700 hover:text-green-600 hover:bg-green-50'
                              }`
                            }
                            onClick={() => setIsDropdownOpen(false)}
                          >
                            <Icon size={16} />
                            {link.name}
                          </NavLink>
                        )
                      })}
                    </div>

                    {/* Logout */}
                    <div className='border-t border-gray-100 py-2'>
                      <button
                        onClick={handleSignOut}
                        className='flex w-full items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-all duration-200'
                      >
                        <LogOut size={16} />
                        Log Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className='md:hidden p-2 rounded-lg text-gray-600 hover:text-green-600 hover:bg-green-50 transition-all duration-200'
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className='md:hidden bg-white border-t border-gray-100 shadow-lg'>
          <div className='px-4 py-4 space-y-2'>
            {!user ? (
              <>
                {/* Public Mobile Links */}
                {loggedOutItems.map((link, index) => {
                  const Icon = link.icon
                  return (
                    <NavLink
                      key={index}
                      to={link.href}
                      onClick={closeMobileMenu}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                          isActive
                            ? 'text-green-600 bg-green-50'
                            : 'text-gray-700 hover:text-green-600 hover:bg-green-50'
                        }`
                      }
                    >
                      <Icon size={18} />
                      {link.name}
                    </NavLink>
                  )
                })}

                {/* Mobile Auth Buttons */}
                <div className='pt-4 space-y-2 border-t border-gray-100'>
                  <NavLink
                    to='/login'
                    onClick={closeMobileMenu}
                    className='block w-full px-4 py-3 text-center text-green-600 border border-green-600 rounded-lg hover:bg-green-600 hover:text-white transition-all duration-200 font-medium'
                  >
                    Login
                  </NavLink>
                  <NavLink
                    to='/register'
                    onClick={closeMobileMenu}
                    className='block w-full px-4 py-3 text-center bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all duration-200 font-medium'
                  >
                    Sign Up
                  </NavLink>
                </div>
              </>
            ) : (
              <>
                {/* User Info Mobile */}
                <div className='flex items-center gap-3 px-3 py-3 bg-gray-50 rounded-lg mb-4'>
                  <img
                    src={
                      user.photoURL ||
                      'https://ui-avatars.com/api/?name=' +
                        encodeURIComponent(
                          user.displayName || user.email || 'User'
                        ) +
                        '&background=10b981&color=fff'
                    }
                    alt='Profile'
                    className='h-12 w-12 rounded-full border-2 border-gray-200 object-cover'
                  />
                  <div>
                    <p className='text-sm font-medium text-gray-800'>
                      {user.displayName || 'User'}
                    </p>
                    <p className='text-xs text-gray-600'>{user.email}</p>
                  </div>
                </div>

                {/* Logged In Mobile Links */}
                {loggedInItems.map((link, index) => {
                  const Icon = link.icon
                  return (
                    <NavLink
                      key={index}
                      to={link.href}
                      onClick={closeMobileMenu}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                          isActive
                            ? 'text-green-600 bg-green-50'
                            : 'text-gray-700 hover:text-green-600 hover:bg-green-50'
                        }`
                      }
                    >
                      <Icon size={18} />
                      {link.name}
                    </NavLink>
                  )
                })}

                {/* Mobile Logout */}
                <div className='pt-4 border-t border-gray-100'>
                  <button
                    onClick={() => {
                      handleSignOut()
                      closeMobileMenu()
                    }}
                    className='flex w-full items-center gap-3 px-3 py-3 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-all duration-200 font-medium'
                  >
                    <LogOut size={18} />
                    Log Out
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
