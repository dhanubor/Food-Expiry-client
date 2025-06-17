import React, { useState } from 'react'
import { Edit, Trash2, Eye, Save, X } from 'lucide-react'
import Swal from 'sweetalert2'

const MyItemList = ({ food, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [editData, setEditData] = useState({
    foodTitle: food.foodTitle,
    foodImage: food.foodImage,
    category: food.category,
    quantity: food.quantity,
    expiryDate: food.expiryDate,
    description: food.description,
  })

  const handleDelete = async (id) => {
    // SweetAlert2 confirmation dialog
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'Cancel',
    })

    if (result.isConfirmed) {
      try {
        const response = await fetch(`http://localhost:3000/foods/${id}`, {
          method: 'DELETE',
          headers: {
            'Content-Type': 'application/json',
          },
        })

        if (response.ok) {
          onDelete(id)

          // Success alert
          Swal.fire({
            title: 'Deleted!',
            text: 'Food item has been deleted successfully.',
            icon: 'success',
            timer: 2000,
            showConfirmButton: false,
          })
        } else {
          // Error alert
          Swal.fire({
            title: 'Error!',
            text: 'Failed to delete food item.',
            icon: 'error',
            confirmButtonText: 'OK',
          })
        }
      } catch (error) {
        console.error('Error deleting food:', error)

        // Network error alert
        Swal.fire({
          title: 'Network Error!',
          text: 'Unable to connect to server. Please try again.',
          icon: 'error',
          confirmButtonText: 'OK',
        })
      }
    }
  }

  const handleUpdate = async () => {
    try {
      const updatePayload = {
        ...editData,
        userEmail: food.userEmail,
      }

      const response = await fetch(`http://localhost:3000/foods/${food._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatePayload),
      })

      if (response.ok) {
        const updatedFood = await response.json()
        onUpdate(updatedFood)
        setIsEditing(false)
        alert('Food item updated successfully!')
      } else {
        const errorData = await response.json()
        alert(`Failed to update: ${errorData.error || 'Unknown error'}`)
      }
    } catch (error) {
      console.error('Error updating food:', error)
      alert('Error updating food item')
    }
  }

  const handleCancel = () => {
    setEditData({
      foodTitle: food.foodTitle,
      foodImage: food.foodImage,
      category: food.category,
      quantity: food.quantity,
      expiryDate: food.expiryDate,
      description: food.description,
    })
    setIsEditing(false)
  }

  // Calculate status based on expiry date
  const getStatusFromDate = (expiryDate) => {
    const today = new Date()
    const expiry = new Date(expiryDate)
    const diffTime = expiry - today
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

    if (diffDays < 0) return 'expired'
    if (diffDays <= 3) return 'expiring'
    return 'fresh'
  }

  const status = getStatusFromDate(food.expiryDate)

  const getStatusStyles = (status) => {
    switch (status?.toLowerCase()) {
      case 'fresh':
        return 'bg-green-100 text-green-800'
      case 'expiring':
        return 'bg-yellow-100 text-yellow-800'
      case 'expired':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <tr className='hover:bg-gray-50 transition-colors text-black'>
      {/* Food Item Column */}
      <td className='py-3 px-4'>
        <div className='flex items-center gap-3'>
          <div className='w-10 h-10 rounded-full overflow-hidden flex-shrink-0'>
            {food.foodImage ? (
              <img
                src={food.foodImage}
                alt={food.foodTitle}
                className='w-full h-full object-cover'
                onError={(e) => {
                  e.target.style.display = 'none'
                  e.target.nextSibling.style.display = 'flex'
                }}
              />
            ) : null}
            <div
              className='w-full h-full bg-blue-100 rounded-full flex items-center justify-center text-sm font-medium text-blue-600'
              style={{ display: food.foodImage ? 'none' : 'flex' }}
            >
              {food.foodTitle?.charAt(0).toUpperCase() || 'F'}
            </div>
          </div>
          <div className='flex flex-col'>
            {isEditing ? (
              <input
                type='text'
                value={editData.foodTitle}
                onChange={(e) =>
                  setEditData({ ...editData, foodTitle: e.target.value })
                }
                className='border border-gray-300 rounded px-2 py-1 text-sm w-full max-w-xs mb-1'
                placeholder='Food Title'
              />
            ) : (
              <span className='font-medium text-gray-900'>
                {food.foodTitle}
              </span>
            )}
            {isEditing ? (
              <input
                type='url'
                value={editData.foodImage}
                onChange={(e) =>
                  setEditData({ ...editData, foodImage: e.target.value })
                }
                className='border border-gray-300 rounded px-2 py-1 text-xs w-full max-w-xs text-gray-500'
                placeholder='Image URL'
              />
            ) : (
              food.description && (
                <span className='text-xs text-gray-500 truncate max-w-xs'>
                  {food.description}
                </span>
              )
            )}
          </div>
        </div>
      </td>

      {/* Category Column */}
      <td className='py-3 px-4'>
        {isEditing ? (
          <select
            value={editData.category}
            onChange={(e) =>
              setEditData({ ...editData, category: e.target.value })
            }
            className='border border-gray-300 rounded px-2 py-1 text-sm'
          >
            <option value='Vegetables'>Vegetables</option>
            <option value='Fruits'>Fruits</option>
            <option value='Dairy'>Dairy</option>
            <option value='Meat'>Meat</option>
            <option value='Grains'>Grains</option>
            <option value='Seafood'>Seafood</option>
            <option value='Beverages'>Beverages</option>
            <option value='Snacks'>Snacks</option>
            <option value='Other'>Other</option>
          </select>
        ) : (
          <span className='text-gray-900'>{food.category}</span>
        )}
      </td>

      {/* Quantity Column */}
      <td className='py-3 px-4'>
        {isEditing ? (
          <input
            type='text'
            value={editData.quantity}
            onChange={(e) =>
              setEditData({ ...editData, quantity: e.target.value })
            }
            className='border border-gray-300 rounded px-2 py-1 text-sm w-24'
            placeholder='e.g., 200g, 5 pcs'
          />
        ) : (
          <span className='text-gray-900'>{food.quantity}</span>
        )}
      </td>

      {/* Expiry Date Column */}
      <td className='py-3 px-4'>
        {isEditing ? (
          <input
            type='date'
            value={editData.expiryDate}
            onChange={(e) =>
              setEditData({ ...editData, expiryDate: e.target.value })
            }
            className='border border-gray-300 rounded px-2 py-1 text-sm'
          />
        ) : (
          <div className='flex items-center gap-2'>
            <span className='text-gray-400'>📅</span>
            <span className='text-gray-900'>
              {new Date(food.expiryDate).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })}
            </span>
          </div>
        )}
      </td>

      {/* Status Column */}
      <td className='py-3 px-4'>
        <span
          className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusStyles(
            status
          )}`}
        >
          {status.charAt(0).toUpperCase() + status.slice(1)}
        </span>
      </td>

      {/* Actions Column */}
      <td className='py-3 px-4'>
        <div className='flex items-center gap-2'>
          {isEditing ? (
            <>
              <button
                onClick={handleUpdate}
                className='p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-md transition-colors'
                title='Save changes'
              >
                <Save size={16} />
              </button>
              <button
                onClick={handleCancel}
                className='p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-md transition-colors'
                title='Cancel editing'
              >
                <X size={16} />
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => setIsEditing(true)}
                className='p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors'
                title='Edit item'
              >
                <Edit size={16} />
              </button>
              <button
                onClick={() => handleDelete(food._id)}
                className='p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors'
                title='Delete item'
              >
                <Trash2 size={16} />
              </button>
              {/* <button
                className='p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-md transition-colors'
                title='View details'
              >
                <Eye size={16} />
              </button> */}
            </>
          )}
        </div>
      </td>
    </tr>
  )
}

export default MyItemList
