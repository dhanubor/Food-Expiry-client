import React, { useContext, useState } from 'react'
import loginAnimation from '../../../public/login.json'
import Lottie from 'lottie-react'
import { AuthContext } from '../../context/AuthOcntext'
import Google from './Google'
import { useLocation, useNavigate, Link } from 'react-router'
import { toast } from 'react-hot-toast'
import { Eye, EyeOff, Mail, Lock, LogIn } from 'lucide-react'
import Logo from '../common/Logo'

const Login = () => {
  const { loginUser } = useContext(AuthContext)
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })

  const location = useLocation()
  const from = location.state?.from?.pathname || '/'

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)

    const { email, password } = formData

    // Basic validation
    if (!email.trim()) {
      toast.error('Email is required')
      setLoading(false)
      return
    }

    if (!password.trim()) {
      toast.error('Password is required')
      setLoading(false)
      return
    }

    try {
      const result = await loginUser(email, password)
      toast.success('Login successful! Welcome back!')
      navigate(from)
    } catch (error) {
      // console.error('Login error:', error)

      // Handle different Firebase auth errors
      let errorMessage = 'Login failed. Please try again.'

      if (error.code === 'auth/user-not-found') {
        errorMessage =
          'No account found with this email. Please register first.'
      } else if (error.code === 'auth/wrong-password') {
        errorMessage = 'Incorrect password. Please try again.'
      } else if (error.code === 'auth/invalid-email') {
        errorMessage = 'Invalid email format.'
      } else if (error.code === 'auth/user-disabled') {
        errorMessage = 'This account has been disabled.'
      } else if (error.code === 'auth/too-many-requests') {
        errorMessage = 'Too many failed attempts. Please try again later.'
      }

      toast.error(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-purple-50 py-12 px-4 sm:px-6 lg:px-8 text-black'>
      <div className='max-w-6xl mx-auto'>
        <div className='text-center'>
          <Logo />
        </div>
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-8 items-center'>
          {/* Left Side - Animation */}
          <div className='hidden lg:flex flex-col items-center justify-center space-y-6'>
            <div className='text-center space-y-4'>
              <h2 className='text-4xl font-bold text-gray-800'>
                Welcome Back!
              </h2>
              <p className='text-lg text-gray-600 max-w-md'>
                Sign in to your Food Expiry Tracker account and continue
                managing your food items efficiently. Never let food go to waste
                again!
              </p>
            </div>
            <div className='w-80 h-80'>
              <Lottie
                animationData={loginAnimation}
                loop={true}
                className='w-full h-full'
              />
            </div>
          </div>

          {/* Right Side - Login Form */}
          <div className='w-full max-w-md mx-auto'>
            <div className='bg-white rounded-2xl shadow-xl p-8 border border-gray-100'>
              {/* Header */}
              <div className='text-center mb-8'>
                <div className='mx-auto w-16 h-16 bg-gradient-to-r from-blue-500 to-green-500 rounded-full flex items-center justify-center mb-4'>
                  <LogIn className='w-8 h-8 text-white' />
                </div>
                <h1 className='text-3xl font-bold text-gray-800 mb-2'>
                  Welcome Back
                </h1>
                <p className='text-gray-600'>
                  Sign in to your account to continue
                </p>
              </div>

              {/* Mobile Animation */}
              <div className='lg:hidden flex justify-center mb-6'>
                <div className='w-32 h-32'>
                  <Lottie
                    animationData={loginAnimation}
                    loop={true}
                    className='w-full h-full'
                  />
                </div>
              </div>

              {/* Login Form */}
              <form onSubmit={handleLogin} className='space-y-6'>
                {/* Email Field */}
                <div>
                  <label className='block text-sm font-medium text-gray-700 mb-2'>
                    Email Address
                  </label>
                  <div className='relative'>
                    <Mail className='absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400' />
                    <input
                      type='email'
                      name='email'
                      value={formData.email}
                      onChange={handleInputChange}
                      className='w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200'
                      placeholder='Enter your email'
                      required
                    />
                  </div>
                </div>

                {/* Password Field */}
                <div>
                  <label className='block text-sm font-medium text-gray-700 mb-2'>
                    Password
                  </label>
                  <div className='relative'>
                    <Lock className='absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400' />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      name='password'
                      value={formData.password}
                      onChange={handleInputChange}
                      className='w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200'
                      placeholder='Enter your password'
                      required
                    />
                    <button
                      type='button'
                      onClick={() => setShowPassword(!showPassword)}
                      className='absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors'
                    >
                      {showPassword ? (
                        <EyeOff className='w-5 h-5' />
                      ) : (
                        <Eye className='w-5 h-5' />
                      )}
                    </button>
                  </div>
                </div>

                {/* Forgot Password Link */}
                <div className='flex items-center justify-between'>
                  <div className='flex items-center'>
                    <input
                      id='remember-me'
                      name='remember-me'
                      type='checkbox'
                      className='h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded'
                    />
                    <label
                      htmlFor='remember-me'
                      className='ml-2 block text-sm text-gray-700'
                    >
                      Remember me
                    </label>
                  </div>
                  <div className='text-sm'>
                    <a
                      href='#'
                      className='font-medium text-blue-600 hover:text-blue-500 transition-colors'
                    >
                      Forgot password?
                    </a>
                  </div>
                </div>

                {/* Login Button */}
                <button
                  type='submit'
                  disabled={loading}
                  className='w-full bg-gradient-to-r from-blue-500 to-green-500 text-white font-semibold py-3 px-4 rounded-lg hover:from-blue-600 hover:to-green-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transform transition-all duration-200 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none'
                >
                  {loading ? (
                    <div className='flex items-center justify-center'>
                      <div className='animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2'></div>
                      Signing In...
                    </div>
                  ) : (
                    'Sign In'
                  )}
                </button>

                {/* Divider */}
                <div className='relative'>
                  <div className='absolute inset-0 flex items-center'>
                    <div className='w-full border-t border-gray-300'></div>
                  </div>
                  <div className='relative flex justify-center text-sm'>
                    <span className='px-2 bg-white text-gray-500'>
                      Or continue with
                    </span>
                  </div>
                </div>

                {/* Google Sign In */}
                <div className='text-center'>
                  <Google from={from} />
                </div>

                {/* Register Link */}
                <div className='text-center'>
                  <p className='text-sm text-gray-600'>
                    Don't have an account?{' '}
                    <Link
                      to='/register'
                      state={{ from: location.state?.from }}
                      className='font-medium text-blue-600 hover:text-blue-500 transition-colors'
                    >
                      Create one here
                    </Link>
                  </p>
                </div>
              </form>
            </div>

            {/* Security Features */}
            <div className='mt-8 bg-white rounded-lg p-4 shadow-md'>
              <div className='flex items-center justify-center space-x-6 text-center'>
                <div className='flex flex-col items-center'>
                  <div className='w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mb-1'>
                    <span className='text-green-600 text-xs'>🔒</span>
                  </div>
                  <p className='text-xs text-gray-600'>Secure Login</p>
                </div>
                <div className='flex flex-col items-center'>
                  <div className='w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mb-1'>
                    <span className='text-blue-600 text-xs'>⚡</span>
                  </div>
                  <p className='text-xs text-gray-600'>Fast Access</p>
                </div>
                <div className='flex flex-col items-center'>
                  <div className='w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mb-1'>
                    <span className='text-purple-600 text-xs'>🛡️</span>
                  </div>
                  <p className='text-xs text-gray-600'>Protected Data</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
