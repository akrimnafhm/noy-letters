"use client";

import { useEffect } from "react";

import { onAuthStateChanged } from "firebase/auth";

import { auth } from "@/firebase";

import useUserStore from "@/store/userStore";


export default function AuthProvider({ children }) {

  const setUser = useUserStore(
    (state) => state.setUser
  );

  const logout = useUserStore(
    (state) => state.logout
  );


  useEffect(() => {

    const unsubscribe = onAuthStateChanged(

      auth,

      (user) => {

        if (user) {

          setUser({

            name: user.displayName,

            email: user.email,

            photo: user.photoURL,

          });

        } else {

          logout();

        }

      }

    );


    return () => unsubscribe();

  }, [setUser, logout]);


  return children;

}