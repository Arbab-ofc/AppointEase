import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore'
import { db } from '../config/firebase'
import { COLLECTIONS } from '../utils/constants'
import { getErrorMessage } from '../utils/helpers'

export const addTeacher = async (data, id) => {
  try {
    if (id) {
      const ref = doc(db, COLLECTIONS.TEACHERS, id)
      await setDoc(
        ref,
        {
          ...data,
          isActive: true,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        },
        { merge: true },
      )
      return id
    }
    const ref = collection(db, COLLECTIONS.TEACHERS)
    const docRef = await addDoc(ref, {
      ...data,
      isActive: true,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    })
    return docRef.id
  } catch (error) {
    throw new Error(getErrorMessage(error))
  }
}

export const updateTeacher = async (id, data) => {
  try {
    const ref = doc(db, COLLECTIONS.TEACHERS, id)
    await updateDoc(ref, { ...data, updatedAt: serverTimestamp() })
  } catch (error) {
    throw new Error(getErrorMessage(error))
  }
}

export const toggleTeacherActive = async (id, isActive) => updateTeacher(id, { isActive })

export const listTeachers = async (filters = {}) => {
  try {
    const ref = collection(db, COLLECTIONS.TEACHERS)
    let q = ref
    if (filters.department) {
      q = query(ref, where('department', '==', filters.department))
    }
    const snapshot = await getDocs(q)
    return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))
  } catch (error) {
    throw new Error(getErrorMessage(error))
  }
}

export const getTeacher = async (id) => {
  try {
    const ref = doc(db, COLLECTIONS.TEACHERS, id)
    const snap = await getDoc(ref)
    return snap.exists() ? { id: snap.id, ...snap.data() } : null
  } catch (error) {
    throw new Error(getErrorMessage(error))
  }
}

export const deleteTeacher = async (id) => {
  try {
    const ref = doc(db, COLLECTIONS.TEACHERS, id)
    await deleteDoc(ref)
  } catch (error) {
    throw new Error(getErrorMessage(error))
  }
}

export const getTeacherByUid = async (uid) => {
  try {
    const directRef = doc(db, COLLECTIONS.TEACHERS, uid)
    const directSnap = await getDoc(directRef)
    if (directSnap.exists()) return { id: directSnap.id, ...directSnap.data() }

    const ref = collection(db, COLLECTIONS.TEACHERS)
    const q = query(ref, where('uid', '==', uid))
    const snapshot = await getDocs(q)
    if (snapshot.empty) return null
    const docSnap = snapshot.docs[0]
    return { id: docSnap.id, ...docSnap.data() }
  } catch (error) {
    throw new Error(getErrorMessage(error))
  }
}

export const upsertTeacherProfile = async (uid, data) => {
  try {
    const ref = doc(db, COLLECTIONS.TEACHERS, uid)
    await setDoc(
      ref,
      {
        uid,
        isActive: true,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        ...data,
      },
      { merge: true },
    )
    return uid
  } catch (error) {
    throw new Error(getErrorMessage(error))
  }
}
