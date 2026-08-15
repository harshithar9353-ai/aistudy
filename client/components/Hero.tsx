"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 bg-background text-foreground">
      {/* Background glow */}
      <div className="absolute w-72 h-72 bg-purple-500/20 blur-3xl rounded-full -top-10 left-10" />
      <div className="absolute w-72 h-72 bg-cyan-500/20 blur-3xl rounded-full bottom-10 right-10" />

      <div className="max-w-7xl w-full grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm mb-6 mt-16 border border-border bg-card">
            <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
            AI-Powered Learning, Reimagined
          </div>

          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Study Smarter with
            <br />
            <span className="bg-gradient-to-r from-purple-500 to-cyan-500 bg-clip-text text-transparent">
              AI That Understands
            </span>
            <br />
            Your Notes
          </h1>

          <p className="text-muted-foreground text-lg mt-6 max-w-xl leading-relaxed">
            Upload your study materials and let AI summarize, quiz you, create
            flashcards, and explain concepts — all in one beautiful platform
            built for students.
          </p>

          <div className="flex flex-wrap gap-4 mt-8">
            <a
  href="/features"
  className="px-6 py-3 rounded-2xl border border-border bg-card hover:bg-accent transition-all font-semibold inline-flex items-center justify-center"
>
  Explore Features
</a>
          </div>
        </motion.div>

        {/* Right Image Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="rounded-3xl p-4 border border-border bg-card shadow-2xl"
        >
          <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-muted flex items-center justify-center">
            {/* Replace this image later with your own */}
           <img
  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop"
  alt="StudySync AI"
  className="w-full h-full object-cover"
/>
          </div>
        </motion.div>
      </div>
    </section>
  );
}