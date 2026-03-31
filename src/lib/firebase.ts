import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyAwB8kKS7UFGXK-XGLGRTEMcNZwXJE7LiU",
    authDomain: "guestbooook-abc80.firebaseapp.com",
    projectId: "guestbooook-abc80",
    storageBucket: "guestbooook-abc80.firebasestorage.app",
    messagingSenderId: "1019066379206",
    appId: "1:1019066379206:web:04dd2c1c41ced5600460c7"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
