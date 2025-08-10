import React, { useState, useEffect } from 'react'
import { Check, Trash2, ShoppingCart } from 'lucide-react'

const Shopping = () => {
  const [items, setItems] = useState([])
  const [name, setName] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [category, setCategory] = useState('Grocery')

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('shoppingList')
    if (saved) {
      setItems(JSON.parse(saved))
    }
  }, [])

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('shoppingList', JSON.stringify(items))
  }, [items])

  const addItem = () => {
    if (!name.trim()) return
    const newItem = {
      id: Date.now(),
      name,
      quantity,
      category,
      purchased: false,
    }
    setItems([...items, newItem])
    setName('')
    setQuantity(1)
  }

  const togglePurchased = (id) => {
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, purchased: !item.purchased } : item
      )
    )
  }

  const deleteItem = (id) => {
    setItems(items.filter((item) => item.id !== id))
  }

  return (
    <div className='p-6 max-w-5xl mx-auto'>
      <h1 className='text-3xl font-bold mb-6 flex items-center gap-2'>
        <ShoppingCart className='w-7 h-7 text-green-500' /> Shopping List
      </h1>

      {/* Add Item Form */}
      <div className='bg-white shadow-lg p-4 rounded-lg flex flex-col sm:flex-row gap-4 mb-6'>
        <input
          type='text'
          placeholder='Item name...'
          className='border p-2 rounded-lg flex-1'
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type='number'
          min='1'
          className='border p-2 rounded-lg w-20'
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className='border p-2 rounded-lg'
        >
          <option value='Grocery'>Grocery</option>
          <option value='Vegetables'>Vegetables</option>
          <option value='Fruits'>Fruits</option>
          <option value='Dairy'>Dairy</option>
          <option value='Snacks'>Snacks</option>
        </select>
        <button
          onClick={addItem}
          className='bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg'
        >
          Add
        </button>
      </div>

      {/* Shopping List */}
      {items.length === 0 ? (
        <p className='text-gray-500'>No items in the list.</p>
      ) : (
        <div className='grid gap-4'>
          {items.map((item) => (
            <div
              key={item.id}
              className={`flex justify-between items-center p-4 rounded-lg shadow ${
                item.purchased ? 'bg-green-100' : 'bg-white'
              }`}
            >
              <div>
                <p
                  className={`text-lg font-semibold ${
                    item.purchased ? 'line-through text-gray-500' : ''
                  }`}
                >
                  {item.name} ({item.quantity})
                </p>
                <p className='text-sm text-gray-500'>{item.category}</p>
              </div>
              <div className='flex gap-2'>
                <button
                  onClick={() => togglePurchased(item.id)}
                  className='bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-lg'
                >
                  <Check className='w-4 h-4' />
                </button>
                <button
                  onClick={() => deleteItem(item.id)}
                  className='bg-red-500 hover:bg-red-600 text-white p-2 rounded-lg'
                >
                  <Trash2 className='w-4 h-4' />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Shopping
