
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCZgqPNxH5taRJ6AzI3gHzeKoY34S4MSpE",
  authDomain: "device-streaming-b599fa89.firebaseapp.com",
  projectId: "device-streaming-b599fa89",
  storageBucket: "device-streaming-b599fa89.firebasestorage.app",
  messagingSenderId: "861664700941",
  appId: "1:861664700941:web:eeeb73e017fdde8fe38344"
};


const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);