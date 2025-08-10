import React from 'react'
import {
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend,
} from 'recharts'

const Statistics = () => {
  // Dummy Data
  const wasteData = [
    { name: 'Saved', value: 60 },
    { name: 'Wasted', value: 40 },
  ]

  const COLORS = ['#4CAF50', '#F44336']

  const monthlyWaste = [
    { month: 'Jan', wasted: 10, saved: 25 },
    { month: 'Feb', wasted: 8, saved: 30 },
    { month: 'Mar', wasted: 12, saved: 28 },
    { month: 'Apr', wasted: 6, saved: 35 },
  ]

  const categoryData = [
    { category: 'Vegetables', items: 20 },
    { category: 'Fruits', items: 15 },
    { category: 'Dairy', items: 10 },
    { category: 'Meat', items: 8 },
  ]

  return (
    <div className='p-6 max-w-6xl mx-auto space-y-10 text-black'>
      <h1 className='text-3xl font-bold text-center mb-8'>
        📈 Food Inventory Statistics
      </h1>

      {/* Cards */}
      <div className='grid grid-cols-2 md:grid-cols-4 gap-4'>
        <div className='bg-green-100 p-4 rounded-lg shadow'>
          <p className='text-lg font-bold'>Total Items</p>
          <p className='text-2xl font-bold text-green-700'>53</p>
        </div>
        <div className='bg-blue-100 p-4 rounded-lg shadow'>
          <p className='text-lg font-bold'>Saved Food</p>
          <p className='text-2xl font-bold text-blue-700'>31</p>
        </div>
        <div className='bg-red-100 p-4 rounded-lg shadow'>
          <p className='text-lg font-bold'>Wasted Food</p>
          <p className='text-2xl font-bold text-red-700'>22</p>
        </div>
        <div className='bg-yellow-100 p-4 rounded-lg shadow'>
          <p className='text-lg font-bold'>Cost Saved</p>
          <p className='text-2xl font-bold text-yellow-700'>$120</p>
        </div>
      </div>

      {/* Pie Chart */}
      <div className='bg-white shadow p-6 rounded-lg'>
        <h2 className='text-xl font-semibold mb-4'>Saved vs Wasted Food</h2>
        <ResponsiveContainer width='100%' height={300}>
          <PieChart>
            <Pie
              data={wasteData}
              cx='50%'
              cy='50%'
              labelLine={false}
              outerRadius={100}
              fill='#8884d8'
              dataKey='value'
              label
            >
              {wasteData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Line Chart */}
      <div className='bg-white shadow p-6 rounded-lg'>
        <h2 className='text-xl font-semibold mb-4'>
          Monthly Wasted vs Saved Food
        </h2>
        <ResponsiveContainer width='100%' height={300}>
          <LineChart data={monthlyWaste}>
            <CartesianGrid strokeDasharray='3 3' />
            <XAxis dataKey='month' />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type='monotone' dataKey='wasted' stroke='#F44336' />
            <Line type='monotone' dataKey='saved' stroke='#4CAF50' />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Bar Chart */}
      <div className='bg-white shadow p-6 rounded-lg'>
        <h2 className='text-xl font-semibold mb-4'>Items by Category</h2>
        <ResponsiveContainer width='100%' height={300}>
          <BarChart data={categoryData}>
            <CartesianGrid strokeDasharray='3 3' />
            <XAxis dataKey='category' />
            <YAxis />
            <Tooltip />
            <Bar dataKey='items' fill='#3B82F6' />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default Statistics
