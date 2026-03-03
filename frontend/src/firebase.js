// MODULAR SDK - ES6 modules
import { initializeApp } from 'firebase/app';
import { getMessaging, getToken, onMessage } from 'firebase/messaging';

const firebaseConfig = { 
 apiKey: "AIzaSyDyevXSUfvcYA7mW5sJjndYGfLhX8yLMxs",
    authDomain: "rapanel-c096e.firebaseapp.com",
    projectId: "rapanel-c096e",
    storageBucket: "rapanel-c096e.firebasestorage.app",
    messagingSenderId: "763046434608",
    appId: "1:763046434608:web:148887a039b7b933879af5"



};
const app = initializeApp(firebaseConfig);
export const messaging = getMessaging(app);
export { getToken, onMessage };
