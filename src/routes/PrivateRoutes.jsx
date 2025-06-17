import React, { useContext } from 'react'
import { AuthContext } from '../context/AuthOcntext'
import { Navigate, useLocation } from 'react-router'

const PrivateRoutes = ({ children }) => {
  const { user, loading } = useContext(AuthContext)
  const location = useLocation()

  if (loading) {
    return <span className='loading loading-spinner loading-xl'></span>
  }

  if (!user) {
    return <Navigate to='/register' state={{ from: location }} replace />
  }

  return children
}

export default PrivateRoutes
