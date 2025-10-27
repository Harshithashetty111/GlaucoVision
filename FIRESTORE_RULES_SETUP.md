# Firestore Security Rules Setup

## Problem
Your app was failing with a 400 Bad Request error because the mock authentication system wasn't compatible with Firebase Firestore, which requires real Firebase Authentication.

## Solution Applied
I've updated the `AuthContext.tsx` to use Firebase Authentication instead of the mock system. Now you need to:

1. **Update Firestore Security Rules** (required)
2. **Create test users in Firebase Authentication** (required)

---

## Step 1: Update Firestore Security Rules

### Instructions:
1. Open the [Firebase Console](https://console.firebase.google.com/)
2. Select your project: `glaucovision-ai-cd456`
3. Navigate to **Firestore Database** in the left sidebar
4. Click on the **Rules** tab
5. Replace the existing rules with the following code:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /patients/{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

6. Click **Publish** to save the changes

---

## Step 2: Enable Firebase Authentication

### Instructions:
1. In the Firebase Console, click **Authentication** in the left sidebar
2. Click **Get Started** if you haven't enabled it yet
3. Click on the **Sign-in method** tab
4. Enable **Email/Password** authentication:
   - Click on "Email/Password"
   - Toggle the "Enable" switch
   - Click "Save"

---

## Step 3: Create Test Users

### Option A: Using Firebase Console (Recommended for testing)
1. Go to **Authentication** → **Users** tab
2. Click **Add user**
3. Enter:
   - **Email**: e.g., `doctor1@test.com`
   - **Password**: Create a secure password
4. Click **Add user**

### Option B: Using Your App
1. Start your development server: `npm run dev`
2. Navigate to the registration page
3. Register with email and password (e.g., `doctor@test.com` / `password123`)
4. The user will be created in Firebase Authentication automatically

---

## Step 4: Test the Integration

1. **Logout** of the app if you're currently logged in
2. **Login** with your Firebase credentials (the email/password you created)
3. **Add a new patient** using the Patient form
4. The data should now save successfully to Firestore without the 400 error!

---

## Security Rules Explanation

```javascript
allow read, write: if request.auth != null;
```

This rule means:
- ✅ **Only authenticated users** (users logged in via Firebase Auth) can read and write
- ✅ **Unauthenticated requests** will be rejected with a 403 Forbidden error
- 🔒 This is secure for production use

---

## Troubleshooting

### Error: "FirebaseError: Permission denied"
- **Cause**: User is not logged in with Firebase Auth
- **Fix**: Make sure you're logged in with a Firebase user (not the old mock system)

### Error: "FirebaseError: Missing or insufficient permissions"
- **Cause**: Security rules not published yet
- **Fix**: Go to Firestore → Rules → Publish

### Error: "FirebaseError: User not found"
- **Cause**: Login credentials don't exist
- **Fix**: Create the user in Firebase Authentication first

---

## Next Steps

After completing the above steps:
1. The mock authentication system has been replaced with Firebase Auth
2. Your Firestore database is now secured
3. Patient data will be saved with user authentication
4. The 400 error should be resolved!

