# AI Photo Detector - Blackmail Protection Website

A modern, secure web application designed to help victims of photo-based blackmail report cases and receive AI-powered assistance.

## Features

### User Features
- 🏠 **Modern Landing Page** - Clean, professional design with clear call-to-action
- 📝 **Report Submission** - Easy-to-use form for victims to submit cases
- 📸 **Multiple Image Upload** - Upload multiple evidence photos (up to 10MB each)
- 🔒 **Secure & Confidential** - All data encrypted and stored securely in Firebase
- ✅ **Instant Confirmation** - Users receive confirmation with case ID after submission

### Admin Features
- 🔐 **Secure Login** - Firebase Authentication for admin access only
- 📊 **Dashboard** - View all submitted reports with statistics
- 👁️ **Case Management** - View detailed information for each case
- 🖼️ **Image Viewer** - Access and view all uploaded evidence photos
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile devices

## Technology Stack

- **Frontend**: HTML5, CSS3 (Tailwind CSS), JavaScript (ES6+)
- **Backend**: Firebase (Free Tier)
  - Firebase Hosting
  - Firebase Storage
  - Firebase Firestore
  - Firebase Authentication
  - Firebase Analytics

## Setup Instructions

### Prerequisites
- Node.js and npm installed
- Firebase CLI installed (`npm install -g firebase-tools`)
- A Firebase account

### Installation Steps

1. **Clone or download this project**

2. **Install Firebase CLI** (if not already installed)
   ```bash
   npm install -g firebase-tools
   ```

3. **Login to Firebase**
   ```bash
   firebase login
   ```

4. **Initialize Firebase** (Already configured, but if needed)
   ```bash
   firebase init
   ```
   - Select: Hosting, Firestore, Storage
   - Use existing project: `ai-photo-detector`

5. **Deploy Security Rules**
   ```bash
   firebase deploy --only firestore:rules
   firebase deploy --only storage:rules
   ```

6. **Deploy the Website**
   ```bash
   firebase deploy --only hosting
   ```

### Create Admin Account

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: `ai-photo-detector`
3. Go to **Authentication** → **Users** → **Add User**
4. Create an admin user with email and password
5. Use these credentials to login to the admin dashboard

### Configure Firestore Database

1. Go to Firebase Console → Firestore Database
2. Click "Create Database"
3. Start in **Production Mode**
4. Choose your preferred location
5. The security rules are already configured in `firestore.rules`

### Configure Storage

1. Go to Firebase Console → Storage
2. Click "Get Started"
3. Start in **Production Mode**
4. The security rules are already configured in `storage.rules`

## Project Structure

```
website/
├── index.html              # Landing page
├── report.html             # Report submission form
├── admin-login.html        # Admin login page
├── admin-dashboard.html    # Admin dashboard
├── css/
│   └── style.css          # Custom styles
├── js/
│   ├── firebase-config.js # Firebase configuration
│   ├── report.js          # Report form logic
│   ├── admin-login.js     # Admin authentication
│   └── admin-dashboard.js # Dashboard functionality
├── firebase.json          # Firebase hosting config
├── firestore.rules        # Firestore security rules
├── storage.rules          # Storage security rules
├── firestore.indexes.json # Firestore indexes
├── .firebaserc           # Firebase project config
└── README.md             # This file
```

## Usage

### For Victims (Users)

1. Visit the website homepage
2. Click "Report Your Case"
3. Fill out the form with:
   - Your personal information
   - Blackmailer's information (if known)
   - Case details
   - Upload evidence photos
4. Submit the report
5. Receive confirmation with case ID

### For Admins

1. Navigate to `/admin-login.html`
2. Login with admin credentials
3. View dashboard with all reports
4. Click "View Full Details" to see complete case information
5. View and download uploaded images

## Security Features

- ✅ Firebase Authentication for admin access
- ✅ Firestore security rules prevent unauthorized access
- ✅ Storage rules protect uploaded images
- ✅ HTTPS encryption for all data transmission
- ✅ Client-side form validation
- ✅ File size and type validation

## Firebase Free Tier Limits

- **Hosting**: 10 GB storage, 360 MB/day transfer
- **Firestore**: 1 GB storage, 50K reads/day, 20K writes/day
- **Storage**: 5 GB storage, 1 GB/day downloads
- **Authentication**: Unlimited users

## Customization

### Change Colors
Edit the Tailwind CSS classes in HTML files. Main colors:
- Primary: `indigo-600`
- Success: `green-600`
- Warning: `yellow-600`
- Danger: `red-600`

### Add More Fields
1. Add input fields in `report.html`
2. Update `js/report.js` to include new fields in `reportData`
3. Update `js/admin-dashboard.js` to display new fields

## Support & Contact

For issues or questions, please contact the development team.

## License

This project is created for educational and protective purposes.

---

**Important**: This is a support tool. Always contact local law enforcement for serious blackmail cases.
