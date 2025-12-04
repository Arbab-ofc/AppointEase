import { arrayUnion, collection, doc, getDoc, getDocs, query, serverTimestamp, setDoc, updateDoc, where } from 'firebase/firestore'
import { db } from '../config/firebase'
import { COLLECTIONS } from '../utils/constants'
import { getErrorMessage } from '../utils/helpers'

export const getUserProfile = async (uid) => {
  try {
    const ref = doc(db, COLLECTIONS.USERS, uid)
    const snapshot = await getDoc(ref)
    return snapshot.exists() ? snapshot.data() : null
  } catch (error) {
    throw new Error(getErrorMessage(error))
  }
}

export const approveStudent = async (uid, status = true) => {
  try {
    const ref = doc(db, COLLECTIONS.USERS, uid)
    await updateDoc(ref, { isApproved: status, updatedAt: serverTimestamp() })
  } catch (error) {
    throw new Error(getErrorMessage(error))
  }
}

export const listPendingStudents = async () => {
  try {
    const ref = collection(db, COLLECTIONS.USERS)
    const q = query(ref, where('role', '==', 'student'), where('isApproved', '==', false))
    const snapshot = await getDocs(q)
    return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))
  } catch (error) {
    throw new Error(getErrorMessage(error))
  }
}

export const updateProfile = async (uid, data) => {
  try {
    const ref = doc(db, COLLECTIONS.USERS, uid)
    await updateDoc(ref, { ...data, updatedAt: serverTimestamp() })
  } catch (error) {
    throw new Error(getErrorMessage(error))
  }
}

export const addNotification = async (uid, notification) => {
  try {
    const ref = doc(db, COLLECTIONS.USERS, uid)
    await updateDoc(ref, {
      notifications: arrayUnion({ ...notification, createdAt: serverTimestamp() }),
    })
  } catch (error) {
    throw new Error(getErrorMessage(error))
  }
}

export const listUsersByRole = async (role) => {
  try {
    const ref = collection(db, COLLECTIONS.USERS)
    const q = query(ref, where('role', '==', role))
    const snapshot = await getDocs(q)
    return snapshot.docs.map((d) => d.data())
  } catch (error) {
    throw new Error(getErrorMessage(error))
  }
}

export const listAllUsers = async () => {
  try {
    const ref = collection(db, COLLECTIONS.USERS)
    const snapshot = await getDocs(ref)
    return snapshot.docs
      .map((d) => ({ id: d.id, ...d.data() }))
      .filter((u) => !u.deletedAt && !u.isRemoved)
  } catch (error) {
    throw new Error(getErrorMessage(error))
  }
}

export const updateUserRole = async (uid, role) => {
  try {
    const ref = doc(db, COLLECTIONS.USERS, uid)
    await updateDoc(ref, {
      role,
      isApproved: role !== 'student',
      updatedAt: serverTimestamp(),
    })
  } catch (error) {
    throw new Error(getErrorMessage(error))
  }
}

export const removeUser = async (uid) => {
  try {
    const ref = doc(db, COLLECTIONS.USERS, uid)
    await updateDoc(ref, { deletedAt: serverTimestamp(), isRemoved: true })
  } catch (error) {
    throw new Error(getErrorMessage(error))
  }
}
