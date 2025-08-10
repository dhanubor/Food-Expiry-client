import React, { useState, useEffect } from 'react'
import { Search } from 'lucide-react'

const dummyRecipes = [
  {
    id: 1,
    title: 'Vegetable Pasta',
    image: 'https://source.unsplash.com/400x300/?pasta',
    time: '30 mins',
    difficulty: 'Easy',
    category: 'Lunch',
  },
  {
    id: 2,
    title: 'Chocolate Cake',
    image: 'https://source.unsplash.com/400x300/?cake',
    time: '1 hr',
    difficulty: 'Medium',
    category: 'Dessert',
  },
  {
    id: 3,
    title: 'Avocado Toast',
    image: 'https://source.unsplash.com/400x300/?toast',
    time: '10 mins',
    difficulty: 'Easy',
    category: 'Breakfast',
  },
]

const Recipes = () => {
  const [recipes, setRecipes] = useState(dummyRecipes)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')

  useEffect(() => {
    let filtered = dummyRecipes

    if (category !== 'All') {
      filtered = filtered.filter((r) => r.category === category)
    }

    if (search) {
      filtered = filtered.filter((r) =>
        r.title.toLowerCase().includes(search.toLowerCase())
      )
    }

    setRecipes(filtered)
  }, [search, category])

  return (
    <div className='p-6 max-w-7xl mx-auto text-black'>
      <h1 className='text-3xl font-bold mb-6 text-center'>🍳 Recipes</h1>

      {/* Search & Filter */}
      <div className='flex flex-col md:flex-row justify-between gap-4 mb-6'>
        <div className='flex items-center bg-white shadow p-2 rounded-lg flex-1'>
          <Search className='text-gray-500 mr-2' />
          <input
            type='text'
            placeholder='Search recipes...'
            className='outline-none flex-1'
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className='p-2 rounded-lg border shadow bg-white'
        >
          <option value='All'>All Categories</option>
          <option value='Breakfast'>Breakfast</option>
          <option value='Lunch'>Lunch</option>
          <option value='Dinner'>Dinner</option>
          <option value='Dessert'>Dessert</option>
        </select>
      </div>

      {/* Recipe Grid */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
        {recipes.map((recipe) => (
          <div
            key={recipe.id}
            className='bg-white shadow-lg rounded-xl overflow-hidden hover:scale-105 transition-transform'
          >
            <img
              src={recipe.image}
              alt={recipe.title}
              className='w-full h-48 object-cover'
            />
            <div className='p-4'>
              <h2 className='text-xl font-bold'>{recipe.title}</h2>
              <p className='text-gray-500'>
                {recipe.time} • {recipe.difficulty}
              </p>
              <button className='mt-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-2 rounded-lg hover:shadow-lg transition'>
                View Recipe
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* No Results */}
      {recipes.length === 0 && (
        <p className='text-center text-gray-500 mt-10'>No recipes found.</p>
      )}
    </div>
  )
}

export default Recipes
