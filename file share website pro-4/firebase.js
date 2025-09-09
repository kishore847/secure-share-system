
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyCb9j-5VqtVUZBGwwmf3efZHDIDIzKMuH0",
  authDomain: "college-fileshare.firebaseapp.com",
  projectId: "college-fileshare",
  storageBucket: "college-fileshare.firebasestorage.app",
  messagingSenderId: "434976959159",
  appId: "1:434976959159:web:9ce0600a08f24467bdbb32"
};


const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const storage = getStorage(app);

export { db, storage };
