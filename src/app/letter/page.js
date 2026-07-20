"use client";

import {
  useEffect,
  useState,
  useRef,
} from "react";

import { useRouter } from "next/navigation";

import { motion } from "framer-motion";

import useUserStore from "@/store/userStore";

import PageTransition from "@/PageTransition";

import StarsBackground from "@/StarsBackground";

import ProgressBar from "@/ProgressBar";


export default function LetterPage() {

  const router = useRouter();


  const user = useUserStore(
    (state) => state.user
  );


  const letterStore = useUserStore(
    (state) => state.letter
  );


  const updateLetter = useUserStore(
    (state) => state.updateLetter
  );


  const [letter, setLetter] = useState(

    letterStore || ""

  );


  const textareaRef = useRef(null);


  useEffect(() => {

    if (!user) {

      router.replace("/login");

    }

  }, [

    user,

    router,

  ]);


  const handleNext = () => {

    if (!letter.trim()) return;


    updateLetter(letter);


    router.push("/done");

  };


  const handleBack = () => {

    updateLetter(letter);


    router.push("/memory");

  };


  if (!user) {

    return null;

  }


  return (

    <PageTransition>

      <main className="h-screen bg-black text-neutral-100 relative overflow-hidden">


        <StarsBackground />


        <div className="absolute top-[-250px] left-1/2 -translate-x-1/2 w-[900px] h-[900px] bg-gradient-to-b from-white/10 to-transparent blur-[220px] rounded-full animate-pulse" />


        <div className="relative z-10 h-full overflow-y-auto">


          <div className="min-h-full flex items-center justify-center px-6 py-20">


            <div className="max-w-2xl w-full relative z-10">


              <ProgressBar progress={75} />


              <motion.p
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.6,
                }}
                className="uppercase tracking-[0.3em] text-zinc-500 text-sm mb-6"
              >
                noy letters
              </motion.p>


              <motion.h1
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.6,
                  delay: 0.15,
                }}
                className="text-5xl font-semibold mb-6 leading-tight"
              >
                tell me anything.
              </motion.h1>


              <motion.p
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.6,
                  delay: 0.3,
                }}
                className="text-zinc-400 text-lg mb-12 leading-relaxed"
              >
                things you never said directly,
                memories about me,
                things i should improve,
                things you appreciate,
                or literally anything you want me to know.
                pls lagi pengen dapet longtext,
                jadi ketik smpe jarimu pegel heheh :p
              </motion.p>


              <motion.textarea
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.6,
                  delay: 0.45,
                }}
                ref={textareaRef}
                placeholder="write here..."
                value={letter}
                onChange={(e) => {

                  setLetter(e.target.value);


                  updateLetter(
                    e.target.value
                  );


                  textareaRef.current.style.height =
                    "auto";


                  textareaRef.current.style.height =
                    textareaRef.current.scrollHeight +
                    "px";

                }}
                className="w-full min-h-[320px] overflow-hidden bg-white/[0.03] border border-white/10 rounded-[2rem] px-6 py-5 outline-none focus:border-white/20 focus:bg-white/[0.05] transition-all duration-500 resize-none mb-10 leading-[2] text-zinc-200 placeholder:text-zinc-600"
              />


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
                  duration: 0.6,
                  delay: 0.6,
                }}
                className="flex items-center justify-between"
              >


                <button
                  onClick={handleBack}
                  className="px-8 py-3 border border-white/10 rounded-full hover:bg-white hover:text-black hover:border-white/20 transition-all duration-500 ease-out"
                >
                  back
                </button>


                <button
                  onClick={handleNext}
                  disabled={!letter.trim()}
                  className={`px-8 py-3 rounded-full transition-all duration-500 ease-out border ${
                    letter.trim()

                      ? "border-white/10 hover:bg-white hover:text-black hover:border-white/20"

                      : "border-white/5 text-zinc-600 cursor-not-allowed"

                  }`}
                >
                  finish
                </button>


              </motion.div>


            </div>


          </div>


        </div>


      </main>

    </PageTransition>

  );

}