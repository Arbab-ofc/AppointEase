import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  sendPasswordResetEmail,
  sendEmailVerification,
  signOut,
  updateProfile,
} from 'firebase/auth'
import { doc, getDoc, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore'
import { auth, db, googleProvider } from '../config/firebase'
import { COLLECTIONS, ROLES } from '../utils/constants'
import { getErrorMessage } from '../utils/helpers'
import { addTeacher } from './teacherService'
import { EmailAuthProvider, reauthenticateWithCredential, updatePassword } from 'firebase/auth'

export const registerWithEmail = async (
  email,
  password,
  displayName,
  role,
  department,
  extra = {},
) => {
  try {
    const credential = await createUserWithEmailAndPassword(auth, email, password)
    if (displayName) {
      await updateProfile(credential.user, { displayName })
    }
    await sendEmailVerification(credential.user)
    const userDoc = doc(db, COLLECTIONS.USERS, credential.user.uid)
    await setDoc(userDoc, {
      uid: credential.user.uid,
      email,
      displayName,
      role,
      department: department || '',
      emailVerified: false,
      isApproved: role === ROLES.STUDENT ? false : true,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      photoURL: credential.user.photoURL || '',
    })
    if (role === ROLES.TEACHER) {
      await addTeacher(
        {
          uid: credential.user.uid,
          name: displayName,
          email,
          department: department || '',
          subject: extra.subject || '',
          qualification: extra.qualification || '',
          experience: extra.experience || '',
          availableSlots: [],
          isApproved: false,
        },
        credential.user.uid, // use uid as teacher doc id for easier lookups and rules
      )
    }
    return credential.user
  } catch (error) {
    throw new Error(getErrorMessage(error))
  }
}

export const loginWithEmail = async (email, password) => {
  try {
    const credential = await signInWithEmailAndPassword(auth, email, password)
    if (!credential.user.emailVerified) {
      throw new Error('Please verify your email before continuing.')
    }
    // keep firestore in sync
    const userDoc = doc(db, COLLECTIONS.USERS, credential.user.uid)
    await updateDoc(userDoc, { emailVerified: true, updatedAt: serverTimestamp() }).catch(() => {})
    return credential.user
  } catch (error) {
    throw new Error(getErrorMessage(error))
  }
}

export const loginWithGoogle = async () => {
  try {
    const credential = await signInWithPopup(auth, googleProvider)
    const userDoc = doc(db, COLLECTIONS.USERS, credential.user.uid)
    const snapshot = await getDoc(userDoc)
    if (!snapshot.exists()) {
      await setDoc(userDoc, {
        uid: credential.user.uid,
        email: credential.user.email,
        displayName: credential.user.displayName,
        role: ROLES.STUDENT,
        department: '',
        emailVerified: credential.user.emailVerified,
        isApproved: false,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        photoURL: credential.user.photoURL || '',
      })
    }
    return credential.user
  } catch (error) {
    throw new Error(getErrorMessage(error))
  }
}

export const logout = async () => {
  try {
    await signOut(auth)
  } catch (error) {
    throw new Error(getErrorMessage(error))
  }
}

export const sendPasswordReset = async (email) => {
  try {
    await sendPasswordResetEmail(auth, email)
  } catch (error) {
    throw new Error(getErrorMessage(error))
  }
}

export const sendVerificationEmail = async () => {
  try {
    if (!auth.currentUser) throw new Error('No active session found.')
    await sendEmailVerification(auth.currentUser)
  } catch (error) {
    throw new Error(getErrorMessage(error))
  }
}

export const checkEmailVerification = async () => {
  try {
    await auth.currentUser?.reload()
    const verified = auth.currentUser?.emailVerified || false
    if (verified && auth.currentUser?.uid) {
      const userDoc = doc(db, COLLECTIONS.USERS, auth.currentUser.uid)
      await updateDoc(userDoc, { emailVerified: true, updatedAt: serverTimestamp() }).catch(() => {})
    }
    return verified
  } catch (error) {
    throw new Error(getErrorMessage(error))
  }
}

export const changePassword = async (oldPassword, newPassword) => {
  try {
    if (!auth.currentUser || !auth.currentUser.email) throw new Error('No active session found.')
    const credential = EmailAuthProvider.credential(auth.currentUser.email, oldPassword)
    await reauthenticateWithCredential(auth.currentUser, credential)
    await updatePassword(auth.currentUser, newPassword)
  } catch (error) {
    throw new Error(getErrorMessage(error))
  }
}
