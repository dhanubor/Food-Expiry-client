import React, { useState } from 'react'

const Settings = () => {
  const [theme, setTheme] = useState('light')
  const [expiryAlert, setExpiryAlert] = useState(3)
  const [notifications, setNotifications] = useState(true)

  return (
    <div className='max-w-4xl mx-auto p-6 space-y-10 text-black'>
      <h1 className='text-3xl font-bold'>⚙️ Settings</h1>

      {/* Profile Settings */}
      <section className='bg-white shadow rounded-xl p-6 space-y-4'>
        <h2 className='text-xl font-semibold'>Profile</h2>
        <div className='flex items-center gap-4'>
          <img
            src='https://via.placeholder.com/80'
            alt='Profile'
            className='w-20 h-20 rounded-full object-cover'
          />
          <div>
            <p className='font-bold'>John Doe</p>
            <p className='text-gray-500 text-sm'>john@example.com</p>
            <button className='mt-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600'>
              Change Photo
            </button>
          </div>
        </div>
      </section>

      {/* Notification Settings */}
      <section className='bg-white shadow rounded-xl p-6 space-y-4'>
        <h2 className='text-xl font-semibold'>Notifications</h2>
        <label className='flex items-center gap-3'>
          <input
            type='checkbox'
            checked={notifications}
            onChange={(e) => setNotifications(e.target.checked)}
          />
          Enable expiry date reminders
        </label>
        <div>
          <label className='block mb-2'>
            Reminder time (days before expiry):
          </label>
          <input
            type='number'
            value={expiryAlert}
            onChange={(e) => setExpiryAlert(e.target.value)}
            className='border rounded px-3 py-2 w-20'
            min='1'
            max='7'
          />
        </div>
      </section>

      {/* Theme Settings */}
      <section className='bg-white shadow rounded-xl p-6 space-y-4'>
        <h2 className='text-xl font-semibold'>Appearance</h2>
        <select
          value={theme}
          onChange={(e) => setTheme(e.target.value)}
          className='border rounded px-3 py-2'
        >
          <option value='light'>🌞 Light Mode</option>
          <option value='dark'>🌙 Dark Mode</option>
        </select>
      </section>

      {/* Data & Privacy */}
      <section className='bg-white shadow rounded-xl p-6 space-y-4'>
        <h2 className='text-xl font-semibold'>Data & Privacy</h2>
        <button className='px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600'>
          Export Data
        </button>
        <button className='px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600'>
          Delete All Data
        </button>
      </section>
    </div>
  )
}

export default Settings
