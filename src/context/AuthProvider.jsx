import React, { useEffect, useState } from 'react'
import { AuthContext } from './AuthOcntext'
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from 'firebase/auth'
import { auth } from '../firebase/firebase.config'

const provider = new GoogleAuthProvider()
const AuthProvider = ({ children }) => {
  const [loading, setloading] = useState(true)
  const [user, setUser] = useState(null)

  //gogle sinein
  const provider = new GoogleAuthProvider()

  const Googlesine = () => {
    setloading(true)
    return signInWithPopup(auth, provider)
  }

  //sine up
  const createUser = (email, password) => {
    setloading(true)
    return createUserWithEmailAndPassword(auth, email, password)
  }
  //login
  const loginUser = (email, password) => {
    setloading(true)
    return signInWithEmailAndPassword(auth, email, password)
  }

  //logout
  const sineOut = () => {
    setloading(true)
    return signOut(auth)
  }
  //onstat mange
  useEffect(() => {
    const unSubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
      setloading(false)
      // console.log('current user', createUser)
    })
    return () => {
      unSubscribe()
    }
  }, [])

  const authInfo = {
    loading,
    user,
    Googlesine,
    createUser,
    loginUser,
    sineOut,
  }

  return <AuthContext value={authInfo}>{children}</AuthContext>
}

export default AuthProvider
