"use client";

import {
  useEffect,
  useState,
} from "react";

import { useRouter } from "next/navigation";

import { motion } from "framer-motion";

import useUserStore from "@/store/userStore";

import PageTransition from "@/PageTransition";

import StarsBackground from "@/StarsBackground";

import ProgressBar from "@/ProgressBar";


export default function QuestionsPage() {

  const router = useRouter();


  const user = useUserStore(
    (state) => state.user
  );


  const nicknameStore = useUserStore(
    (state) => state.nickname
  );


  const updateNickname = useUserStore(
    (state) => state.updateNickname
  );


  const [nickname, setNickname] = useState(
    nicknameStore || ""
  );


  useEffect(() => {

    if (!user) {

      router.replace("/login");

    }

  }, [
    user,
    router,
  ]);


  const handleNext = () => {

    if (!nickname.trim()) return;

    updateNickname(nickname);

    router.push("/memory");

  };


  const handleBack = () => {

    updateNickname(nickname);

    router.push("/intro");

  };


  // Jangan tampilkan isi halaman
  // jika user belum login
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


              <ProgressBar progress={25} />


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
                hi, {user?.name}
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
                what should i call you here?
              </motion.p>


              <motion.input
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
                type="text"
                placeholder="type your name..."
                value={nickname}
                onChange={(e) => {

                  setNickname(e.target.value);

                  updateNickname(e.target.value);

                }}
                onKeyDown={(e) => {

                  if (

                    e.key === "Enter" &&

                    nickname.trim()

                  ) {

                    handleNext();

                  }

                }}
                className="w-full bg-white/[0.03] border border-white/10 rounded-[2rem] px-6 py-5 outline-none focus:border-white/20 focus:bg-white/[0.05] transition-all duration-500 mb-10 text-zinc-200 placeholder:text-zinc-600"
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
                  disabled={!nickname.trim()}
                  className={`px-8 py-3 rounded-full transition-all duration-500 ease-out border ${
                    nickname.trim()

                      ? "border-white/10 hover:bg-white hover:text-black hover:border-white/20"

                      : "border-white/5 text-zinc-600 cursor-not-allowed"

                  }`}
                >
                  next
                </button>


              </motion.div>


            </div>


          </div>


        </div>


      </main>

    </PageTransition>

  );

}