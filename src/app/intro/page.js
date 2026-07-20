"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import PageTransition from "@/PageTransition";
import StarsBackground from "@/StarsBackground";

export default function IntroPage() {

  const router = useRouter();

  return (
    <PageTransition>

      <main className="min-h-screen bg-black text-neutral-100 flex items-center justify-center px-6 relative overflow-hidden">

        <StarsBackground />

        <div className="absolute top-[-250px] left-1/2 -translate-x-1/2 w-[900px] h-[900px] bg-gradient-to-b from-white/10 to-transparent blur-[220px] rounded-full animate-pulse" />

        <div className="max-w-2xl text-center relative z-10">

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 1,
            }}
            className="uppercase tracking-[0.3em] text-zinc-500 text-sm mb-10"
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
              duration: 1,
              delay: 0.3,
            }}
            className="text-4xl md:text-5xl font-semibold leading-[1.5] mb-10"
          >
            for the people
            <br />
            who ever crossed paths with me.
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
              duration: 1,
              delay: 0.6,
            }}
            className="text-zinc-400 text-lg leading-[2] mb-14"
          >
            this space is for memories,
            thoughts,
            untold things,
            or anything you never got to say.
          </motion.p>

          <motion.p
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              duration: 1,
              delay: 0.9,
            }}
            className="text-zinc-500 italic mb-16"
          >
            — noy
          </motion.p>

          <motion.button
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 1,
              delay: 1.2,
            }}
            onClick={() => router.push("/questions")}
            className="px-8 py-3 border border-white/10 rounded-full hover:bg-white hover:text-black hover:border-white/20 transition-all duration-500 ease-out"
          >
            continue
          </motion.button>

        </div>

      </main>

    </PageTransition>
  );
}