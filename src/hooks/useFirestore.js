import { onSnapshot, query } from 'firebase/firestore'
import { useEffect, useState } from 'react'

export const useFirestore = (refFactory, deps = []) => {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const ref = refFactory()
    const q = query(ref)
    const unsub = onSnapshot(
      q,
      (snapshot) => {
        setData(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })))
        setLoading(false)
      },
      (err) => {
        setError(err)
        setLoading(false)
      },
    )
    return () => unsub()
  }, deps)

  return { data, loading, error }
}
