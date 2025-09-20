"use client";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-100 text-gray-800 font-sans">
      <h1 className="text-4xl font-bold mb-4">Welcome to My Website</h1>
      <p className="text-lg text-gray-600 mb-8">
        This is a simple homepage built with Next.js and Tailwind CSS.
      </p>

      {/* Image Option */}
      <img
        src="/simple-home.jpg"
        alt="Simple Home"
        className="w-[300px] rounded-lg shadow-md"
      />
    </main>
  );
}
