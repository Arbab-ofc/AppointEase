# AppointEase – Student–Teacher Appointment System

[![React](https://img.shields.io/badge/React-19-blue?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-7.2-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Firebase](https://img.shields.io/badge/Firebase-Auth%20%26%20Firestore-FFCA28?logo=firebase&logoColor=black)](https://firebase.google.com/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.x-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-Animations-111?logo=framer&logoColor=white)](https://www.framer.com/motion/)

Modern SaaS-style platform for scheduling and managing student–teacher appointments with role-based dashboards, approvals, messaging, and theming.

**Live:** https://student-teacher-7030e.web.app

## Features
- Role-aware portals: Admin, Teacher, Student with protected routes and approval gates.
- Firebase Auth (email + Google), Firestore data (users/teachers/appointments/messages).
- Email verification + student/teacher approval workflow.
- Messaging threads with replies (teacher ↔ student), unread tracking.
- Appointment management (book, approve/cancel, status updates).
- Profile editing + password change (reauth flow).
- Light/Dark theme, responsive layouts, lazy loading, toast feedback, and motion.

## Tech Stack
- React + Vite + React Router
- Tailwind CSS v4
- Framer Motion
- Firebase Auth + Firestore
- React Toastify, React Icons

## Role Flows
- Admin: create/manage users, add teachers, approve students, update roles, soft-remove accounts.
- Teacher: manage availability, approve/cancel appointments, reply to student messages, view dashboard stats.
- Student: search/book teachers, view/ cancel appointments, message teachers, require approval before dashboard access.

## Getting Started
1. Install deps:
   ```bash
   npm install
   ```
2. Firebase config: `src/config/firebase.js` is prefilled with the project keys. Ensure your Firebase project matches or update the config values.
3. Run dev server:
   ```bash
   npm run dev
   ```
4. Build:
   ```bash
   npm run build
   ```

## Firebase Collections (expected fields)
- `users/{uid}`: `uid`, `email`, `displayName`, `role (admin|teacher|student)`, `emailVerified`, `isApproved`, `department`, `photoURL`, timestamps.
- `teachers/{uid}`: `uid`, `name`, `email`, `department`, `subject`, `qualification`, `experience`, `availableSlots`, `isActive`, `isApproved`, timestamps.
- `appointments`: `studentId`, `teacherId`, names/emails, `date`, `timeSlot`, `purpose`, `status`, timestamps.
- `messages`: `senderId`, `receiverId`, names/emails, `subject`, `content`, `isRead`, optional `appointmentId`, timestamp. Privacy: only sender/receiver can read.

## Firestore Rules
Publish the rules in `firestore.rules` to match the app’s authorization (role-based, message privacy, teacher ownership on appointments).

## Scripts
- `npm run dev` – start Vite dev server
- `npm run build` – production build
- `npm run preview` – preview build
- `npm run lint` – eslint

## Firebase Setup (quick)
```bash
firebase login
firebase init hosting    # public: dist, single page: yes
npm run build
firebase deploy --only hosting
# optional: firebase deploy --only firestore:rules
```
Ensure `src/config/firebase.js` matches your Firebase project if you change projects.

## Admin & Roles
- Use `/create-admin` with the access code to bootstrap an admin.
- Admin can manage users (change roles, approve, remove) via `/admin/users`.
- Teachers must have a `teachers/{uid}` doc; creation is automatic on teacher signup.
- Students require approval before dashboard access.

## Key Routes
- Public: `/`, `/login`, `/register`, `/register-teacher`, `/forgot-password`, `/verify-email`
- Admin: `/admin`, `/admin/users`, `/admin/add-teacher`, `/admin/approve-students`
- Teacher: `/teacher`, `/teacher/schedule`, `/teacher/appointments`, `/teacher/messages`
- Student: `/student`, `/student/search`, `/student/book/:teacherId`, `/student/appointments`, `/student/messages`
- Profile: `/profile`

## UI/UX
- Responsive breakpoints with mobile-first cards and clean desktop layouts.
- Animated page transitions, hover/tap states, glass surfaces, gradient accents.
- Global footer with social links: [LinkedIn](https://www.linkedin.com/in/arbab-ofc/) | [GitHub](https://github.com/Arbab-ofc) | [Email](mailto:arbabprvt@gmail.com)

## Notes
- Email verification syncs back to Firestore on check/login.
- Message privacy enforced by rules (no admin snooping).
- Removing a user soft-deletes (`isRemoved/deletedAt`); teachers also removed from `teachers` collection.

Creator: **Arbab Arshad**
