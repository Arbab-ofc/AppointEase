import { addDoc, collection, getDocs, orderBy, query, serverTimestamp, updateDoc, doc, where } from 'firebase/firestore'
import { db } from '../config/firebase'
import { COLLECTIONS } from '../utils/constants'
import { getErrorMessage } from '../utils/helpers'

export const sendMessage = async (data) => {
  try {
    const ref = collection(db, COLLECTIONS.MESSAGES)
    const docRef = await addDoc(ref, {
      ...data,
      isRead: false,
      createdAt: serverTimestamp(),
    })
    return docRef.id
  } catch (error) {
    throw new Error(getErrorMessage(error))
  }
}

export const listMessagesForUser = async (uid) => {
  try {
    const ref = collection(db, COLLECTIONS.MESSAGES)
    const q = query(ref, where('receiverId', '==', uid))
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

export const listMessagesBySenderReceiver = async (uid) => {
  try {
    const ref = collection(db, COLLECTIONS.MESSAGES)
    const q = query(ref, where('senderId', '==', uid))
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

export const markMessageRead = async (id, isRead = true) => {
  try {
    const ref = doc(db, COLLECTIONS.MESSAGES, id)
    await updateDoc(ref, { isRead })
  } catch (error) {
    throw new Error(getErrorMessage(error))
  }
}
