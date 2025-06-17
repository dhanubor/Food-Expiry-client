import React, { useState, useEffect } from 'react'
import { useLoaderData } from 'react-router'
import {
  Calendar,
  Clock,
  Mail,
  Package,
  Tag,
  FileText,
  Plus,
  AlertCircle,
} from 'lucide-react'
import { Link } from 'react-router'
import useAuth from '../../hooks/useAuth' // Assuming this hook exists

const FoodDetails = () => {
  const food = useLoaderData()
  const { user } = useAuth()
  const [newNote, setNewNote] = useState('')
  const [notes, setNotes] = useState(food.notes || [])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [countdown, setCountdown] = useState('')

  // Check if current user can add notes (only the user who added the food)
  const canAddNote = user && user.email === food.userEmail

  // Calculate days until expiry
  const today = new Date()
  const expiry = new Date(food.expiryDate)
  const daysUntilExpiry = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24))

  // Real-time countdown effect
  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date()
      const expiryDate = new Date(food.expiryDate)
      const timeLeft = expiryDate - now

      if (timeLeft <= 0) {
        setCountdown('Expired')
        return
      }

      const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24))
      const hours = Math.floor(
        (timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      )
      const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60))
      const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000)

      if (days > 0) {
        setCountdown(`${days}d ${hours}h ${minutes}m ${seconds}s`)
      } else if (hours > 0) {
        setCountdown(`${hours}h ${minutes}m ${seconds}s`)
      } else if (minutes > 0) {
        setCountdown(`${minutes}m ${seconds}s`)
      } else {
        setCountdown(`${seconds}s`)
      }
    }

    updateCountdown()
    const interval = setInterval(updateCountdown, 1000)

    return () => clearInterval(interval)
  }, [food.expiryDate])

  const getExpiryStatus = () => {
    if (daysUntilExpiry < 0)
      return { text: 'Expired', color: 'text-red-600 bg-red-50' }
    if (daysUntilExpiry <= 3)
      return { text: 'Expires Soon', color: 'text-orange-600 bg-orange-50' }
    return { text: 'Fresh', color: 'text-green-600 bg-green-50' }
  }

  const expiryStatus = getExpiryStatus()

  const handleAddNote = async (e) => {
    e.preventDefault()
    if (!newNote.trim() || !canAddNote) return

    setIsSubmitting(true)
    try {
      const token = await user.getIdToken()
      const response = await fetch(
        `https://food-expiry.vercel.app/foods/${food._id}/notes`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            note: newNote.trim(),
            addedDate: new Date().toISOString(),
            addedBy: user.email,
          }),
        }
      )

      if (response.ok) {
        const updatedFood = await response.json()
        setNotes(updatedFood.notes || [])
        setNewNote('')
        alert('Note added successfully!')
      } else {
        throw new Error('Failed to add note')
      }
    } catch (error) {
      // console.error('Error adding note:', error)
      alert('Failed to add note. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50'>
      <div className='container mx-auto px-4 py-8'>
        <div className='max-w-4xl mx-auto'>
          {/* Header */}
          <div className='text-center mb-8'>
            <h1 className='text-4xl font-bold text-gray-800 mb-2'>
              Food Details
            </h1>
            <div className='w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full'></div>
          </div>

          {/* Main Content Card */}
          <div className='bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300'>
            <div className='md:flex'>
              {/* Image Section */}
              <div className='md:w-1/2 relative'>
                <img
                  src={food.foodImage}
                  alt={food.foodTitle}
                  className='w-full h-80 md:h-full object-cover'
                />
                <div className='absolute top-4 right-4'>
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${expiryStatus.color}`}
                  >
                    {expiryStatus.text}
                  </span>
                </div>
                {/* Countdown Display */}
                <div className='absolute bottom-4 left-4 bg-black bg-opacity-70 text-white px-3 py-2 rounded-lg'>
                  <div className='text-xs font-medium'>Time remaining:</div>
                  <div className='text-lg font-bold'>{countdown}</div>
                </div>
              </div>

              {/* Content Section */}
              <div className='md:w-1/2 p-8'>
                <div className='mb-6'>
                  <h2 className='text-3xl font-bold text-gray-800 mb-2'>
                    {food.foodTitle}
                  </h2>
                  <span className='inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium'>
                    {food.category}
                  </span>
                </div>

                <p className='text-gray-600 mb-6 leading-relaxed'>
                  {food.description}
                </p>

                {/* Details Grid */}
                <div className='space-y-4'>
                  <div className='flex items-center text-gray-700'>
                    <Package className='w-5 h-5 text-blue-500 mr-3' />
                    <span className='font-medium'>Quantity:</span>
                    <span className='ml-2'>{food.quantity}</span>
                  </div>

                  <div className='flex items-center text-gray-700'>
                    <Calendar className='w-5 h-5 text-green-500 mr-3' />
                    <span className='font-medium'>Expiry Date:</span>
                    <span className='ml-2'>
                      {new Date(food.expiryDate).toLocaleDateString()}
                    </span>
                    <span className='ml-2 text-sm text-gray-500'>
                      (
                      {daysUntilExpiry > 0
                        ? `${daysUntilExpiry} days left`
                        : `Expired ${Math.abs(daysUntilExpiry)} days ago`}
                      )
                    </span>
                  </div>

                  <div className='flex items-center text-gray-700'>
                    <Clock className='w-5 h-5 text-purple-500 mr-3' />
                    <span className='font-medium'>Added:</span>
                    <span className='ml-2'>
                      {new Date(food.addedDate).toLocaleDateString()}
                    </span>
                  </div>

                  <div className='flex items-center text-gray-700'>
                    <Mail className='w-5 h-5 text-orange-500 mr-3' />
                    <span className='font-medium'>Added by:</span>
                    <span className='ml-2'>{food.userEmail}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Notes Section */}
          <div className='bg-white rounded-2xl shadow-xl mt-8 p-8'>
            <div className='flex items-center mb-6'>
              <FileText className='w-6 h-6 text-gray-500 mr-3' />
              <h3 className='text-2xl font-bold text-gray-800'>Notes</h3>
            </div>

            {/* Existing Notes */}
            {notes.length > 0 ? (
              <div className='space-y-4 mb-8'>
                {notes.map((note, index) => (
                  <div
                    key={index}
                    className='bg-gray-50 border-l-4 border-blue-500 p-4 rounded-r-lg'
                  >
                    <p className='text-gray-700 mb-2'>{note.text || note}</p>
                    {note.addedDate && (
                      <p className='text-xs text-gray-500'>
                        Added on {new Date(note.addedDate).toLocaleDateString()}{' '}
                        at {new Date(note.addedDate).toLocaleTimeString()}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className='text-gray-500 italic mb-8'>No notes added yet</p>
            )}

            {/* Add Note Form */}
            {!canAddNote && (
              <div className='bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6'>
                <div className='flex items-center'>
                  <AlertCircle className='w-5 h-5 text-yellow-600 mr-2' />
                  <p className='text-yellow-800 text-sm'>
                    Only the user who added this food item can add notes.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleAddNote} className='space-y-4'>
              <div>
                <label
                  htmlFor='note'
                  className='block text-sm font-medium text-gray-700 mb-2'
                >
                  Add a Note
                </label>
                <textarea
                  id='note'
                  rows={4}
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  disabled={!canAddNote}
                  placeholder={
                    canAddNote
                      ? 'Write your note here...'
                      : 'You can only add notes to your own food items'
                  }
                  className={`w-full px-3 py-2 border border-gray-300 rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none ${
                    !canAddNote ? 'bg-gray-100 cursor-not-allowed' : ''
                  }`}
                />
              </div>

              <div className='flex items-center justify-between'>
                <p className='text-sm text-gray-500'>
                  Note will be posted on: {new Date().toLocaleDateString()} at{' '}
                  {new Date().toLocaleTimeString()}
                </p>
                <button
                  type='submit'
                  disabled={!canAddNote || !newNote.trim() || isSubmitting}
                  className={`inline-flex items-center px-6 py-2 rounded-lg font-medium transition-all duration-200 ${
                    canAddNote && newNote.trim() && !isSubmitting
                      ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700 transform hover:scale-105 shadow-lg'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  <Plus className='w-4 h-4 mr-2' />
                  {isSubmitting ? 'Adding...' : 'Add Note'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FoodDetails
