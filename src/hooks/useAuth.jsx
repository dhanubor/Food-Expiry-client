import React, { use } from 'react'
import { AuthContext } from './../context/AuthOcntext'

const useAuth = () => {
  const authInfo = use(AuthContext)

  return authInfo
}

export default useAuth
