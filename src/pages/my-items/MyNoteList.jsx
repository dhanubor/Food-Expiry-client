import React from 'react'

const MyNoteList = ({ note }) => {
  // যদি ডেটা না থাকে
  if (!note || note.length === 0) {
    return (
      <div className='p-6 bg-gradient-to-br from-blue-50 via-white to-green-50 min-h-screen'>
        <div className='max-w-4xl mx-auto'>
          <div className='bg-white rounded-2xl shadow-xl p-12 text-center border border-gray-100'>
            <div className='inline-flex items-center justify-center w-24 h-24 bg-gray-100 rounded-full mb-6'>
              <svg
                className='w-12 h-12 text-gray-400'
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
            <h2 className='text-3xl font-bold text-gray-800 mb-4'>
              No Food note Available
            </h2>
            <p className='text-gray-600 text-lg mb-6'>
              You haven't added any note to your food items yet.
            </p>
            <p className='text-sm text-gray-500'>
              Start adding note to track your food experiences and tips!
            </p>
          </div>
        </div>
      </div>
    )
  }

  // Format date function
  const formatDate = (dateString) => {
    if (!dateString) return 'Date not available'
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  // Get note category based on content
  const getNoteCategory = (noteText) => {
    const lowerNote = noteText?.toLowerCase() || ''
    if (lowerNote.includes('recipe') || lowerNote.includes('cook')) {
      return {
        label: '👨‍🍳 Recipe & Cooking',
        color: 'bg-orange-100 text-orange-800',
      }
    } else if (lowerNote.includes('storage') || lowerNote.includes('store')) {
      return { label: '📦 Storage Tips', color: 'bg-blue-100 text-blue-800' }
    } else if (lowerNote.includes('fresh') || lowerNote.includes('quality')) {
      return { label: '✨ Quality note', color: 'bg-green-100 text-green-800' }
    } else if (lowerNote.includes('expir') || lowerNote.includes('spoil')) {
      return { label: '⚠️ Expiry Alert', color: 'bg-red-100 text-red-800' }
    } else {
      return { label: '📝 General Note', color: 'bg-gray-100 text-gray-800' }
    }
  }

  return (
    <div className='p-6 bg-gradient-to-br from-blue-50 via-white to-green-50 min-h-screen'>
      <div className='max-w-7xl mx-auto space-y-8'>
        {/* Header Section */}
        <div className='text-center mb-12'>
          <div className='inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-green-600 rounded-full mb-4'>
            <svg
              className='w-8 h-8 text-white'
              fill='none'
              stroke='currentColor'
              viewBox='0 0 24 24'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth='2'
                d='M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z'
              />
            </svg>
          </div>
          <h1 className='text-4xl font-bold text-gray-800 mb-2'>
            My Food note
          </h1>
          <p className='text-gray-600 text-lg'>
            Your personal food experiences and tips ({note.length}{' '}
            {note.length === 1 ? 'note' : 'note'})
          </p>
        </div>

        {/* note Grid */}
        <div className='grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8'>
          {note.map((note, index) => {
            const category = getNoteCategory(note.note)

            return (
              <div
                key={note._id || index}
                className='bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden group hover:scale-105'
              >
                {/* Card Header */}
                <div className='bg-gradient-to-r from-blue-600 to-green-600 p-4'>
                  <div className='flex items-center justify-between'>
                    <div className='flex items-center space-x-3'>
                      <div className='w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center'>
                        <svg
                          className='w-5 h-5 text-white'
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
                      <h3 className='text-white font-semibold text-lg truncate'>
                        Food Note #{index + 1}
                      </h3>
                    </div>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${category.color} bg-opacity-80`}
                    >
                      {category.label}
                    </span>
                  </div>
                </div>

                {/* Card Content */}
                <div className='p-6 space-y-4'>
                  {/* Food Information */}
                  {note.foodTitle && (
                    <div className='bg-gray-50 rounded-lg p-4'>
                      <div className='flex items-center space-x-3'>
                        {note.foodImage && (
                          <img
                            src={note.foodImage}
                            alt={note.foodTitle}
                            className='w-12 h-12 rounded-lg object-cover'
                          />
                        )}
                        <div>
                          <h4 className='font-semibold text-gray-800'>
                            {note.foodTitle}
                          </h4>
                          <p className='text-sm text-gray-600'>Food Item</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Author Info */}
                  <div className='flex items-center space-x-3'>
                    <div className='w-10 h-10 bg-gradient-to-r from-blue-400 to-green-500 rounded-full flex items-center justify-center text-white font-bold text-sm'>
                      {note.applicant?.charAt(0).toUpperCase() || 'U'}
                    </div>
                    <div>
                      <p className='font-medium text-gray-900 text-sm'>
                        {note.applicant || 'Anonymous User'}
                      </p>
                      <p className='text-xs text-gray-600'>Note Author</p>
                    </div>
                  </div>

                  {/* Note Content */}
                  <div className='bg-yellow-50 rounded-lg p-4 border-l-4 border-yellow-400'>
                    <p className='text-gray-800 leading-relaxed text-sm'>
                      {note.note}
                    </p>
                  </div>

                  {/* Date Information */}
                  <div className='flex items-center justify-between text-xs text-gray-500 pt-2 border-t'>
                    <div className='flex items-center space-x-1'>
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
                          d='M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z'
                        />
                      </svg>
                      <span>Posted: {formatDate(note.postedDate)}</span>
                    </div>
                  </div>

                  {/* Reference IDs (for debugging/admin) */}
                  {note._id && (
                    <div className='bg-gray-50 rounded p-2 text-xs'>
                      <details className='cursor-pointer'>
                        <summary className='text-gray-600 hover:text-gray-800'>
                          Technical Info
                        </summary>
                        <div className='mt-2 space-y-1 text-gray-500'>
                          <p>Note ID: {note._id}</p>
                          {note.id && <p>Food ID: {note.id}</p>}
                        </div>
                      </details>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        {/* Summary Stats */}
        <div className='mt-12 bg-white rounded-2xl shadow-lg p-8 border border-gray-100'>
          <div className='text-center'>
            <h3 className='text-2xl font-bold text-gray-800 mb-4'>
              note Summary
            </h3>
            <div className='grid grid-cols-2 md:grid-cols-4 gap-4'>
              <div className='bg-blue-50 rounded-xl p-4'>
                <div className='text-2xl font-bold text-blue-600'>
                  {note.length}
                </div>
                <div className='text-sm text-blue-600'>Total note</div>
              </div>
              <div className='bg-green-50 rounded-xl p-4'>
                <div className='text-2xl font-bold text-green-600'>
                  {
                    note.filter((n) =>
                      getNoteCategory(n.note).label.includes('Recipe')
                    ).length
                  }
                </div>
                <div className='text-sm text-green-600'>Recipe note</div>
              </div>
              <div className='bg-orange-50 rounded-xl p-4'>
                <div className='text-2xl font-bold text-orange-600'>
                  {
                    note.filter((n) =>
                      getNoteCategory(n.note).label.includes('Storage')
                    ).length
                  }
                </div>
                <div className='text-sm text-orange-600'>Storage Tips</div>
              </div>
              <div className='bg-purple-50 rounded-xl p-4'>
                <div className='text-2xl font-bold text-purple-600'>
                  {
                    note.filter((n) =>
                      getNoteCategory(n.note).label.includes('Quality')
                    ).length
                  }
                </div>
                <div className='text-sm text-purple-600'>Quality note</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MyNoteList
