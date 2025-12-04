import { initializeApp } from 'firebase/app'
import { getAuth, GoogleAuthProvider } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: 'AIzaSyDT-FedE_q2oN56YphC8jV2tb-mg9-SE7s',
  authDomain: 'student-teacher-7030e.firebaseapp.com',
  projectId: 'student-teacher-7030e',
  storageBucket: 'student-teacher-7030e.firebasestorage.app',
  messagingSenderId: '436359068830',
  appId: '1:436359068830:web:b436f5f835330d1df30f8f',
}

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const googleProvider = new GoogleAuthProvider()
export const db = getFirestore(app)
