import registerAnimation from '../../../public/register.json'
import Lottie from 'lottie-react'
import { AuthContext } from '../../context/AuthOcntext'
import { useLocation, useNavigate, Link } from 'react-router'
import Google from './Google'
import { useContext, useState } from 'react'
import { toast } from 'react-hot-toast'
import { Eye, EyeOff, User, Mail, Camera, Lock } from 'lucide-react'
import { Links } from 'react-router'
import Logo from '../common/Logo'

const Register = () => {
  const navigate = useNavigate()
  const { createUser, updateUserProfile } = useContext(AuthContext)
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    photoURL: '',
    password: '',
  })

  const location = useLocation()
  const from = location.state?.from?.pathname || '/'

  // Password validation function
  const validatePassword = (password) => {
    const hasUppercase = /[A-Z]/.test(password)
    const hasLowercase = /[a-z]/.test(password)
    const hasMinLength = password.length >= 6

    if (!hasUppercase) {
      return 'Password must contain at least one uppercase letter'
    }
    if (!hasLowercase) {
      return 'Password must contain at least one lowercase letter'
    }
    if (!hasMinLength) {
      return 'Password must be at least 6 characters long'
    }
    return null
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleRegister = async (e) => {
    e.preventDefault()
    setLoading(true)

    const { name, email, photoURL, password } = formData

    // Validate required fields
    if (!name.trim()) {
      toast.error('Name is required')
      setLoading(false)
      return
    }

    if (!email.trim()) {
      toast.error('Email is required')
      setLoading(false)
      return
    }

    // Validate password
    const passwordError = validatePassword(password)
    if (passwordError) {
      toast.error(passwordError)
      setLoading(false)
      return
    }

    try {
      // Create user
      const result = await createUser(email, password)
      // console.log(result)

      // Update profile with name and photo
      if (updateUserProfile) {
        await updateUserProfile(name, photoURL || '')
      }

      toast.success('Registration successful! Welcome to Food Expiry Tracker!')
      navigate(from)
    } catch (error) {
      console.error('Registration error:', error)
      toast.error(error.message || 'Registration failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 py-12 px-4 sm:px-6 lg:px-8'>
      <div className='max-w-6xl mx-auto'>
        <div className='text-center'>
          <Logo />
        </div>
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-8 items-center'>
          {/* Left Side - Animation */}
          <div className='hidden lg:flex flex-col items-center justify-center space-y-6'>
            <div className='text-center space-y-4'>
              <h2 className='text-4xl font-bold text-gray-800'>
                Join Food Expiry Tracker
              </h2>
              <p className='text-lg text-gray-600 max-w-md'>
                Track your food items, reduce waste, and never let food expire
                again. Start your journey to a more organized kitchen today!
              </p>
            </div>
            <div className='w-80 h-80'>
              <Lottie
                animationData={registerAnimation}
                loop={true}
                className='w-full h-full'
              />
            </div>
          </div>

          {/* Right Side - Registration Form */}
          <div className='w-full max-w-md mx-auto'>
            <div className='bg-white rounded-2xl shadow-xl p-8 border border-gray-100'>
              {/* Header */}
              <div className='text-center mb-8'>
                <div className='mx-auto w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center mb-4'>
                  <User className='w-8 h-8 text-white' />
                </div>

                <h1 className='text-3xl font-bold text-gray-800 mb-2'>
                  Create Account
                </h1>
                <p className='text-gray-600'>
                  Join us to start tracking your food items
                </p>
              </div>

              {/* Mobile Animation */}
              <div className='lg:hidden flex justify-center mb-6'>
                <div className='w-32 h-32'>
                  <Lottie
                    animationData={registerAnimation}
                    loop={true}
                    className='w-full h-full'
                  />
                </div>
              </div>

              {/* Registration Form */}
              <form onSubmit={handleRegister} className='space-y-6 text-black'>
                {/* Name Field */}
                <div>
                  <label className='block text-sm font-medium text-gray-700 mb-2'>
                    Full Name *
                  </label>
                  <div className='relative'>
                    <User className='absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400' />
                    <input
                      type='text'
                      name='name'
                      value={formData.name}
                      onChange={handleInputChange}
                      className='w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200'
                      placeholder='Enter your full name'
                      required
                    />
                  </div>
                </div>

                {/* Email Field */}
                <div>
                  <label className='block text-sm font-medium text-gray-700 mb-2'>
                    Email Address *
                  </label>
                  <div className='relative'>
                    <Mail className='absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400' />
                    <input
                      type='email'
                      name='email'
                      value={formData.email}
                      onChange={handleInputChange}
                      className='w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200'
                      placeholder='Enter your email'
                      required
                    />
                  </div>
                </div>

                {/* Photo URL Field */}
                <div>
                  <label className='block text-sm font-medium text-gray-700 mb-2'>
                    Photo URL (Optional)
                  </label>
                  <div className='relative'>
                    <Camera className='absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400' />
                    <input
                      type='url'
                      name='photoURL'
                      value={formData.photoURL}
                      onChange={handleInputChange}
                      className='w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200'
                      placeholder='Enter photo URL'
                    />
                  </div>
                </div>

                {/* Password Field */}
                <div>
                  <label className='block text-sm font-medium text-gray-700 mb-2'>
                    Password *
                  </label>
                  <div className='relative'>
                    <Lock className='absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400' />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      name='password'
                      value={formData.password}
                      onChange={handleInputChange}
                      className='w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200'
                      placeholder='Create a strong password'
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
                  <div className='mt-2'>
                    <p className='text-xs text-gray-500'>
                      Password must contain:
                    </p>
                    <ul className='text-xs text-gray-500 mt-1 space-y-1'>
                      <li className='flex items-center'>
                        <span
                          className={`w-2 h-2 rounded-full mr-2 ${
                            /[A-Z]/.test(formData.password)
                              ? 'bg-green-500'
                              : 'bg-gray-300'
                          }`}
                        ></span>
                        At least one uppercase letter
                      </li>
                      <li className='flex items-center'>
                        <span
                          className={`w-2 h-2 rounded-full mr-2 ${
                            /[a-z]/.test(formData.password)
                              ? 'bg-green-500'
                              : 'bg-gray-300'
                          }`}
                        ></span>
                        At least one lowercase letter
                      </li>
                      <li className='flex items-center'>
                        <span
                          className={`w-2 h-2 rounded-full mr-2 ${
                            formData.password.length >= 6
                              ? 'bg-green-500'
                              : 'bg-gray-300'
                          }`}
                        ></span>
                        At least 6 characters long
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Register Button */}
                <button
                  type='submit'
                  disabled={loading}
                  className='w-full bg-gradient-to-r from-green-500 to-blue-500 text-white font-semibold py-3 px-4 rounded-lg hover:from-green-600 hover:to-blue-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transform transition-all duration-200 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none'
                >
                  {loading ? (
                    <div className='flex items-center justify-center'>
                      <div className='animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2'></div>
                      Creating Account...
                    </div>
                  ) : (
                    'Create Account'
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

                {/* Login Link */}
                <div className='text-center'>
                  <p className='text-sm text-gray-600'>
                    Already have an account?{' '}
                    <Link
                      to='/login'
                      state={{ from: location.state?.from }}
                      className='font-medium text-green-600 hover:text-green-500 transition-colors'
                    >
                      Sign in here
                    </Link>
                  </p>
                </div>
              </form>
            </div>

            {/* Features */}
            <div className='mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4'>
              <div className='text-center'>
                <div className='w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-2'>
                  <span className='text-2xl'>🍎</span>
                </div>
                <p className='text-sm text-gray-600'>Track Food Items</p>
              </div>
              <div className='text-center'>
                <div className='w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-2'>
                  <span className='text-2xl'>⏰</span>
                </div>
                <p className='text-sm text-gray-600'>Expiry Alerts</p>
              </div>
              <div className='text-center'>
                <div className='w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-2'>
                  <span className='text-2xl'>♻️</span>
                </div>
                <p className='text-sm text-gray-600'>Reduce Waste</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Register
