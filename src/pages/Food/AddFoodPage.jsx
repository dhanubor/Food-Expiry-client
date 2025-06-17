import React, { useState, useContext } from 'react';
import { Plus, Upload, Calendar, Package, Tag, FileText, User, CheckCircle } from 'lucide-react';

import { useNavigate } from 'react-router';
import Swal from 'sweetalert2';
import { AuthContext } from '../../context/AuthOcntext';

const AddFoodPage = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    foodImage: '',
    foodTitle: '',
    category: '',
    quantity: '',
    expiryDate: '',
    description: ''
  });
  
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  // Get current user from context
  const currentUser = user || {
    email: 'user@example.com',
    displayName: 'Guest User'
  };

  const categories = [
    'Dairy',
    'Meat',
    'Vegetables',
    'Fruits',
    'Snacks',
    'Beverages',
    'Grains',
    'Frozen',
    'Canned',
    'Others'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.foodImage.trim()) {
      newErrors.foodImage = 'Food image URL is required';
    } else if (!isValidUrl(formData.foodImage)) {
      newErrors.foodImage = 'Please enter a valid image URL';
    }

    if (!formData.foodTitle.trim()) {
      newErrors.foodTitle = 'Food title is required';
    } else if (formData.foodTitle.trim().length < 2) {
      newErrors.foodTitle = 'Food title must be at least 2 characters';
    }

    if (!formData.category) {
      newErrors.category = 'Category is required';
    }

    if (!formData.quantity.trim()) {
      newErrors.quantity = 'Quantity is required';
    }

    if (!formData.expiryDate) {
      newErrors.expiryDate = 'Expiry date is required';
    } else if (new Date(formData.expiryDate) <= new Date()) {
      newErrors.expiryDate = 'Expiry date must be in the future';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    } else if (formData.description.trim().length < 10) {
      newErrors.description = 'Description must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const isValidUrl = (string) => {
    try {
      new URL(string);
      return true;
    } catch (_) {
      return false;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      // Prepare data for submission
      const foodData = {
        ...formData,
        addedDate: new Date().toISOString(),
        userEmail: currentUser.email,
        userName: currentUser.displayName || currentUser.name || 'Unknown User'
      };

      // API call to your backend
      const response = await fetch('https://food-expiry.vercel.app/foods', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          // Add authorization header if using JWT
          // 'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(foodData)
      });

      const result = await response.json();

      if (response.ok) {
        // Show success sweet alert
        await Swal.fire({
          title: 'Success!',
          text: 'Your food item has been added successfully!',
          icon: 'success',
          confirmButtonText: 'Great!',
          confirmButtonColor: '#10b981',
          showClass: {
            popup: 'animate__animated animate__fadeInDown'
          },
          hideClass: {
            popup: 'animate__animated animate__fadeOutUp'
          }
        });

        // Reset form
        setFormData({
          foodImage: '',
          foodTitle: '',
          category: '',
          quantity: '',
          expiryDate: '',
          description: ''
        });

        // Navigate to My Items page
        navigate('/my-items');
      } else {
        throw new Error(result.message || 'Failed to add food item');
      }

    } catch (error) {
      // console.error('Error adding food:', error);
      
      // Show error sweet alert
      Swal.fire({
        title: 'Error!',
        text: error.message || 'Something went wrong while adding your food item.',
        icon: 'error',
        confirmButtonText: 'Try Again',
        confirmButtonColor: '#ef4444'
      });
    } finally {
      setLoading(false);
    }
  };

  const getTodayDate = () => {
    const today = new Date();
    today.setDate(today.getDate() + 1); // Minimum tomorrow
    return today.toISOString().split('T')[0];
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-full mb-4">
            <Plus className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Add New Food Item</h1>
          <p className="text-lg text-gray-600">
            Keep track of your food inventory and reduce waste
          </p>
        </div>

        {/* User Info */}
        <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
          <div className="flex items-center gap-3">
            <User className="h-5 w-5 text-gray-500" />
            <span className="text-gray-700">Adding as: </span>
            <span className="font-medium text-gray-900">{currentUser.email}</span>
          </div>
        </div>

        {/* Form */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-green-500 to-blue-500 px-6 py-4">
            <h2 className="text-xl font-semibold text-white">Food Details</h2>
          </div>

          <div className="p-6 space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Food Image */}
              <div className="lg:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Upload className="inline h-4 w-4 mr-1" />
                  Food Image URL
                </label>
                <input
                  type="url"
                  name="foodImage"
                  value={formData.foodImage}
                  onChange={handleInputChange}
                  placeholder="https://example.com/food-image.jpg"
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 text-black focus:ring-green-500 focus:border-transparent transition-all duration-200 ${
                    errors.foodImage ? 'border-red-500 bg-red-50' : 'border-gray-300'
                  }`}
                />
                {errors.foodImage && (
                  <p className="mt-1 text-sm text-red-600">{errors.foodImage}</p>
                )}
                {formData.foodImage && isValidUrl(formData.foodImage) && (
                  <div className="mt-3">
                    <img
                      src={formData.foodImage}
                      alt="Food preview"
                      className="w-32 h-32 object-cover rounded-lg border border-gray-200"
                      onError={(e) => {
                        e.target.style.display = 'none';
                      }}
                    />
                  </div>
                )}
              </div>

              {/* Food Title */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Package className="inline h-4 w-4 mr-1" />
                  Food Title
                </label>
                <input
                  type="text"
                  name="foodTitle"
                  value={formData.foodTitle}
                  onChange={handleInputChange}
                  placeholder="e.g., Fresh Milk, Chicken Breast"
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 text-black focus:ring-green-500 focus:border-transparent transition-all duration-200 ${
                    errors.foodTitle ? 'border-red-500 bg-red-50' : 'border-gray-300'
                  }`}
                />
                {errors.foodTitle && (
                  <p className="mt-1 text-sm text-red-600">{errors.foodTitle}</p>
                )}
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Tag className="inline h-4 w-4 mr-1" />
                  Category
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 text-black focus:ring-green-500 focus:border-transparent transition-all duration-200 appearance-none bg-white ${
                    errors.category ? 'border-red-500 bg-red-50' : 'border-gray-300'
                  }`}
                >
                  <option value="">Select a category</option>
                  {categories.map(category => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
                {errors.category && (
                  <p className="mt-1 text-sm text-red-600">{errors.category}</p>
                )}
              </div>

              {/* Quantity */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Package className="inline h-4 w-4 mr-1" />
                  Quantity
                </label>
                <input
                  type="text"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleInputChange}
                  placeholder="e.g., 1 Liter, 500g, 2 pieces"
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 text-black focus:ring-green-500 focus:border-transparent transition-all duration-200 ${
                    errors.quantity ? 'border-red-500 bg-red-50' : 'border-gray-300'
                  }`}
                />
                {errors.quantity && (
                  <p className="mt-1 text-sm text-red-600">{errors.quantity}</p>
                )}
              </div>

              {/* Expiry Date */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Calendar className="inline h-4 w-4 mr-1" />
                  Expiry Date
                </label>
                <input
                  type="date"
                  name="expiryDate"
                  value={formData.expiryDate}
                  onChange={handleInputChange}
                  min={getTodayDate()}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 text-black focus:ring-green-500 focus:border-transparent transition-all duration-200 ${
                    errors.expiryDate ? 'border-red-500 bg-red-50' : 'border-gray-300'
                  }`}
                />
                {errors.expiryDate && (
                  <p className="mt-1 text-sm text-red-600">{errors.expiryDate}</p>
                )}
              </div>

              {/* Description */}
              <div className="lg:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <FileText className="inline h-4 w-4 mr-1" />
                  Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={4}
                  placeholder="Describe your food item, its source, storage conditions, etc."
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 text-black focus:ring-green-500 focus:border-transparent transition-all duration-200 resize-none ${
                    errors.description ? 'border-red-500 bg-red-50' : 'border-gray-300'
                  }`}
                />
                {errors.description && (
                  <p className="mt-1 text-sm text-red-600">{errors.description}</p>
                )}
                <p className="mt-1 text-sm text-gray-500">
                  {formData.description.length}/500 characters
                </p>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-6 border-t border-gray-200">
              <button
                type="submit"
                disabled={loading}
                onClick={handleSubmit}
                className="w-full bg-gradient-to-r from-green-500 to-blue-500 text-white py-4 px-6 rounded-lg hover:from-green-600 hover:to-blue-600 focus:ring-4 focus:ring-green-200 transition-all duration-200 font-semibold text-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    Adding Food Item...
                  </>
                ) : (
                  <>
                    <Plus className="h-5 w-5" />
                    Add Food Item
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Helper Text */}
        <div className="mt-6 text-center">
          <p className="text-gray-600">
            🌟 Tip: Add accurate expiry dates to get timely notifications and reduce food waste!
          </p>
        </div>
      </div>
    </div>
  );
};

export default AddFoodPage;