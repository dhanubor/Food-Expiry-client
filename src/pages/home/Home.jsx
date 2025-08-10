import React, { Suspense } from 'react'
import Banner from './Banner'
import NearlyExpiryItems from './NearlyExpiryItems'
import ExpiredFoodSection from './ExpiredFoodSection'
import WasteStatisticsSection from './WasteStatisticsSection'
import RecipeSuggestionsSection from './RecipeSuggestionsSection'
import HeroSection from './HeroSection'

const Home = () => {
  const foodsPromise = fetch('https://food-expiry.vercel.app/foods').then(
    (res) => res.json()
  )
  return (
    <div>
      {/* <HeroSection /> */}
      <Banner />
      <Suspense fallback={'loading ..........'}>
        <NearlyExpiryItems foodsPromise={foodsPromise} />
      </Suspense>
      {/* <ExpiredFoodSection /> */}
      <WasteStatisticsSection />
      <RecipeSuggestionsSection />
    </div>
  )
}

export default Home
