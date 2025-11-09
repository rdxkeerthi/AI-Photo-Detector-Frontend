# 🏗️ System Architecture - AI Photo Detector

## 📐 Website Structure

```
┌─────────────────────────────────────────────────────────────┐
│                     AI Photo Detector                        │
│                  https://ai-photo-detector.web.app           │
└─────────────────────────────────────────────────────────────┘
                              │
                ┌─────────────┴─────────────┐
                │                           │
         ┌──────▼──────┐            ┌──────▼──────┐
         │  Public     │            │   Admin     │
         │  Section    │            │   Section   │
         └──────┬──────┘            └──────┬──────┘
                │                           │
    ┌───────────┼───────────┐              │
    │           │           │              │
┌───▼───┐  ┌───▼────┐  ┌───▼────┐    ┌───▼────┐
│ Home  │  │ Report │  │ About  │    │ Login  │
│ Page  │  │ Form   │  │ Info   │    │ Page   │
└───────┘  └────────┘  └────────┘    └────┬───┘
                                           │
                                      ┌────▼────┐
                                      │  Admin  │
                                      │Dashboard│
                                      └─────────┘
```

## 🗂️ File Structure

```
website/
│
├── 📄 HTML Files (Pages)
│   ├── index.html              # Landing page
│   ├── report.html             # Report submission form
│   ├── admin-login.html        # Admin authentication
│   └── admin-dashboard.html    # Admin panel
│
├── 🎨 Styling
│   └── css/
│       └── style.css           # Custom CSS styles
│
├── ⚙️ JavaScript
│   └── js/
│       ├── firebase-config.js  # Firebase initialization
│       ├── report.js           # Report form logic
│       ├── admin-login.js      # Login authentication
│       └── admin-dashboard.js  # Dashboard functionality
│
├── 🔥 Firebase Configuration
│   ├── firebase.json           # Hosting configuration
│   ├── .firebaserc            # Project settings
│   ├── firestore.rules        # Database security
│   ├── firestore.indexes.json # Database indexes
│   └── storage.rules          # Storage security
│
├── 📚 Documentation
│   ├── README.md              # Main documentation
│   ├── DEPLOYMENT_GUIDE.md    # Deployment instructions
│   ├── QUICK_START.md         # Quick reference
│   ├── FEATURES.md            # Feature list
│   └── ARCHITECTURE.md        # This file
│
├── 🛠️ Configuration
│   ├── package.json           # NPM configuration
│   ├── .gitignore            # Git ignore rules
│   └── setup.ps1             # Windows setup script
│
└── 🔒 Security
    ├── firestore.rules        # Database access rules
    └── storage.rules          # File storage rules
```

## 🔄 Data Flow Architecture

### User Report Submission Flow

```
┌─────────┐
│  User   │
│ Browser │
└────┬────┘
     │
     │ 1. Fill Form & Upload Images
     ▼
┌─────────────┐
│  report.js  │
│  (Frontend) │
└──────┬──────┘
       │
       │ 2. Validate Data
       ▼
┌──────────────┐
│   Firebase   │
│   Storage    │◄─── 3. Upload Images
└──────┬───────┘
       │
       │ 4. Get Image URLs
       ▼
┌──────────────┐
│   Firebase   │
│  Firestore   │◄─── 5. Save Report Data
└──────┬───────┘
       │
       │ 6. Return Success
       ▼
┌─────────────┐
│   Success   │
│   Modal     │
└─────────────┘
```

### Admin Dashboard Flow

```
┌─────────┐
│  Admin  │
│ Browser │
└────┬────┘
     │
     │ 1. Enter Credentials
     ▼
┌──────────────────┐
│ admin-login.js   │
│   (Frontend)     │
└────────┬─────────┘
         │
         │ 2. Authenticate
         ▼
┌──────────────────┐
│    Firebase      │
│  Authentication  │
└────────┬─────────┘
         │
         │ 3. Login Success
         ▼
┌──────────────────┐
│     Admin        │
│   Dashboard      │
└────────┬─────────┘
         │
         │ 4. Fetch Reports
         ▼
┌──────────────────┐
│    Firebase      │
│    Firestore     │◄─── 5. Query Reports
└────────┬─────────┘
         │
         │ 6. Return Data
         ▼
┌──────────────────┐
│   Display        │
│   Reports        │
└──────────────────┘
```

## 🔐 Security Architecture

### Authentication Layer

```
┌──────────────────────────────────────────┐
│         Firebase Authentication          │
├──────────────────────────────────────────┤
│  • Email/Password Provider               │
│  • Session Management                    │
│  • Token-based Auth                      │
└──────────────────────────────────────────┘
                    │
        ┌───────────┴───────────┐
        │                       │
   ┌────▼────┐            ┌────▼────┐
   │  Public │            │  Admin  │
   │  Access │            │  Access │
   └─────────┘            └─────────┘
```

### Firestore Security Rules

```
┌─────────────────────────────────────────┐
│         Firestore Security Rules        │
├─────────────────────────────────────────┤
│                                         │
│  /reports/{reportId}                    │
│  ├─ CREATE: allow (public)             │
│  ├─ READ: require auth                 │
│  ├─ UPDATE: require auth               │
│  └─ DELETE: require auth               │
│                                         │
└─────────────────────────────────────────┘
```

### Storage Security Rules

```
┌─────────────────────────────────────────┐
│         Storage Security Rules          │
├─────────────────────────────────────────┤
│                                         │
│  /reports/{filename}                    │
│  ├─ CREATE: allow (public)             │
│  ├─ READ: require auth                 │
│  └─ DELETE: require auth               │
│                                         │
└─────────────────────────────────────────┘
```

## 🗄️ Database Schema

### Firestore Collections

```
┌─────────────────────────────────────────┐
│           Firestore Database            │
└─────────────────────────────────────────┘
                    │
        ┌───────────┴───────────┐
        │                       │
   ┌────▼────┐            ┌────▼────┐
   │ reports │            │ (future)│
   │         │            │collections│
   └────┬────┘            └─────────┘
        │
        ├─ Document ID (auto-generated)
        │   ├─ victimName: string
        │   ├─ victimPhone: string
        │   ├─ victimEmail: string
        │   ├─ blackmailerName: string
        │   ├─ blackmailerPhone: string
        │   ├─ blackmailerInsta: string
        │   ├─ blackmailerEmail: string
        │   ├─ blackmailerSocial: string
        │   ├─ incidentDate: string
        │   ├─ caseDescription: string
        │   ├─ amountDemanded: string
        │   ├─ policeContacted: string
        │   ├─ imageUrls: array
        │   ├─ imageCount: number
        │   ├─ status: string
        │   └─ createdAt: timestamp
        │
        └─ (more documents...)
```

### Storage Structure

```
┌─────────────────────────────────────────┐
│          Firebase Storage               │
└─────────────────────────────────────────┘
                    │
        ┌───────────┴───────────┐
        │                       │
   ┌────▼────┐            ┌────▼────┐
   │ reports/│            │ (future)│
   │         │            │ folders │
   └────┬────┘            └─────────┘
        │
        ├─ timestamp_0_image1.jpg
        ├─ timestamp_1_image2.jpg
        ├─ timestamp_2_image3.jpg
        └─ ...
```

## 🌐 Network Architecture

```
┌──────────────┐
│   Internet   │
└──────┬───────┘
       │
       ▼
┌──────────────┐
│   Firebase   │
│   Hosting    │
│   (CDN)      │
└──────┬───────┘
       │
       ├─────────────────────────────┐
       │                             │
       ▼                             ▼
┌──────────────┐            ┌──────────────┐
│   Static     │            │   Firebase   │
│   Assets     │            │   Services   │
│ (HTML/CSS/JS)│            │              │
└──────────────┘            └──────┬───────┘
                                   │
                    ┌──────────────┼──────────────┐
                    │              │              │
                    ▼              ▼              ▼
            ┌──────────┐   ┌──────────┐   ┌──────────┐
            │Firestore │   │ Storage  │   │   Auth   │
            │          │   │          │   │          │
            └──────────┘   └──────────┘   └──────────┘
```

## 📱 Client-Side Architecture

```
┌─────────────────────────────────────────┐
│          Browser (Client)               │
├─────────────────────────────────────────┤
│                                         │
│  ┌────────────────────────────────┐    │
│  │         HTML Pages             │    │
│  │  (Structure & Content)         │    │
│  └────────────────────────────────┘    │
│                                         │
│  ┌────────────────────────────────┐    │
│  │      Tailwind CSS              │    │
│  │  (Styling & Layout)            │    │
│  └────────────────────────────────┘    │
│                                         │
│  ┌────────────────────────────────┐    │
│  │      JavaScript ES6+           │    │
│  │  (Logic & Interactivity)       │    │
│  │  ├─ firebase-config.js         │    │
│  │  ├─ report.js                  │    │
│  │  ├─ admin-login.js             │    │
│  │  └─ admin-dashboard.js         │    │
│  └────────────────────────────────┘    │
│                                         │
│  ┌────────────────────────────────┐    │
│  │    Firebase SDK (CDN)          │    │
│  │  ├─ Authentication             │    │
│  │  ├─ Firestore                  │    │
│  │  ├─ Storage                    │    │
│  │  └─ Analytics                  │    │
│  └────────────────────────────────┘    │
│                                         │
└─────────────────────────────────────────┘
```

## 🔄 State Management

### Authentication State

```
┌─────────────────────────────────────────┐
│      onAuthStateChanged Listener        │
├─────────────────────────────────────────┤
│                                         │
│  User Logged In?                        │
│  ├─ YES → Allow Admin Access           │
│  └─ NO  → Redirect to Login            │
│                                         │
└─────────────────────────────────────────┘
```

### Form State

```
┌─────────────────────────────────────────┐
│         Form State Management           │
├─────────────────────────────────────────┤
│                                         │
│  1. Empty Form (Initial)                │
│  2. User Input (Filling)                │
│  3. Validation (Checking)               │
│  4. Uploading (Processing)              │
│  5. Success/Error (Complete)            │
│                                         │
└─────────────────────────────────────────┘
```

## 🚀 Deployment Pipeline

```
┌──────────────┐
│  Developer   │
│   Machine    │
└──────┬───────┘
       │
       │ 1. firebase deploy
       ▼
┌──────────────┐
│  Firebase    │
│     CLI      │
└──────┬───────┘
       │
       │ 2. Build & Upload
       ▼
┌──────────────┐
│  Firebase    │
│   Hosting    │
└──────┬───────┘
       │
       │ 3. Deploy to CDN
       ▼
┌──────────────┐
│   Global     │
│     CDN      │
└──────┬───────┘
       │
       │ 4. Serve to Users
       ▼
┌──────────────┐
│    Users     │
│  Worldwide   │
└──────────────┘
```

## 📊 Performance Optimization

### Caching Strategy

```
┌─────────────────────────────────────────┐
│          Caching Layers                 │
├─────────────────────────────────────────┤
│                                         │
│  1. Browser Cache                       │
│     ├─ HTML: No cache                  │
│     ├─ CSS/JS: 1 hour                  │
│     └─ Images: 2 hours                 │
│                                         │
│  2. CDN Cache (Firebase)                │
│     └─ Global edge locations           │
│                                         │
│  3. Service Worker (Future)             │
│     └─ Offline support                 │
│                                         │
└─────────────────────────────────────────┘
```

## 🔍 Monitoring & Analytics

```
┌─────────────────────────────────────────┐
│      Firebase Analytics                 │
├─────────────────────────────────────────┤
│  • Page Views                           │
│  • User Engagement                      │
│  • Form Submissions                     │
│  • Error Tracking                       │
│  • Performance Metrics                  │
└─────────────────────────────────────────┘
```

---

**This architecture provides a scalable, secure, and maintainable solution for the AI Photo Detector platform.**
