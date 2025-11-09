// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-analytics.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBKrYH85aQspHKkH0WI9AYqCUD997pbWso",
  authDomain: "ai-photo-detector.firebaseapp.com",
  databaseURL: "https://ai-photo-detector-default-rtdb.firebaseio.com",
  projectId: "ai-photo-detector",
  storageBucket: "ai-photo-detector.firebasestorage.app",
  messagingSenderId: "1080044213462",
  appId: "1:1080044213462:web:4ebe3b7cadad83807b6577",
  measurementId: "G-W6Z3V3P39E"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const db = getDatabase(app);

export { app, analytics, auth, db };
