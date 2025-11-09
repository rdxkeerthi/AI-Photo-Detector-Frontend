# 🔥 Firebase Hosting Structure

## 📁 Project Structure for Firebase Hosting

```
website/
├── index.html                 ✅ Main landing page
├── user-login.html           ✅ User login with Google
├── user-dashboard.html       ✅ User dashboard
├── report.html               ✅ Report submission form
├── admin-login.html          ✅ Admin login (hidden)
├── admin-dashboard.html      ✅ Admin dashboard
│
├── css/
│   └── style.css            ✅ Custom styles
│
├── js/
│   ├── firebase-config.js   ✅ Firebase initialization
│   ├── report.js            ✅ Report form logic
│   ├── user-login.js        ✅ User authentication
│   ├── user-dashboard.js    ✅ User dashboard logic
│   ├── admin-login.js       ✅ Admin authentication
│   └── admin-dashboard.js   ✅ Admin dashboard logic
│
├── firebase.json            ✅ Hosting configuration
├── .firebaserc              ✅ Project settings
├── firestore.rules          ✅ Database security rules
├── firestore.indexes.json   ✅ Database indexes
└── storage.rules            ✅ Storage security rules
```

---

## 🚀 Deployment Commands

### Deploy Everything
```bash
firebase deploy
```

### Deploy Only Hosting
```bash
firebase deploy --only hosting
```

### Deploy Only Rules
```bash
firebase deploy --only firestore:rules,storage:rules
```

---

## 🌐 URL Structure After Deployment

### Public URLs:
- **Homepage**: `https://ai-photo-detector.web.app/`
- **User Login**: `https://ai-photo-detector.web.app/user-login.html`
- **User Dashboard**: `https://ai-photo-detector.web.app/user-dashboard.html`
- **Report Form**: `https://ai-photo-detector.web.app/report.html`

### Hidden URLs (Not Linked):
- **Admin Login**: `https://ai-photo-detector.web.app/admin-login.html`
- **Admin Dashboard**: `https://ai-photo-detector.web.app/admin-dashboard.html`

---

## ⚙️ Firebase Configuration Files

### 1. firebase.json
```json
{
  "hosting": {
    "public": ".",
    "ignore": [
      "firebase.json",
      "**/.*",
      "**/node_modules/**"
    ],
    "rewrites": [
      {
        "source": "**",
        "destination": "/index.html"
      }
    ]
  },
  "firestore": {
    "rules": "firestore.rules",
    "indexes": "firestore.indexes.json"
  },
  "storage": {
    "rules": "storage.rules"
  }
}
```

### 2. .firebaserc
```json
{
  "projects": {
    "default": "ai-photo-detector"
  }
}
```

---

## 🔒 Security Rules

### Firestore Rules (firestore.rules)
- ✅ Anyone can CREATE reports (victims)
- ✅ Users can READ their own reports
- ✅ Admins can READ all reports
- ✅ Only admins can UPDATE/DELETE

### Storage Rules (storage.rules)
- ✅ Anyone can UPLOAD images (victims)
- ✅ Only authenticated users can READ images
- ✅ Only admins can DELETE images

---

## 📋 Pre-Deployment Checklist

### Firebase Console Setup:
- [ ] Firestore Database enabled
- [ ] Storage enabled
- [ ] Authentication enabled
- [ ] Google Sign-In provider enabled
- [ ] Email/Password provider enabled (for admin)
- [ ] Admin user created

### Local Setup:
- [ ] Firebase CLI installed (`npm install -g firebase-tools`)
- [ ] Logged into Firebase (`firebase login`)
- [ ] Project initialized
- [ ] All files in correct structure

### Deployment:
- [ ] Deploy security rules first
- [ ] Deploy hosting
- [ ] Test all pages
- [ ] Test user login
- [ ] Test admin login
- [ ] Test report submission

---

## 🧪 Testing After Deployment

### 1. Test Homepage
```
Visit: https://ai-photo-detector.web.app
✓ Page loads correctly
✓ Navigation works
✓ All links functional
```

### 2. Test User Login
```
Visit: https://ai-photo-detector.web.app/user-login.html
✓ Google Sign-In button works
✓ Redirects to dashboard after login
✓ Can view own reports
```

### 3. Test Report Submission
```
Visit: https://ai-photo-detector.web.app/report.html
✓ Form loads
✓ Can upload images
✓ Can submit report
✓ Success message appears
```

### 4. Test Admin Login
```
Visit: https://ai-photo-detector.web.app/admin-login.html
✓ Login form works
✓ Redirects to admin dashboard
✓ Can view all reports
```

---

## 🔄 Update Workflow

### Making Changes:
1. Edit files locally
2. Test locally: `firebase serve`
3. Deploy: `firebase deploy --only hosting`
4. Verify changes on live site

### Updating Rules:
1. Edit `firestore.rules` or `storage.rules`
2. Deploy: `firebase deploy --only firestore:rules,storage:rules`
3. Test security in Firebase Console

---

## 📊 Monitoring

### View Analytics:
- Firebase Console → Analytics
- Track page views, user engagement

### View Logs:
- Firebase Console → Hosting
- Check deployment history

### Monitor Usage:
- Firebase Console → Usage and billing
- Track Firestore reads/writes
- Monitor Storage usage
- Check bandwidth usage

---

## 🆘 Common Issues

### Issue: 404 Not Found
**Solution**: Check `firebase.json` rewrites configuration

### Issue: CSS/JS Not Loading
**Solution**: Check file paths are relative, not absolute

### Issue: Authentication Not Working
**Solution**: 
- Check Firebase config in `firebase-config.js`
- Verify Authentication is enabled in Console
- Check authorized domains in Firebase Console

### Issue: Can't Read Reports
**Solution**:
- Deploy security rules: `firebase deploy --only firestore:rules`
- Check user is authenticated
- Verify email matches report data

---

## 📱 Mobile Responsiveness

All pages are mobile-responsive:
- ✅ Navigation collapses on mobile
- ✅ Forms adapt to screen size
- ✅ Images scale properly
- ✅ Buttons are touch-friendly

---

## 🎯 Performance Optimization

### Caching:
- HTML: No cache (always fresh)
- CSS/JS: 1 hour cache
- Images: 2 hours cache

### CDN:
- Tailwind CSS via CDN
- Font Awesome via CDN
- Firebase SDK via CDN

### Optimization:
- Minified CSS
- Optimized images
- Lazy loading where applicable

---

## 🔐 Environment Variables

No environment variables needed! All configuration is in:
- `js/firebase-config.js` (Firebase credentials)
- `firebase.json` (Hosting config)
- `.firebaserc` (Project ID)

---

## 📞 Support Resources

- **Firebase Docs**: https://firebase.google.com/docs/hosting
- **Firebase Console**: https://console.firebase.google.com/project/ai-photo-detector
- **Hosting Dashboard**: https://console.firebase.google.com/project/ai-photo-detector/hosting

---

**Your website is ready for deployment! 🚀**
