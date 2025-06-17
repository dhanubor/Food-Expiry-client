import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  AlertTriangle,
  Calendar,
  TrendingUp,
  Users,
  Lightbulb,
  Leaf,
  Clock,
  Package,
  BarChart3,
  Target,
  Award,
  ChefHat,
  BookOpen,
} from 'lucide-react'

const wasteTips = [
  {
    icon: <Lightbulb className='w-6 h-6' />,
    title: 'First In, First Out',
    description: 'Use older items before newer ones to prevent expiration.',
    color: 'bg-yellow-500',
  },
  {
    icon: <Package className='w-6 h-6' />,
    title: 'Proper Storage',
    description: 'Store foods in appropriate conditions to extend shelf life.',
    color: 'bg-blue-500',
  },
  {
    icon: <Calendar className='w-6 h-6' />,
    title: 'Regular Checks',
    description: 'Check expiry dates weekly and plan meals accordingly.',
    color: 'bg-green-500',
  },
  {
    icon: <Leaf className='w-6 h-6' />,
    title: 'Repurpose Leftovers',
    description: 'Transform leftovers into new meals to reduce waste.',
    color: 'bg-purple-500',
  },
]

// Custom CountUp Hook
const useCountUp = (end, duration = 2000, start = 0, enabled = false) => {
  const [count, setCount] = useState(start)

  useEffect(() => {
    if (!enabled) return

    let startTime = null
    const startValue = start
    const endValue = end

    const animate = (currentTime) => {
      if (startTime === null) startTime = currentTime
      const timeElapsed = currentTime - startTime
      const progress = Math.min(timeElapsed / duration, 1)

      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4)
      const currentCount = Math.floor(
        startValue + (endValue - startValue) * easeOutQuart
      )

      setCount(currentCount)

      if (progress < 1) {
        requestAnimationFrame(animate)
      } else {
        setCount(endValue)
      }
    }

    requestAnimationFrame(animate)
  }, [end, duration, start, enabled])

  return count
}

// Custom CountUp Component
const CountUp = ({
  end,
  duration = 2000,
  start = 0,
  enabled = false,
  prefix = '',
  suffix = '',
  decimals = 0,
}) => {
  const count = useCountUp(end, duration, start, enabled)

  const formatNumber = (num) => {
    if (decimals > 0) {
      return (num / Math.pow(10, decimals)).toFixed(1)
    }
    return num.toLocaleString()
  }

  return (
    <span>
      {prefix}
      {formatNumber(count)}
      {suffix}
    </span>
  )
}

const WasteStatisticsSection = () => {
  const [startAnimation, setStartAnimation] = useState(false)
  const [showStats, setShowStats] = useState(false)

  const mockStats = {
    totalExpired: 24,
    nearlyExpired: 12,
    totalUsers: 1247,
    wasteReduced: 89,
    moneySaved: 450,
    co2Reduced: 125,
  }

  useEffect(() => {
    // Start showing stats after component mounts
    const timer1 = setTimeout(() => {
      setShowStats(true)
    }, 300)

    // Start count animation after stats are visible
    const timer2 = setTimeout(() => {
      setStartAnimation(true)
    }, 800)

    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
    }
  }, [])

  const statsVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        type: 'spring',
        damping: 15,
        stiffness: 100,
      },
    },
  }

  const pulseVariants = {
    animate: {
      scale: [1, 1.05, 1],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
  }

  const StatCard = ({
    icon,
    value,
    suffix = '',
    prefix = '',
    label,
    color,
    delay = 0,
    duration = 2500,
  }) => (
    <motion.div
      variants={statsVariants}
      initial='hidden'
      animate={showStats ? 'visible' : 'hidden'}
      transition={{ delay }}
      className='bg-white rounded-xl p-6 shadow-lg text-center hover:shadow-xl transition-shadow duration-300'
      whileHover={{ y: -5, scale: 1.02 }}
    >
      <motion.div variants={pulseVariants} animate='animate'>
        {icon}
      </motion.div>
      <div
        className={`text-3xl font-bold ${color} mb-2 min-h-[2.5rem] flex items-center justify-center`}
      >
        <CountUp
          end={value}
          duration={duration}
          enabled={startAnimation}
          prefix={prefix}
          suffix={suffix}
        />
      </div>
      <p className='text-gray-600'>{label}</p>
    </motion.div>
  )

  return (
    <section className='py-16 bg-gradient-to-r from-green-50 to-blue-50'>
      <div className='container mx-auto px-4'>
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className='text-center mb-12'
        >
          <h2 className='text-4xl font-bold text-gray-800 mb-4'>
            Our Impact Statistics
          </h2>
          <p className='text-lg text-gray-600 max-w-2xl mx-auto'>
            Together, we're making a difference in reducing food waste and
            saving money
          </p>
        </motion.div>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12'>
          <StatCard
            icon={<BarChart3 className='w-12 h-12 text-red-500 mx-auto mb-4' />}
            value={mockStats.totalExpired}
            label='Total Expired Items Tracked'
            color='text-red-500'
            delay={0}
            duration={2000}
          />

          <StatCard
            icon={<Clock className='w-12 h-12 text-yellow-500 mx-auto mb-4' />}
            value={mockStats.nearlyExpired}
            label='Nearly Expired Items'
            color='text-yellow-500'
            delay={0.1}
            duration={1800}
          />

          <StatCard
            icon={<Users className='w-12 h-12 text-blue-500 mx-auto mb-4' />}
            value={mockStats.totalUsers}
            label='Active Users'
            color='text-blue-500'
            delay={0.2}
            duration={3000}
          />

          <StatCard
            icon={<Leaf className='w-12 h-12 text-green-500 mx-auto mb-4' />}
            value={mockStats.wasteReduced}
            suffix='%'
            label='Waste Reduction'
            color='text-green-500'
            delay={0.3}
            duration={2200}
          />

          <StatCard
            icon={<Target className='w-12 h-12 text-purple-500 mx-auto mb-4' />}
            value={mockStats.moneySaved}
            prefix='$'
            label='Money Saved This Month'
            color='text-purple-500'
            delay={0.4}
            duration={2800}
          />

          <StatCard
            icon={<Award className='w-12 h-12 text-indigo-500 mx-auto mb-4' />}
            value={mockStats.co2Reduced}
            suffix=' kg'
            label='CO2 Emissions Reduced'
            color='text-indigo-500'
            delay={0.5}
            duration={2400}
          />
        </div>

        {/* Enhanced Tips Section with Additional Animated Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className='bg-white rounded-2xl p-8 shadow-lg'
        >
          <h3 className='text-2xl font-bold text-gray-800 mb-6 text-center'>
            Smart Tips to Reduce Food Waste
          </h3>

          {/* Quick Stats Row with Custom CountUp */}
          <div className='grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg'>
            <motion.div
              className='text-center'
              whileHover={{ scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <div className='text-2xl font-bold text-green-600'>
                <CountUp
                  end={78}
                  duration={3000}
                  enabled={startAnimation}
                  suffix='%'
                />
              </div>
              <p className='text-sm text-gray-600'>Success Rate</p>
            </motion.div>
            <motion.div
              className='text-center'
              whileHover={{ scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <div className='text-2xl font-bold text-blue-600'>
                <CountUp
                  end={15}
                  duration={2800}
                  enabled={startAnimation}
                  suffix=' days'
                />
              </div>
              <p className='text-sm text-gray-600'>Avg. Extension</p>
            </motion.div>
            <motion.div
              className='text-center'
              whileHover={{ scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <div className='text-2xl font-bold text-purple-600'>
                <CountUp end={2340} duration={3200} enabled={startAnimation} />
              </div>
              <p className='text-sm text-gray-600'>Items Saved</p>
            </motion.div>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
            {wasteTips.map((tip, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className='text-center p-4 rounded-lg hover:shadow-md transition-all duration-300 hover:bg-gray-50'
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                  className={`${tip.color} text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 shadow-lg`}
                >
                  {tip.icon}
                </motion.div>
                <h4 className='font-semibold text-gray-800 mb-2'>
                  {tip.title}
                </h4>
                <p className='text-sm text-gray-600'>{tip.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Global Impact Section with Impressive Numbers */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className='mt-8 bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 rounded-2xl p-8 text-white text-center overflow-hidden relative'
        >
          <motion.div
            animate={{
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: 'linear',
            }}
            className='absolute inset-0 bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 opacity-20'
          />
          <div className='relative z-10'>
            <h3 className='text-2xl font-bold mb-6'>Global Impact This Year</h3>
            <div className='grid grid-cols-1 md:grid-cols-4 gap-6'>
              <motion.div
                whileHover={{ scale: 1.1 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <div className='text-3xl font-bold mb-2'>
                  <CountUp
                    end={15420}
                    duration={4000}
                    enabled={startAnimation}
                  />
                </div>
                <p className='text-sm opacity-90'>Meals Saved</p>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.1 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <div className='text-3xl font-bold mb-2'>
                  <CountUp
                    end={89}
                    duration={3500}
                    enabled={startAnimation}
                    prefix='$'
                    suffix='K'
                  />
                </div>
                <p className='text-sm opacity-90'>Money Saved</p>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.1 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <div className='text-3xl font-bold mb-2'>
                  <CountUp
                    end={32}
                    duration={3800}
                    enabled={startAnimation}
                    suffix=' tons'
                    decimals={1}
                  />
                </div>
                <p className='text-sm opacity-90'>CO2 Prevented</p>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.1 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <div className='text-3xl font-bold mb-2'>
                  <CountUp end={156} duration={4200} enabled={startAnimation} />
                </div>
                <p className='text-sm opacity-90'>Cities Reached</p>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Achievement Badges */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.8, duration: 0.6 }}
          className='mt-8 text-center'
        >
          <h4 className='text-xl font-bold text-gray-800 mb-4'>
            Monthly Achievements
          </h4>
          <div className='flex flex-wrap justify-center gap-4'>
            {[
              { label: 'Zero Waste Days', value: 7, color: 'bg-green-500' },
              { label: 'Perfect Weeks', value: 3, color: 'bg-blue-500' },
              { label: 'Streak Record', value: 21, color: 'bg-purple-500' },
            ].map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, rotate: -180 }}
                animate={{ opacity: 1, rotate: 0 }}
                transition={{ delay: 2 + index * 0.2, duration: 0.8 }}
                whileHover={{ scale: 1.1, rotate: 5 }}
                className={`${achievement.color} text-white px-6 py-3 rounded-full shadow-lg`}
              >
                <div className='text-lg font-bold'>
                  <CountUp
                    end={achievement.value}
                    duration={2000}
                    enabled={startAnimation}
                  />
                </div>
                <div className='text-xs opacity-90'>{achievement.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default WasteStatisticsSection
