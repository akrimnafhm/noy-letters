"use client";

import { useEffect, useRef, useState } from "react";

import { useRouter } from "next/navigation";

import { motion } from "framer-motion";

import {
  collection,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";

import { signOut } from "firebase/auth";

import { db, auth } from "@/firebase";

import useUserStore from "@/store/userStore";

import PageTransition from "@/PageTransition";

import StarsBackground from "@/StarsBackground";

import ProgressBar from "@/ProgressBar";


export default function DonePage() {

  const router = useRouter();


  const user = useUserStore(
    (state) => state.user
  );


  const nickname = useUserStore(
    (state) => state.nickname
  );


  const firstThought = useUserStore(
    (state) => state.firstThought
  );


  const letter = useUserStore(
    (state) => state.letter
  );


  const clearAll = useUserStore(
    (state) => state.clearAll
  );


  const logout = useUserStore(
    (state) => state.logout
  );


  const hasSubmitted = useRef(false);


  const [loading, setLoading] = useState(true);


  const [success, setSuccess] = useState(false);


  useEffect(() => {

    // Mencegah submit dua kali
    if (hasSubmitted.current) {

      return;

    }


    hasSubmitted.current = true;


    const submitLetter = async () => {

      try {

        await addDoc(

          collection(db, "letters"),

          {

            name: user?.name || "",

            email: user?.email || "",

            photo: user?.photo || "",

            nickname,

            firstThought,

            letter,

            createdAt: serverTimestamp(),

          }

        );


        // Hapus draft user setelah berhasil submit
        clearAll();


        // Logout dari Zustand
        logout();


        // Logout dari Firebase Authentication
        await signOut(auth);


        setSuccess(true);


      } catch (error) {

        console.error(

          "Failed to submit letter:",

          error

        );


        // Kalau gagal, izinkan percobaan ulang
        hasSubmitted.current = false;

      }


      setLoading(false);

    };


    submitLetter();


  }, [

    user,

    nickname,

    firstThought,

    letter,

    clearAll,

    logout,

  ]);


  return (

    <PageTransition>

      <main className="h-screen bg-black text-neutral-100 relative overflow-hidden">


        <StarsBackground />


        <div className="absolute top-[-250px] left-1/2 -translate-x-1/2 w-[900px] h-[900px] bg-gradient-to-b from-white/10 to-transparent blur-[220px] rounded-full animate-pulse" />


        <div className="relative z-10 h-full overflow-y-auto">


          <div className="min-h-full flex items-center justify-center px-6 py-20">


            <div className="max-w-2xl w-full text-center relative z-10">


              <ProgressBar progress={100} />


              {loading ? (

                <motion.div

                  initial={{

                    opacity: 0,

                  }}

                  animate={{

                    opacity: 1,

                  }}

                  className="space-y-6"

                >

                  <p className="uppercase tracking-[0.3em] text-zinc-500 text-sm">

                    noy letters

                  </p>


                  <h1 className="text-4xl font-semibold">

                    sending your letter...

                  </h1>

                </motion.div>

              ) : (

                <motion.div

                  initial={{

                    opacity: 0,

                    y: 20,

                  }}

                  animate={{

                    opacity: 1,

                    y: 0,

                  }}

                  transition={{

                    duration: 0.8,

                  }}

                  className="space-y-8"

                >

                  <p className="uppercase tracking-[0.3em] text-zinc-500 text-sm">

                    noy letters

                  </p>


                  <h1 className="text-5xl font-semibold leading-tight">

                    {success

                      ? "thank you."

                      : "something went wrong."

                    }

                  </h1>


                  <p className="text-zinc-400 text-lg leading-[2] max-w-xl mx-auto">

                    {success

                      ? `thank you for leaving a piece of your mind here, and thank you for being a part of my life.
                      honestly, i don't think you realize how much ur presence has made my life a little more colorful.
                      i know people come and people go, and everyone probably has their own time in our lives.
                      but i really hope our time doesn't end anytime soon.
                      i hope that even if life gets busy and takes us to different places,
                      we won't ever become strangers to each other.
                      so please, pls don't be a stranger.
                      i love you more than u know. and i'm really, really grateful to have you in my life. ♡`

                      : "your letter could not be sent. please try again."

                    }

                  </p>


                  <p className="text-zinc-600 italic">

                    {success

                      ? "your words are safely received."

                      : "something went wrong while sending your letter."

                    }

                  </p>


                  <div className="flex items-center justify-center gap-4 pt-6">


                    <button

                      onClick={() => router.push("/")}

                      className="px-8 py-3 border border-white/10 rounded-full hover:bg-white hover:text-black hover:border-white/20 transition-all duration-500 ease-out"

                    >

                      write another letter

                    </button>


                  </div>


                </motion.div>

              )}

            </div>


          </div>


        </div>


      </main>

    </PageTransition>

  );

}