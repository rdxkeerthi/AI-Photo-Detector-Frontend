# ⚡ Quick Start Guide

## 🚀 Deploy in 5 Minutes

### Prerequisites
- Node.js installed
- Google account for Firebase

### Step 1: Install Firebase CLI
```bash
npm install -g firebase-tools
```

### Step 2: Login to Firebase
```bash
firebase login
```

### Step 3: Navigate to Project
```bash
cd C:\Users\admin\Downloads\website
```

### Step 4: Deploy Everything
```bash
firebase deploy
```

**Done!** Your website is live at: `https://ai-photo-detector.web.app`

---

## 🔧 One-Time Firebase Setup

### Enable Required Services

1. **Firestore Database**
   - Firebase Console → Firestore Database → Create Database
   - Choose "Production mode"
   - Select location

2. **Storage**
   - Firebase Console → Storage → Get Started
   - Click through the setup

3. **Authentication**
   - Firebase Console → Authentication → Get Started
   - Enable "Email/Password" provider

4. **Create Admin User**
   - Authentication → Users → Add User
   - Email: `your-admin@email.com`
   - Password: `YourSecurePassword123!`

---

## 📝 Common Commands

### Deploy Website Only
```bash
firebase deploy --only hosting
```

### Deploy Security Rules Only
```bash
firebase deploy --only firestore:rules,storage:rules
```

### Test Locally
```bash
firebase serve
```
Visit: `http://localhost:5000`

### View Logs
```bash
firebase functions:log
```

---

## 🔑 Admin Access

1. Go to: `https://ai-photo-detector.web.app/admin-login.html`
2. Login with admin credentials you created
3. View all reports in dashboard

---

## 🧪 Testing the Website

### Test User Flow
1. Visit homepage
2. Click "Report Your Case"
3. Fill out form
4. Upload test images
5. Submit
6. Verify success message

### Test Admin Flow
1. Go to admin login
2. Login with admin credentials
3. Verify dashboard loads
4. Click "View Full Details" on a report
5. Verify images are visible

---

## 🆘 Quick Troubleshooting

### Can't Deploy?
```bash
firebase login --reauth
```

### Images Not Uploading?
- Check Storage is enabled in Firebase Console
- Verify storage rules deployed

### Admin Can't Login?
- Verify Authentication is enabled
- Check admin user exists in Firebase Console
- Verify email/password are correct

### Reports Not Showing?
- Check Firestore is enabled
- Verify firestore rules deployed
- Check browser console for errors

---

## 📞 Support Resources

- **Firebase Docs**: https://firebase.google.com/docs
- **Tailwind CSS**: https://tailwindcss.com/docs
- **Font Awesome**: https://fontawesome.com/icons

---

## 🎯 Quick Customization

### Change Website Title
Edit `<title>` tags in HTML files

### Change Colors
Replace `indigo-600` with your preferred Tailwind color:
- `blue-600`
- `purple-600`
- `green-600`
- etc.

### Add More Form Fields
1. Add input in `report.html`
2. Update `js/report.js` → `reportData` object
3. Update `js/admin-dashboard.js` → display logic

---

## 📊 Monitor Usage

Firebase Console → Usage and billing

**Free Tier Limits:**
- Hosting: 10 GB storage, 360 MB/day
- Firestore: 50K reads/day, 20K writes/day
- Storage: 5 GB, 1 GB/day downloads

---

## ✅ Deployment Checklist

- [ ] Firebase CLI installed
- [ ] Logged into Firebase
- [ ] Firestore enabled
- [ ] Storage enabled
- [ ] Authentication enabled
- [ ] Admin user created
- [ ] Website deployed
- [ ] Security rules deployed
- [ ] Tested user submission
- [ ] Tested admin login
- [ ] Verified images upload
- [ ] Checked mobile responsiveness

---

**🎉 You're all set! Your website is ready to help victims.**
