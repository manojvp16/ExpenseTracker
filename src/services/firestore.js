import {
  collection,
  addDoc,
  onSnapshot,
  doc,
  updateDoc,
  setDoc,
  serverTimestamp,
  query,
  getDocs,
} from "firebase/firestore";
import { auth, db } from "../main.jsx";

// Add transaction to income or expenses (auto-creates sub-collection)
export const addTransaction = async (type, data) => {
  // type: 'income' or 'expenses'
  const userId = auth.currentUser?.uid;
  if (!userId) throw new Error("User not authenticated");
  const colRef = collection(db, "users", userId, type);
  return await addDoc(colRef, {
    ...data,
    type,
    createdAt: serverTimestamp(),
  });
};

// Update budget (as fields in user doc – merges to avoid overwrites)
export const updateBudget = async (budgetData) => {
  const userId = auth.currentUser?.uid;
  if (!userId) throw new Error("User not authenticated");
  const userRef = doc(db, "users", userId);
  await updateDoc(userRef, { budget: budgetData }, { merge: true });
};

// Subscribe to collection (real-time updates)
export const subscribeCollection = (type, callback) => {
  const userId = auth.currentUser?.uid;
  if (!userId) return () => {};
  const colRef = collection(db, "users", userId, type);
  return onSnapshot(colRef, (snapshot) => {
    const data = snapshot.docs.map((d) => ({
      id: d.id,
      ...d.data(),
      date: d.data().date?.toDate ? d.data().date.toDate() : d.data().date, // Convert Timestamp to Date
    }));
    callback(data);
  });
};

// Subscribe to budget (from user doc – real-time)
export const subscribeBudget = (callback) => {
  const userId = auth.currentUser?.uid;
  if (!userId) return () => {};
  const userRef = doc(db, "users", userId);
  return onSnapshot(userRef, (snap) => {
    const userData = snap.data() || {};
    callback(userData.budget || {});
  });
};

// Initial fetch (one-time, for fallback)
export const fetchCollection = async (type) => {
  const userId = auth.currentUser?.uid;
  if (!userId) return [];
  const q = query(collection(db, "users", userId, type));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({
    id: d.id,
    ...d.data(),
    date: d.data().date?.toDate ? d.data().date.toDate() : d.data().date,
  }));
};
