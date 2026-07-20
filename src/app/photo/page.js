"use client";

import { useState } from "react";

import { useRouter } from "next/navigation";

import useUserStore from "@/store/userStore";

export default function PhotoPage() {

  const router = useRouter();

  const updateImage = useUserStore(
    (state) => state.updateImage
  );

  const [image, setImage] = useState(null);

  const handleNext = () => {

    updateImage(image);

    router.push("/done");
  };

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-6">

      <div className="max-w-xl w-full">

        <p className="uppercase tracking-[0.3em] text-slate-500 text-sm mb-6">
          noy letters
        </p>

        <h1 className="text-4xl font-semibold mb-4">
          leave memories here too.
        </h1>

        <p className="text-slate-400 text-lg mb-10 leading-relaxed">
          photos, handwritten notes,
          screenshots, or anything
          you want me to keep.
        </p>

        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
          className="block w-full text-slate-400 mb-8"
        />

        <button
          onClick={handleNext}
          className="px-8 py-3 border border-slate-500 rounded-full hover:bg-white hover:text-black transition duration-300"
        >
          next
        </button>

      </div>

    </main>
  );
}