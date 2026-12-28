import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAFdT50U84hb_KuJhyedgGVaV2m3fWNBvQ",
  authDomain: "altai-zdtg-premium.firebaseapp.com",
  projectId: "altai-zdtg-premium",
  storageBucket: "altai-zdtg-premium.firebasestorage.app",
  messagingSenderId: "682942446399",
  appId: "1:682942446399:web:d0d86cb3d9247b208f318a"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);