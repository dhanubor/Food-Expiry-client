import React, { useEffect, useState, Suspense } from 'react'
import MyNoteList from './MyNoteList'
import useAuth from '../../hooks/useAuth'

const MyNotes = () => {
  const { user } = useAuth()
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        if (user) {
          const token = await user.getIdToken()
          // console.log(token)
          const res = await fetch(
            `https://food-expiry.vercel.app/notes?email=${user.email}`,
            {
              headers: {
                authorization: `Bearer ${token}`,
              },
            }
          )
          const data = await res.json()
          setNotes(data)
        }
      } catch (error) {
        // console.error('Error fetching notes:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchNotes()
  }, [user])

  if (loading) {
    return <div>Loading your applications...</div>
  }

  return (
    <div>
      <MyNoteList note={notes}></MyNoteList>
    </div>
  )
}

export default MyNotes

//   return (
//     <div>
//       <h2 className='text-xl font-bold mb-4'>My Notes</h2>
//       {notes.map((note) => (
//         <MyNoteList note={note}></MyNoteList>
//       ))}
//     </div>
//   )
// }

// export default MyNotes
