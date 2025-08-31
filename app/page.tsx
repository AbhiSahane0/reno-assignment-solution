// app/page.tsx
"use client";

import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <main className="relative flex min-h-screen items-center justify-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white">
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <section className="relative z-10 text-center px-4">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 drop-shadow-lg">
          Welcome to <span className="text-yellow-300">School App</span>
        </h1>
        <p className="text-lg md:text-xl mb-10 max-w-2xl mx-auto opacity-90">
          A simple way to manage and explore schools. Add new schools or browse
          the existing ones effortlessly.
        </p>

        {/* Buttons */}
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <button
            onClick={() => router.push("/addSchool")}
            className="px-6 py-3 rounded-xl bg-yellow-400 text-black font-semibold shadow-lg hover:bg-yellow-300 transition cursor-pointer"
          >
            ➕ Add School
          </button>

          <button
            onClick={() => router.push("/showSchools")}
            className="px-6 py-3 rounded-xl bg-white text-indigo-600 font-semibold shadow-lg hover:bg-gray-200 transition cursor-pointer"
          >
            📘 Show Schools
          </button>
        </div>
      </section>
    </main>
  );
}
