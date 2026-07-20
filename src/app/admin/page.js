"use client";

import { useState } from "react";

import {
  motion,
  AnimatePresence,
} from "framer-motion";

import { signInWithPopup } from "firebase/auth";

import {
  auth,
  provider,
  db,
} from "@/firebase";

import {
  collection,
  getDocs,
  orderBy,
  query,
} from "firebase/firestore";

import StarsBackground from "@/StarsBackground";


export default function AdminPage() {

  const [isAdmin, setIsAdmin] =
    useState(false);

  const [letters, setLetters] =
    useState([]);

  const [currentIndex, setCurrentIndex] =
    useState(0);

  const [direction, setDirection] =
    useState(1);


  const handleLogin = async () => {

    try {

      const result =
        await signInWithPopup(
          auth,
          provider
        );

      const email =
        result.user.email;


      if (
        email ===
        "akrimnafhm@gmail.com"
      ) {

        setIsAdmin(true);


        const q = query(
          collection(
            db,
            "letters"
          ),

          orderBy(
            "createdAt",
            "desc"
          )
        );


        const querySnapshot =
          await getDocs(q);


        const data =
          querySnapshot.docs.map(
            (doc) => ({

              id: doc.id,

              ...doc.data(),

            })
          );


        setLetters(data);


      } else {

        alert(
          "access denied."
        );

      }


    } catch (error) {

      console.log(error);

    }

  };


  const nextLetter = () => {

    setDirection(1);


    if (
      currentIndex ===
      letters.length - 1
    ) {

      setCurrentIndex(0);

    } else {

      setCurrentIndex(
        currentIndex + 1
      );

    }

  };


  const prevLetter = () => {

    setDirection(-1);


    if (
      currentIndex === 0
    ) {

      setCurrentIndex(
        letters.length - 1
      );

    } else {

      setCurrentIndex(
        currentIndex - 1
      );

    }

  };


  const formatTimestamp = (
    timestamp
  ) => {

    if (
      !timestamp ||
      !timestamp.toDate
    ) {

      return "";

    }


    return timestamp
      .toDate()
      .toLocaleString(
        "id-ID",
        {

          day: "numeric",

          month: "long",

          year: "numeric",

          hour: "2-digit",

          minute: "2-digit",

        }
      );

  };


  if (!isAdmin) {

    return (

      <main className="min-h-screen bg-black text-neutral-100 flex items-center justify-center px-6 relative overflow-hidden">


        <StarsBackground />


        <div className="absolute top-[-250px] left-1/2 -translate-x-1/2 w-[900px] h-[900px] bg-gradient-to-b from-white/10 to-transparent blur-[220px] rounded-full animate-pulse" />


        <div className="text-center relative z-10">


          <p className="uppercase tracking-[0.3em] text-zinc-500 text-sm mb-6">

            noy letters

          </p>


          <h1 className="text-5xl font-semibold mb-6">

            admin access

          </h1>


          <p className="text-zinc-400 mb-10">

            login with your google account first.

          </p>


          <button

            onClick={handleLogin}

            className="px-8 py-3 border border-white/10 rounded-full hover:bg-white hover:text-black hover:border-white/20 transition-all duration-500 ease-out"
          >

            continue with google

          </button>


        </div>


      </main>

    );

  }


  const currentLetter =
    letters[currentIndex];


  return (

    <main className="h-screen bg-black text-neutral-100 relative overflow-hidden">


      <StarsBackground />


      <div className="absolute top-[-250px] left-1/2 -translate-x-1/2 w-[900px] h-[900px] bg-gradient-to-b from-white/10 to-transparent blur-[220px] rounded-full animate-pulse" />


      <div className="relative z-10 h-full overflow-y-auto">


        <div className="min-h-full flex flex-col items-center px-6 py-20">


          {/* HEADER */}

          <div className="text-center mb-14">


            <p className="uppercase tracking-[0.3em] text-zinc-500 text-sm mb-6">

              noy letters

            </p>


            <h1 className="text-5xl md:text-7xl font-semibold mb-6 leading-tight">

              letters for noy.

            </h1>


            <p className="text-zinc-400 text-lg">

              pieces of thoughts people left for you.

            </p>


          </div>


          {currentLetter && (

            <div className="w-full max-w-5xl mx-auto">


              {/* COUNTER */}

              <p className="text-zinc-600 text-sm text-center mb-6">

                {currentIndex + 1} / {letters.length}

              </p>


              <AnimatePresence

                mode="wait"

                custom={direction}

              >


                <motion.div

                  key={
                    currentLetter.id
                  }


                  custom={direction}


                  drag="x"


                  dragConstraints={{

                    left: 0,

                    right: 0,

                  }}


                  dragElastic={0.25}


                  onDragEnd={(
                    event,

                    info

                  ) => {


                    if (
                      info.offset.x <
                      -100
                    ) {

                      nextLetter();

                    }


                    if (
                      info.offset.x >
                      100
                    ) {

                      prevLetter();

                    }

                  }}


                  variants={{

                    enter: (
                      direction
                    ) => ({

                      opacity: 0,

                      x:
                        direction > 0
                          ? 120
                          : -120,

                    }),


                    center: {

                      opacity: 1,

                      x: 0,

                    },


                    exit: (
                      direction
                    ) => ({

                      opacity: 0,

                      x:
                        direction > 0
                          ? -120
                          : 120,

                    }),

                  }}


                  initial="enter"


                  animate="center"


                  exit="exit"


                  transition={{

                    x: {

                      type: "spring",

                      stiffness: 300,

                      damping: 30,

                    },


                    opacity: {

                      duration: 0.25,

                    },

                  }}


                  className="w-full border border-white/10 rounded-[2rem] p-8 md:p-12 bg-white/[0.03] backdrop-blur-sm cursor-grab active:cursor-grabbing select-none"
                >


                  {/* HEADER LETTER */}

                  <div className="text-center mb-10">


                    <h2 className="text-3xl md:text-4xl font-semibold text-zinc-100">

                      from{" "}

                      {currentLetter.nickname}

                    </h2>


                    <p className="text-zinc-500 text-sm mt-2">

                      {currentLetter.email}

                    </p>


                    <p className="text-zinc-600 text-xs mt-2">

                      {formatTimestamp(
                        currentLetter.createdAt
                      )}

                    </p>


                  </div>


                  {/* FIRST THOUGHT */}

                  <div className="mb-10">


                    <p className="text-zinc-500 text-xs mb-3 uppercase tracking-[0.2em]">

                      first thought

                    </p>


                    <p className="text-lg md:text-xl text-zinc-200 leading-relaxed whitespace-pre-wrap">

                      {
                        currentLetter.firstThought
                      }

                    </p>


                  </div>


                  {/* LETTER */}

                  <div>


                    <p className="text-zinc-500 text-xs mb-3 uppercase tracking-[0.2em]">

                      letter

                    </p>


                    <p className="text-zinc-300 leading-[2] whitespace-pre-wrap text-base md:text-lg">

                      {
                        currentLetter.letter
                      }

                    </p>


                  </div>


                </motion.div>


              </AnimatePresence>


            </div>

          )}


        </div>


      </div>


    </main>

  );

}