import React, { useState } from 'react'
import {
  Home,
  Star,
  DollarSign,
  Users,
  Phone,
  LogIn,
  UserPlus,
  LayoutDashboard,
  Apple,
  Plus,
  Clock,
  ShoppingCart,
  ChefHat,
  BarChart3,
  Settings,
  LogOut,
  Menu,
  X,
} from 'lucide-react'

const About = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const loggedOutItems = [
    { name: 'Home', icon: Home, href: '/' },
    { name: 'Features', icon: Star, href: '/features' },
    { name: 'Pricing', icon: DollarSign, href: '/pricing' },
    { name: 'About Us', icon: Users, href: '/about' },
    { name: 'Contact', icon: Phone, href: '/contact' },
  ]

  const loggedInItems = [
    { name: 'Dashboard', icon: LayoutDashboard, href: '/dashboard' },
    { name: 'My Foods', icon: Apple, href: '/foods' },
    { name: 'Add Item', icon: Plus, href: '/add-item' },
    { name: 'Expiring Soon', icon: Clock, href: '/expiring' },
    { name: 'Shopping List', icon: ShoppingCart, href: '/shopping' },
    { name: 'Recipes', icon: ChefHat, href: '/recipes' },
    { name: 'Statistics', icon: BarChart3, href: '/stats' },
    { name: 'Settings', icon: Settings, href: '/settings' },
  ]

  const authButtons = [
    { name: 'Login', icon: LogIn, action: () => setIsLoggedIn(true) },
    {
      name: 'Register',
      icon: UserPlus,
      action: () => alert('Register clicked'),
    },
  ]

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setIsMobileMenuOpen(false)
  }

  return (
    <nav className='bg-white shadow-lg border-b border-gray-200 sticky top-0 z-50'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex justify-between items-center h-16'>
          {/* Logo */}
          <div className='flex items-center'>
            <div className='flex-shrink-0 flex items-center'>
              <Apple className='h-8 w-8 text-green-600 mr-2' />
              <span className='text-xl font-bold text-gray-800'>
                FoodTracker
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className='hidden md:block'>
            <div className='ml-10 flex items-baseline space-x-4'>
              {(isLoggedIn ? loggedInItems : loggedOutItems).map((item) => {
                const IconComponent = item.icon
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    className='group flex items-center px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-green-600 hover:bg-green-50 transition-all duration-200'
                  >
                    <IconComponent className='h-4 w-4 mr-2 group-hover:scale-110 transition-transform' />
                    {item.name}
                  </a>
                )
              })}
            </div>
          </div>

          {/* Desktop Auth Buttons / Logout */}
          <div className='hidden md:block'>
            {isLoggedIn ? (
              <button
                onClick={handleLogout}
                className='flex items-center px-4 py-2 rounded-md text-sm font-medium text-white bg-red-600 hover:bg-red-700 transition-colors duration-200'
              >
                <LogOut className='h-4 w-4 mr-2' />
                Logout
              </button>
            ) : (
              <div className='flex items-center space-x-2'>
                {authButtons.map((button) => {
                  const IconComponent = button.icon
                  return (
                    <button
                      key={button.name}
                      onClick={button.action}
                      className={`flex items-center px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                        button.name === 'Login'
                          ? 'text-green-600 border border-green-600 hover:bg-green-600 hover:text-white'
                          : 'text-white bg-green-600 hover:bg-green-700'
                      }`}
                    >
                      <IconComponent className='h-4 w-4 mr-2' />
                      {button.name}
                    </button>
                  )
                })}
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className='md:hidden'>
            <button
              onClick={toggleMobileMenu}
              className='inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-green-600 hover:bg-green-50 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-green-500'
            >
              {isMobileMenuOpen ? (
                <X className='block h-6 w-6' />
              ) : (
                <Menu className='block h-6 w-6' />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div className='md:hidden'>
          <div className='px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-gray-200 shadow-lg'>
            {(isLoggedIn ? loggedInItems : loggedOutItems).map((item) => {
              const IconComponent = item.icon
              return (
                <a
                  key={item.name}
                  href={item.href}
                  className='flex items-center px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-green-600 hover:bg-green-50 transition-all duration-200'
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <IconComponent className='h-5 w-5 mr-3' />
                  {item.name}
                </a>
              )
            })}

            {/* Mobile Auth Section */}
            <div className='pt-4 pb-3 border-t border-gray-200'>
              {isLoggedIn ? (
                <button
                  onClick={handleLogout}
                  className='flex items-center w-full px-3 py-2 rounded-md text-base font-medium text-red-600 hover:bg-red-50 transition-colors duration-200'
                >
                  <LogOut className='h-5 w-5 mr-3' />
                  Logout
                </button>
              ) : (
                <div className='space-y-2'>
                  {authButtons.map((button) => {
                    const IconComponent = button.icon
                    return (
                      <button
                        key={button.name}
                        onClick={() => {
                          button.action()
                          setIsMobileMenuOpen(false)
                        }}
                        className={`flex items-center w-full px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${
                          button.name === 'Login'
                            ? 'text-green-600 border border-green-600 hover:bg-green-600 hover:text-white'
                            : 'text-white bg-green-600 hover:bg-green-700'
                        }`}
                      >
                        <IconComponent className='h-5 w-5 mr-3' />
                        {button.name}
                      </button>
                    )
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Demo Toggle Button (for testing) */}
      <div className='absolute top-20 right-4'>
        <button
          onClick={() => setIsLoggedIn(!isLoggedIn)}
          className='px-3 py-1 text-xs bg-gray-200 text-gray-700 rounded-full hover:bg-gray-300 transition-colors'
        >
          Toggle: {isLoggedIn ? 'Logged In' : 'Logged Out'}
        </button>
      </div>
    </nav>
  )
}

export default About
