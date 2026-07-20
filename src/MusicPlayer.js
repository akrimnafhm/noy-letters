"use client";

import { useEffect, useRef, useState } from "react";

export default function MusicPlayer() {

  const audioRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {

    if (audioRef.current) {

      audioRef.current.volume = 0.08;
    }

    const startMusic = async () => {

      if (audioRef.current) {

        try {

          await audioRef.current.play();

          setIsPlaying(true);

        } catch (error) {

          console.log(error);
        }
      }
    };

    window.addEventListener("click", startMusic, {
      once: true,
    });

    return () => {

      window.removeEventListener(
        "click",
        startMusic
      );
    };

  }, []);

  const toggleMusic = async () => {

    if (!audioRef.current) return;

    if (isPlaying) {

      audioRef.current.pause();

      setIsPlaying(false);

    } else {

      try {

        await audioRef.current.play();

        setIsPlaying(true);

      } catch (error) {

        console.log(error);
      }
    }
  };

  return (
    <>

      <audio
        ref={audioRef}
        loop
      >
        <source
          src="/music/ambient.m4a"
          type="audio/mp4"
        />
      </audio>

      <button
        onClick={toggleMusic}
        className="fixed bottom-6 right-6 z-50 px-5 py-2 rounded-full border border-white/10 bg-black/40 backdrop-blur-md text-sm text-zinc-300 hover:bg-white hover:text-black transition-all duration-500"
      >
        {isPlaying ? "sound off" : "sound on"}
      </button>

    </>
  );
}