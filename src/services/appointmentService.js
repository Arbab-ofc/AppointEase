import { addDoc, collection, doc, getDoc, getDocs, orderBy, query, serverTimestamp, updateDoc, where } from 'firebase/firestore'
import { db } from '../config/firebase'
import { COLLECTIONS } from '../utils/constants'
import { getErrorMessage } from '../utils/helpers'

export const createAppointment = async (data) => {
  try {
    const ref = collection(db, COLLECTIONS.APPOINTMENTS)
    const docRef = await addDoc(ref, {
      ...data,
      status: 'pending',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    })
    return docRef.id
  } catch (error) {
    throw new Error(getErrorMessage(error))
  }
}

export const updateAppointment = async (id, data) => {
  try {
    const ref = doc(db, COLLECTIONS.APPOINTMENTS, id)
    await updateDoc(ref, { ...data, updatedAt: serverTimestamp() })
  } catch (error) {
    throw new Error(getErrorMessage(error))
  }
}

export const listAppointmentsByUser = async (uid, role = 'student') => {
  try {
    const ref = collection(db, COLLECTIONS.APPOINTMENTS)
    const q = query(ref, where(role === 'student' ? 'studentId' : 'teacherId', '==', uid))
    const snapshot = await getDocs(q)
    return snapshot.docs
      .map((d) => ({ id: d.id, ...d.data() }))
      .sort((a, b) => {
        const da = a.createdAt?.toDate ? a.createdAt.toDate() : new Date(a.createdAt || 0)
        const db = b.createdAt?.toDate ? b.createdAt.toDate() : new Date(b.createdAt || 0)
        return db - da
      })
  } catch (error) {
    throw new Error(getErrorMessage(error))
  }
}

export const getAppointment = async (id) => {
  try {
    const ref = doc(db, COLLECTIONS.APPOINTMENTS, id)
    const snap = await getDoc(ref)
    return snap.exists() ? { id: snap.id, ...snap.data() } : null
  } catch (error) {
    throw new Error(getErrorMessage(error))
  }
}
