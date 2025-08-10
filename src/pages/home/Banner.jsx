import React from 'react'
import { Carousel } from 'react-responsive-carousel'
import 'react-responsive-carousel/lib/styles/carousel.min.css'

import frist from '../../assets/Food-1.jpg'
import secound from '../../assets/food-2.webp'
import third from '../../assets/images-2.jpeg'

const bannerItems = [
  {
    id: 1,
    title: 'Stop Food Waste, Save Money',
    description:
      'Track expiry dates, get smart alerts, and reduce food waste by up to 40% with our intelligent food management system.',
    image: frist,
  },
  {
    id: 2,
    title: 'Eat Fresh, Stay Healthy',
    description:
      'Keep your food fresh for longer and improve your health with our smart food tracking solution.',
    image: secound,
  },
  {
    id: 3,
    title: 'Smart Alerts for Expiry Dates',
    description:
      'Never let your groceries go to waste again! Get timely reminders and manage your kitchen smarter.',
    image: third,
  },
]

const Banner = () => {
  return (
    <section className='w-full'>
      <Carousel
        autoPlay
        infiniteLoop
        showThumbs={false}
        showStatus={false}
        interval={4000}
        transitionTime={800}
        swipeable
        emulateTouch
      >
        {bannerItems.map((item) => (
          <div
            key={item.id}
            className='relative w-full h-[400px] md:h-[450px] lg:h-[500px] flex items-center'
          >
            {/* Background Image */}
            <img
              src={frist}
              alt='Background'
              className='absolute inset-0 w-full h-full object-cover opacity-20 '
            /> 
            {/* Overlay */}
            <div className='absolute inset-0  bg-opacity-50'></div>

            {/* Content */}
            <div className='relative z-10 max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center gap-8'>
              {/* Left Content */}
              <div className='flex-1 text-black'>
                <h1 className='text-3xl md:text-5xl text-start font-bold leading-snug md:leading-tight'>
                  {item.title.split(',')[0]},
                  <span className='text-green-600'>
                    {item.title.split(',')[1]}
                  </span>
                </h1>
                <p className='mt-4  text-base text-start md:text-lg text-black max-w-lg'>
                  {item.description}
                </p>

                <div className='mt-6 flex flex-wrap gap-4'>
                  <button className='px-5 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-900 transition-all shadow-md'>
                    🚀 Start Free Trial
                  </button>
                  <button className='px-5 py-3 border border-blacktext-white font-semibold rounded-lg hover:bg-white hover:text-green-700 transition-all shadow-md'>
                    ▶ Watch Demo
                  </button>
                </div>
              </div>

              {/* Right Image */}
              <div className='flex-1 hidden md:block'>
                <img
                  src={item.image}
                  alt={item.title}
                  className='w-full max-w-md rounded-xl shadow-lg hover:scale-105 transition-transform duration-500'
                />
              </div>
            </div>
          </div>
        ))}
      </Carousel>
    </section>
  )
}

export default Banner
