import React, { useState, useEffect } from 'react'
import {
  FileText,
  Calendar,
  User,
  ArrowLeft,
  Trash2,
  Clock,
  AlertCircle,
  Package,
} from 'lucide-react'

// Mock useAuth hook - replace with your actual implementation
const useAuth = () => {
  return {
    user: {
      email: 'user@example.com',
      getIdToken: async () => 'mock-token',
    },
  }
}

const FoodNotesDisplay = () => {
  // Mock data - replace with your actual routing solution
  const foodId = '676015e5bbfc1ef7e2b9f123' // Sample food ID
  const { user } = useAuth()

  const [notesData, setNotesData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [deletingNoteId, setDeletingNoteId] = useState(null)

  // Fetch notes data
  useEffect(() => {
    const fetchNotes = async () => {
      try {
        setLoading(true)
        const token = await user.getIdToken()

        const response = await fetch(
          `https://food-expiry.vercel.app/foods/${foodId}/notes`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              'Content-Type': 'application/json',
            },
          }
        )

        if (!response.ok) {
          throw new Error('Failed to fetch notes')
        }

        const data = await response.json()
        setNotesData(data)
      } catch (err) {
        setError(err.message)
        console.error('Error fetching notes:', err)
      } finally {
        setLoading(false)
      }
    }

    if (user && foodId) {
      fetchNotes()
    }
  }, [user, foodId])

  // Delete note function
  const handleDeleteNote = async (noteId) => {
    if (!window.confirm('Are you sure you want to delete this note?')) {
      return
    }

    try {
      setDeletingNoteId(noteId)
      const token = await user.getIdToken()

      const response = await fetch(
        `https://food-expiry.vercel.app/foods/${foodId}/notes/${noteId}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      )

      if (!response.ok) {
        throw new Error('Failed to delete note')
      }

      // Remove the note from local state
      setNotesData((prevData) => ({
        ...prevData,
        notes: prevData.notes.filter((note) => note._id !== noteId),
      }))

      alert('Note deleted successfully!')
    } catch (err) {
      // console.error('Error deleting note:', err)
      alert('Failed to delete note. Please try again.')
    } finally {
      setDeletingNoteId(null)
    }
  }

  // Format date helper
  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  const formatTime = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  if (loading) {
    return (
      <div className='min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center'>
        <div className='text-center'>
          <div className='animate-spin rounded-full h-16 w-16 border-b-2 border-blue-500 mx-auto mb-4'></div>
          <p className='text-gray-600'>Loading notes...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className='min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center'>
        <div className='bg-white rounded-2xl shadow-xl p-8 max-w-md mx-auto text-center'>
          <AlertCircle className='w-16 h-16 text-red-500 mx-auto mb-4' />
          <h2 className='text-2xl font-bold text-gray-800 mb-2'>Error</h2>
          <p className='text-gray-600 mb-6'>{error}</p>
          <button
            onClick={() => window.history.back()}
            className='bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-2 rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-200'
          >
            Go Back
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50'>
      <div className='container mx-auto px-4 py-8'>
        <div className='max-w-4xl mx-auto'>
          {/* Header */}
          <div className='flex items-center mb-8'>
            <button
              onClick={() => window.history.back()}
              className='mr-4 p-2 rounded-lg bg-white shadow-md hover:shadow-lg transition-all duration-200'
            >
              <ArrowLeft className='w-6 h-6 text-gray-600' />
            </button>
            <div>
              <h1 className='text-4xl font-bold text-gray-800 mb-2'>
                Food Notes
              </h1>
              {notesData?.foodTitle && (
                <p className='text-xl text-gray-600 flex items-center'>
                  <Package className='w-5 h-5 mr-2' />
                  {notesData.foodTitle}
                </p>
              )}
              <div className='w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mt-2'></div>
            </div>
          </div>

          {/* Notes Content */}
          <div className='bg-white rounded-2xl shadow-xl p-8'>
            <div className='flex items-center justify-between mb-6'>
              <div className='flex items-center'>
                <FileText className='w-6 h-6 text-gray-500 mr-3' />
                <h3 className='text-2xl font-bold text-gray-800'>
                  All Notes ({notesData?.notes?.length || 0})
                </h3>
              </div>

              {/* Permission indicator */}
              {notesData?.canAddNote ? (
                <span className='px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium'>
                  Your Food Item
                </span>
              ) : (
                <span className='px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm font-medium'>
                  View Only
                </span>
              )}
            </div>

            {/* Notes List */}
            {notesData?.notes && notesData.notes.length > 0 ? (
              <div className='space-y-6'>
                {notesData.notes.map((note, index) => (
                  <div
                    key={note._id || index}
                    className='bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-xl p-6 hover:shadow-md transition-all duration-200'
                  >
                    <div className='flex justify-between items-start mb-4'>
                      <div className='flex-1'>
                        <p className='text-gray-800 text-lg leading-relaxed mb-3'>
                          {note.text || note}
                        </p>

                        <div className='flex flex-wrap gap-4 text-sm text-gray-600'>
                          {(note.addedDate || note.date) && (
                            <div className='flex items-center'>
                              <Calendar className='w-4 h-4 mr-1' />
                              <span>
                                {formatDate(note.addedDate || note.date)}
                              </span>
                            </div>
                          )}

                          {(note.addedDate || note.date) && (
                            <div className='flex items-center'>
                              <Clock className='w-4 h-4 mr-1' />
                              <span>
                                {formatTime(note.addedDate || note.date)}
                              </span>
                            </div>
                          )}

                          {(note.addedBy || notesData.userEmail) && (
                            <div className='flex items-center'>
                              <User className='w-4 h-4 mr-1' />
                              <span>{note.addedBy || notesData.userEmail}</span>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Delete button - only for owner */}
                      {notesData.canAddNote && note._id && (
                        <button
                          onClick={() => handleDeleteNote(note._id)}
                          disabled={deletingNoteId === note._id}
                          className='ml-4 p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors duration-200 disabled:opacity-50'
                          title='Delete note'
                        >
                          {deletingNoteId === note._id ? (
                            <div className='animate-spin rounded-full h-4 w-4 border-b-2 border-red-500'></div>
                          ) : (
                            <Trash2 className='w-4 h-4' />
                          )}
                        </button>
                      )}
                    </div>

                    {/* Note number */}
                    <div className='text-xs text-gray-400 font-medium'>
                      Note #{index + 1}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className='text-center py-12'>
                <FileText className='w-16 h-16 text-gray-300 mx-auto mb-4' />
                <h3 className='text-xl font-semibold text-gray-500 mb-2'>
                  No Notes Yet
                </h3>
                <p className='text-gray-400'>
                  {notesData?.canAddNote
                    ? "You haven't added any notes to this food item yet."
                    : 'No notes have been added to this food item yet.'}
                </p>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className='flex justify-center space-x-4 mt-8'>
            <button
              onClick={() => window.history.back()}
              className='bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:from-blue-600 hover:to-blue-700 transform hover:scale-105 transition-all duration-200 shadow-lg'
            >
              Back to Food Details
            </button>

            {notesData?.canAddNote && (
              <button
                onClick={() => alert('Navigate to add note section')}
                className='bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-3 rounded-lg font-medium hover:from-green-600 hover:to-green-700 transform hover:scale-105 transition-all duration-200 shadow-lg'
              >
                Add New Note
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default FoodNotesDisplay
