import React, { useEffect, useState } from 'react'
import useAuth from '../../hooks/useAuth'
import MyItemList from './MyItemList'

const MyItems = () => {
  const { user } = useAuth()
  const [foods, setFoods] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchFoods = async () => {
      try {
        if (user) {
          const token = await user.getIdToken()
          // console.log(token)
          const res = await fetch(
            `https://food-expiry.vercel.app/foods-by-email?email=${user.email}`,
            {
              headers: {
                authorization: `Bearer ${token}`,
              },
            }
          )
          const data = await res.json()
          setFoods(data)
        }
      } catch (error) {
        // console.error('Error fetching foods:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchFoods()
  }, [user])

  // Handle food update
  const handleFoodUpdate = (updatedFood) => {
    setFoods((prevFoods) =>
      prevFoods.map((food) =>
        food._id === updatedFood._id ? updatedFood : food
      )
    )
  }

  // Handle food delete
  const handleFoodDelete = (deletedFoodId) => {
    setFoods((prevFoods) =>
      prevFoods.filter((food) => food._id !== deletedFoodId)
    )
  }

  if (loading)
    return (
      <div className='flex justify-center items-center py-8'>
        <div className='text-gray-600'>Loading your applications...</div>
      </div>
    )

  return (
    <div className='mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50 min-h-screen'>
      <h3 className='text-lg font-semibold mb-4 text-black'>
        Add New Food Item
      </h3>
      <div className='bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm'>
        <div className='overflow-x-auto'>
          <table className='w-full'>
            <thead className='bg-gray-50 border-b border-gray-200'>
              <tr>
                <th className='text-left py-3 px-4 font-medium text-gray-900'>
                  Food Item
                </th>
                <th className='text-left py-3 px-4 font-medium text-gray-900'>
                  Category
                </th>
                <th className='text-left py-3 px-4 font-medium text-gray-900'>
                  Quantity
                </th>
                <th className='text-left py-3 px-4 font-medium text-gray-900'>
                  Expiry Date
                </th>
                <th className='text-left py-3 px-4 font-medium text-gray-900'>
                  Status
                </th>
                <th className='text-left py-3 px-4 font-medium text-gray-900'>
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className='divide-y divide-gray-200'>
              {foods.map((food) => (
                <MyItemList
                  food={food}
                  key={food._id}
                  onUpdate={handleFoodUpdate}
                  onDelete={handleFoodDelete}
                />
              ))}
            </tbody>
          </table>
        </div>
        {foods.length === 0 && !loading && (
          <div className='text-center py-8 text-gray-500'>
            No food items found. Add some items to get started!
          </div>
        )}
      </div>
    </div>
  )
}

export default MyItems
