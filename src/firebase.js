import { initializeApp } from "firebase/app";

import {
  getAuth,
  GoogleAuthProvider,
} from "firebase/auth";

import { onAuthStateChanged } from "firebase/auth";

import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCUREv64FjAs-CdJ9R7ivIFEPv5eco_rwQ",
  authDomain: "noy-letters.firebaseapp.com",
  projectId: "noy-letters",
  storageBucket: "noy-letters.firebasestorage.app",
  messagingSenderId: "148896916278",
  appId: "1:148896916278:web:9d3a9b4ee717b2fc9ac997",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const provider = new GoogleAuthProvider();
provider.setCustomParameters({
  prompt: "select_account",
});

export const db = getFirestore(app);