"use client";

import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-linear-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Navbar */}
      <nav className="w-full px-8 py-4 flex justify-between items-center bg-black/30 backdrop-blur-md">
        <h1 className="text-2xl font-bold tracking-wide">Alishba Fatima</h1>
        <ul className="flex gap-6 text-sm font-medium">
          <li><a href="#home" className="hover:text-pink-400">Home</a></li>
          <li><a href="#about" className="hover:text-pink-400">About</a></li>
          <li><a href="#projects" className="hover:text-pink-400">Projects</a></li>
          <li><a href="#contact" className="hover:text-pink-400">Contact</a></li>
        </ul>
      </nav>

      {/* Home Section */}
      <section id="home" className="flex flex-col md:flex-row items-center justify-center gap-10 px-10 py-24">
        <div className="space-y-6 max-w-xl">
          <h2 className="text-4xl md:text-5xl font-extrabold">Hi, I’m <span className="text-pink-400">Alishba</span></h2>
          <p className="text-gray-300 leading-relaxed">
            I am a passionate Frontend Developer working with Next.js, TypeScript and Tailwind CSS.
            I love building clean and modern web experiences.
          </p>
        </div>
        <Image
          src="/alishba.jpg"
          alt="Profile"
          width={260}
          height={260}
          className="rounded-2xl shadow-2xl"
        />
      </section>

      {/* About Section */}
      <section id="about" className="px-10 py-20 bg-black/20">
        <h2 className="text-3xl font-bold mb-6">About Me</h2>
        <p className="text-gray-300 max-w-3xl leading-relaxed">
          I specialize in creating responsive and visually appealing websites.
          My tech stack includes Next.js (App Router), TypeScript and Tailwind CSS.
          I enjoy learning new technologies and improving my skills every day.
        </p>
      </section>

      {/* Projects Section */}
      <section id="projects" className="px-10 py-20">
        <h2 className="text-3xl font-bold mb-10">Projects</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="p-6 rounded-2xl bg-white/10 backdrop-blur-md hover:scale-105 transition"
            >
              <h3 className="text-xl font-semibold mb-3">Project {item}</h3>
              <p className="text-gray-300 text-sm">
                A modern web project built using Next.js and Tailwind CSS.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="px-10 py-20 bg-black/20">
        <h2 className="text-3xl font-bold mb-6">Contact</h2>
        <form className="max-w-xl space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 rounded-lg bg-white/10 outline-none"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 rounded-lg bg-white/10 outline-none"
          />
          <textarea
            placeholder="Your Message"
            rows={4}
            className="w-full p-3 rounded-lg bg-white/10 outline-none"
          />
          <button
            type="submit"
            className="px-6 py-3 rounded-lg bg-pink-500 hover:bg-pink-600 transition"
          >
            Send Message
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="mt-auto text-center py-6 text-sm text-gray-400 bg-black/30">
        © 2026 Alishba Fatima. All rights reserved.
      </footer>
    </main>
  );
}
