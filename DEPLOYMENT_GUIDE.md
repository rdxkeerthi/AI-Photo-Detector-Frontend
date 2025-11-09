# 🚀 Deployment Guide - AI Photo Detector

## Quick Start Deployment

### Step 1: Install Firebase CLI

Open PowerShell or Command Prompt and run:

```bash
npm install -g firebase-tools
```

### Step 2: Login to Firebase

```bash
firebase login
```

This will open your browser. Login with your Google account.

### Step 3: Navigate to Project Directory

```bash
cd C:\Users\admin\Downloads\website
```

### Step 4: Deploy Firestore Rules

```bash
firebase deploy --only firestore:rules
```

### Step 5: Deploy Storage Rules

```bash
firebase deploy --only storage:rules
```

### Step 6: Deploy Website

```bash
firebase deploy --only hosting
```

Your website will be live at: `https://ai-photo-detector.web.app`

---

## Initial Firebase Setup (One-Time)

### 1. Enable Firestore Database

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select project: **ai-photo-detector**
3. Click **Firestore Database** in left menu
4. Click **Create Database**
5. Select **Start in production mode**
6. Choose your location (e.g., asia-south1 for India)
7. Click **Enable**

### 2. Enable Storage

1. In Firebase Console, click **Storage** in left menu
2. Click **Get Started**
3. Click **Next** (rules will be deployed via CLI)
4. Choose same location as Firestore
5. Click **Done**

### 3. Enable Authentication

1. In Firebase Console, click **Authentication** in left menu
2. Click **Get Started**
3. Click **Sign-in method** tab
4. Enable **Email/Password** provider
5. Click **Save**

### 4. Create Admin User

1. In Authentication, click **Users** tab
2. Click **Add User**
3. Enter admin email: `admin@yourdomain.com`
4. Enter a strong password
5. Click **Add User**

**Important**: Save these credentials securely! You'll need them to access the admin dashboard.

---

## Testing Locally

### Option 1: Firebase Emulator (Recommended)

```bash
firebase serve
```

Visit: `http://localhost:5000`

### Option 2: Simple HTTP Server

Using Python:
```bash
python -m http.server 8000
```

Using Node.js:
```bash
npx http-server
```

---

## Post-Deployment Checklist

- [ ] Website is accessible at Firebase hosting URL
- [ ] Test user can submit a report
- [ ] Images upload successfully
- [ ] Admin can login
- [ ] Admin can view reports in dashboard
- [ ] Admin can view uploaded images
- [ ] Mobile responsive design works
- [ ] All pages load without errors

---

## Troubleshooting

### Issue: "Permission denied" when deploying

**Solution**: Run `firebase login` again and ensure you're logged in with the correct Google account.

### Issue: "Project not found"

**Solution**: Check `.firebaserc` file contains correct project ID: `ai-photo-detector`

### Issue: Images not uploading

**Solution**: 
1. Check Storage is enabled in Firebase Console
2. Verify storage rules are deployed: `firebase deploy --only storage:rules`
3. Check browser console for errors

### Issue: Admin can't login

**Solution**:
1. Verify Authentication is enabled in Firebase Console
2. Check admin user exists in Authentication → Users
3. Verify email/password are correct

### Issue: Reports not showing in dashboard

**Solution**:
1. Check Firestore is enabled
2. Verify firestore rules are deployed: `firebase deploy --only firestore:rules`
3. Check browser console for errors

---

## Updating the Website

After making changes to HTML, CSS, or JS files:

```bash
firebase deploy --only hosting
```

After changing security rules:

```bash
firebase deploy --only firestore:rules,storage:rules
```

---

## Custom Domain Setup (Optional)

1. In Firebase Console → Hosting
2. Click **Add custom domain**
3. Enter your domain name
4. Follow DNS configuration instructions
5. Wait for SSL certificate provisioning (can take 24 hours)

---

## Monitoring & Analytics

### View Analytics

1. Firebase Console → Analytics
2. View user engagement, page views, etc.

### View Usage

1. Firebase Console → Usage and billing
2. Monitor Firestore reads/writes
3. Monitor Storage usage
4. Monitor Hosting bandwidth

---

## Security Best Practices

✅ **Never commit Firebase config with sensitive data to public repos**
✅ **Regularly review Firestore and Storage rules**
✅ **Use strong passwords for admin accounts**
✅ **Enable 2FA on Firebase account**
✅ **Monitor authentication logs for suspicious activity**
✅ **Regularly backup Firestore data**

---

## Backup & Export Data

### Export Firestore Data

```bash
firebase firestore:export gs://ai-photo-detector.appspot.com/backups
```

### Download Storage Files

Use Firebase Console → Storage → Download files manually

---

## Support

For Firebase-specific issues:
- [Firebase Documentation](https://firebase.google.com/docs)
- [Firebase Support](https://firebase.google.com/support)

For website issues:
- Check browser console for errors
- Review README.md for configuration details

---

## Cost Monitoring

Firebase Free Tier includes:
- **Hosting**: 10 GB storage, 360 MB/day transfer
- **Firestore**: 1 GB storage, 50K reads/day, 20K writes/day
- **Storage**: 5 GB storage, 1 GB/day downloads
- **Authentication**: Unlimited

To monitor usage:
1. Firebase Console → Usage and billing
2. Set up budget alerts
3. Monitor daily usage

---

**🎉 Your website is now live and ready to help victims!**
