"use client";

import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "@/firebase";
import useUserStore from "@/store/userStore";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import PageTransition from "@/PageTransition";
import StarsBackground from "@/StarsBackground";

export default function LoginPage() {

    const setUser = useUserStore((state) => state.setUser);

    const router = useRouter();

    const handleLogin = async () => {

        try {

            const result = await signInWithPopup(auth, provider);

            setUser({
                name: result.user.displayName,
                email: result.user.email,
                photo: result.user.photoURL,
            });

            router.push("/intro");

        } catch (error) {

            console.log(error);
        }
    };

    return (
        <PageTransition>
            <main className="min-h-screen bg-black text-neutral-100 flex items-center justify-center px-6 relative overflow-hidden">
                <StarsBackground />

            <div className="absolute top-[-250px] left-1/2 -translate-x-1/2 w-[900px] h-[900px] bg-gradient-to-b from-white/10 to-transparent blur-[220px] rounded-full animate-pulse" />

            <div className="text-center relative z-10">

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="uppercase tracking-[0.3em] text-zinc-500 text-sm mb-6"
                >
                    noy letters
                </motion.p>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        duration: 0.6,
                        delay: 0.15,
                    }}
                    className="text-5xl font-semibold mb-6 leading-tight"
                >
                    before we start,
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        duration: 0.6,
                        delay: 0.3,
                    }}
                    className="text-zinc-400 mb-10 leading-relaxed"
                >
                    login with your google account first.
                </motion.p>

                <motion.button
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        duration: 0.6,
                        delay: 0.45,
                    }}
                    onClick={handleLogin}
                    className="px-8 py-3 border border-white/10 rounded-full hover:bg-white hover:text-black hover:border-white/20 transition-all duration-500 ease-out"
                >
                    continue with google
                </motion.button>

            </div>

        </main>
        </PageTransition>
    );
}