"use client";

import {
  useEffect,
  useState,
} from "react";

import { motion } from "framer-motion";


export default function StarsBackground() {

  const [stars, setStars] =
    useState([]);


  const symbols = [
    "✦",
    "✧",
  ];


  useEffect(() => {

    const generatedStars =
      Array.from(
        { length: 40 },
        (_, index) => ({

          id: index,

          top:
            Math.random() * 100,

          left:
            Math.random() * 100,

          duration:
            Math.random() * 4 + 4,

          delay:
            Math.random() * 5,

          size:
            Math.random() * 6 + 6,

          symbol:
            symbols[
              Math.floor(
                Math.random() *
                symbols.length
              )
            ],

        })
      );


    setStars(generatedStars);

  }, []);


  return (

    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">


      {/* MOON */}

      <motion.div

        initial={{

          opacity: 0.7,

          y: -10,

        }}

        animate={{

          opacity: [
            0.7,
            1,
            0.7,
          ],

          y: [
            0,
            -6,
            0,
          ],

        }}

        transition={{

          duration: 6,

          repeat: Infinity,

          ease: "easeInOut",

        }}

        className="absolute top-16 left-20 text-white/80 text-3xl"

        style={{

          filter:
            "blur(0.3px)",

        }}

      >

        ☾

      </motion.div>


      {/* STARS */}

      {stars.map((star) => (

        <motion.div

          key={star.id}

          initial={{

            opacity: 0.2,

            scale: 0.8,

          }}

          animate={{

            opacity: [

              0.2,

              0.8,

              0.2,

            ],

            scale: [

              0.8,

              1.1,

              0.8,

            ],

            y: [

              0,

              -6,

              0,

            ],

          }}

          transition={{

            duration:
              star.duration,

            repeat: Infinity,

            delay:
              star.delay,

            ease:
              "easeInOut",

          }}

          className="absolute text-white/70"

          style={{

            top:
              `${star.top}%`,

            left:
              `${star.left}%`,

            fontSize:
              `${star.size}px`,

            filter:
              "blur(0.2px)",

          }}

        >

          {star.symbol}

        </motion.div>

      ))}


    </div>

  );

}