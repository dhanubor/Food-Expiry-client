import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import useAuth from '../../hooks/useAuth'
import axios from 'axios'
import Swal from 'sweetalert2'

const AddNotes = () => {
  const { id } = useParams()
  const { user } = useAuth()
  const [isLoading, setIsLoading] = useState(false)
  const [note, setNote] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!note.trim()) {
      Swal.fire({
        icon: 'warning',
        title: 'Empty Note',
        text: 'Please write a note before submitting',
        confirmButtonColor: '#3B82F6',
      })

      return
    }

    setIsLoading(true)

    const noteApplication = {
      id,
      applicant: user.email,
      note: note.trim(),
      postedDate: new Date().toISOString(),
    }

    try {
      const res = await axios.post(
        'https://food-expiry.vercel.app/notes',
        noteApplication
      )

      if (res.data.insertedId) {
        Swal.fire({
          position: 'center',
          icon: 'success',
          title: 'Note Added Successfully!',
          text: 'Your note has been saved',
          showConfirmButton: false,
          timer: 2000,
          background: '#f0f9ff',
          color: '#1e40af',
        })
        setNote('') // Clear the form
        navigate('/myNotes')
      }
    } catch (error) {
      // console.error(error)
      Swal.fire({
        icon: 'error',
        title: 'Something went wrong!',
        text: 'Failed to save your note. Please try again.',
        confirmButtonColor: '#EF4444',
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 py-8 px-4'>
      <div className='max-w-2xl mx-auto'>
        {/* Header Section */}
        <div className='text-center mb-8'>
          <div className='inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4'>
            <svg
              className='w-8 h-8 text-blue-600'
              fill='none'
              stroke='currentColor'
              viewBox='0 0 24 24'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth='2'
                d='M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z'
              />
            </svg>
          </div>
          <h1 className='text-4xl font-bold text-gray-800 mb-2'>
            Add Food Note
          </h1>
          <p className='text-gray-600 text-lg'>
            Share your thoughts and tips about this food item
          </p>
        </div>

        {/* Form Card */}
        <div className='bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden'>
          <div className='bg-gradient-to-r from-blue-600 to-green-600 px-6 py-4'>
            <h2 className='text-xl font-semibold text-white flex items-center'>
              <svg
                className='w-6 h-6 mr-2'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth='2'
                  d='M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253'
                />
              </svg>
              Write Your Note
            </h2>
          </div>

          <form onSubmit={handleSubmit} className='p-6 space-y-6'>
            {/* User Info Display */}
            <div className='bg-gray-50 rounded-lg p-4 border-l-4 border-blue-500'>
              <div className='flex items-center space-x-3'>
                <div className='w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center'>
                  <svg
                    className='w-5 h-5 text-blue-600'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth='2'
                      d='M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z'
                    />
                  </svg>
                </div>
                <div>
                  <p className='text-sm text-gray-600'>Writing as:</p>
                  <p className='font-medium text-gray-800'>{user?.email}</p>
                </div>
              </div>
            </div>

            {/* Note Input */}
            <div className='space-y-2'>
              <label
                htmlFor='note'
                className='block text-sm font-semibold text-gray-700 mb-2'
              >
                Your Note *
              </label>
              <div className='relative'>
                <textarea
                  id='note'
                  name='note'
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder='Share your experience, storage tips, recipes, or any helpful information about this food item...'
                  rows='6'
                  className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none text-gray-700 placeholder-gray-400'
                  disabled={isLoading}
                />
                <div className='absolute bottom-3 right-3 text-xs text-gray-400'>
                  {note.length}/500
                </div>
              </div>
              <p className='text-xs text-gray-500 mt-1'>
                Maximum 500 characters. Be helpful and respectful in your notes.
              </p>
            </div>

            {/* Submit Button */}
            <div className='flex justify-end pt-4'>
              <button
                type='submit'
                disabled={isLoading || !note.trim()}
                className={`
                  px-8 py-3 rounded-lg font-semibold text-white transition-all duration-200 flex items-center space-x-2
                  ${
                    isLoading || !note.trim()
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 transform hover:scale-105 shadow-lg hover:shadow-xl'
                  }
                `}
              >
                {isLoading ? (
                  <>
                    <svg
                      className='animate-spin w-4 h-4'
                      fill='none'
                      viewBox='0 0 24 24'
                    >
                      <circle
                        className='opacity-25'
                        cx='12'
                        cy='12'
                        r='10'
                        stroke='currentColor'
                        strokeWidth='4'
                      ></circle>
                      <path
                        className='opacity-75'
                        fill='currentColor'
                        d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'
                      ></path>
                    </svg>
                    <span>Submitting...</span>
                  </>
                ) : (
                  <>
                    <svg
                      className='w-4 h-4'
                      fill='none'
                      stroke='currentColor'
                      viewBox='0 0 24 24'
                    >
                      <path
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        strokeWidth='2'
                        d='M12 19l9 2-9-18-9 18 9-2zm0 0v-8'
                      />
                    </svg>
                    <span>Submit Note</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Help Section */}
        <div className='mt-8 bg-blue-50 rounded-xl p-6 border border-blue-200'>
          <h3 className='font-semibold text-blue-800 mb-3 flex items-center'>
            <svg
              className='w-5 h-5 mr-2'
              fill='none'
              stroke='currentColor'
              viewBox='0 0 24 24'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth='2'
                d='M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
              />
            </svg>
            Tips for writing helpful notes:
          </h3>
          <ul className='text-blue-700 text-sm space-y-1 ml-7'>
            <li>• Share storage tips to extend freshness</li>
            <li>• Mention recipe ideas or cooking methods</li>
            <li>• Note any quality observations</li>
            <li>• Include expiration date reminders</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default AddNotes
