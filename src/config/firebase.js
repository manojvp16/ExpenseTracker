// // import { initializeApp } from "firebase/app";

// const firebaseConfig = {
//   apiKey: "AIzaSyD1BgmRXgVpqU0sKZiEg367ZdLpGIf4UXU",
//   authDomain: "expensetracker-fa3ca.firebaseapp.com",
//   projectId: "expensetracker-fa3ca",
//   storageBucket: "expensetracker-fa3ca.firebasestorage.app",
//   messagingSenderId: "331219232205",
//   appId: "1:331219232205:web:0919d72efed40cdd3ed084",
// };
// export { firebaseConfig };
// // // Initialize Firebase
// // export const app = initializeApp(firebaseConfig);

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

export { firebaseConfig };
