import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-slate-900 to-black text-white flex items-center justify-center px-6">

      <div className="text-center max-w-2xl">

        <p className="text-sm tracking-[0.3em] text-slate-400 mb-6 uppercase">
          noy letters
        </p>

        <h1 className="text-5xl md:text-7xl font-semibold leading-tight mb-6">
          there are things <br />
          people never say directly.
        </h1>

        <p className="text-slate-400 text-lg leading-relaxed mb-10">
          so i made a place for them.
        </p>

        <Link
          href="/login"
          className="px-8 py-3 border border-slate-500 rounded-full hover:bg-white hover:text-black transition duration-300"
        >
          start
        </Link>

      </div>

    </main>
  );
}