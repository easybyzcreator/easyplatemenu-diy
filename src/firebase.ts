import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD68tSAPb59AtY-GUF8XNUg7co8OCQUN_w",
  authDomain: "app-easy-plate-menu.firebaseapp.com",
  projectId: "app-easy-plate-menu",
  storageBucket: "app-easy-plate-menu.firebasestorage.app",
  messagingSenderId: "13024052420",
  appId: "1:13024052420:web:db45648cddf3eac7df7591",
  measurementId: "G-GJRK4HDEPW"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const analytics = getAnalytics(app);
