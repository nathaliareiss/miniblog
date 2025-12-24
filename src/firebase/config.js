
import { initializeApp } from "firebase/app";
import {getFirestore} from 'firebase/firebase'


const firebaseConfig = {
  apiKey: "AIzaSyChRV4prhgWxIXp0puz4LozIKcJxU7_t8c",
  authDomain: "miniblog-d2b23.firebaseapp.com",
  projectId: "miniblog-d2b23",
  storageBucket: "miniblog-d2b23.firebasestorage.app",
  messagingSenderId: "246635197932",
  appId: "1:246635197932:web:b655cb0bb94b845d2abcc9",
  measurementId: "G-5HJ33RLQRM"
};


const app = initializeApp(firebaseConfig);

const db= getFirestore(app);

export {db};

