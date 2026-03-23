# Firebase Studio

This is a NextJS starter in Firebase Studio.

To get started, take a look at src/app/page.tsx.

## Local Setup

1. Copy `.env.example` to `.env.local`.
2. Set `ADMIN_PORTAL_PASSWORD` for admin login.
3. (Optional) Add Firebase values to persist applications in Firestore.
   If Firebase values are missing, the app uses static in-memory application data.

## Key Routes

- `/apply`: Public form for Startup/NGO/Individual applications.
- `/admin/login`: Admin sign-in page.
- `/admin`: Admin dashboard with search, status filter, applicant type filter, and review actions.
