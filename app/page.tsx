"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Paintbrush, Ruler } from "lucide-react";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col md:flex-row overflow-hidden bg-black text-white">
      {/* Charcoal Portrait Panel */}
      <Link href="/portrait" className="group relative flex-1 flex flex-col justify-center items-center overflow-hidden cursor-pointer panel-transition md:hover:flex-[1.5] h-[50vh] md:h-screen">
        <div className="absolute inset-0 z-0 bg-charcoal-900 transition-transform duration-700 group-hover:scale-105">
          {/* Abstract Charcoal Background Placeholder */}
          <div className="absolute inset-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1579546929518-9e396f3cc809?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center grayscale mix-blend-overlay"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-900/60 to-transparent"></div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative z-10 flex flex-col items-center text-center p-8 max-w-lg"
        >
          <div className="p-4 rounded-full bg-charcoal-800/50 backdrop-blur-md mb-6 border border-charcoal-600/30 group-hover:bg-charcoal-700/80 transition-colors duration-300">
            <Paintbrush className="w-10 h-10 text-charcoal-200" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight">Charcoal<br/>Portraits</h1>
          <p className="text-charcoal-300 text-lg md:text-xl font-light opacity-80 group-hover:opacity-100 transition-opacity duration-300">
            Timeless artistry capturing the essence of your cherished moments.
          </p>
          <div className="mt-8 px-8 py-3 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm group-hover:bg-white/10 group-hover:border-white/40 transition-all duration-300">
            Explore Gallery & Book
          </div>
        </motion.div>
      </Link>

      {/* Architect Blueprint Panel */}
      <Link href="/blueprint" className="group relative flex-1 flex flex-col justify-center items-center overflow-hidden cursor-pointer panel-transition md:hover:flex-[1.5] h-[50vh] md:h-screen border-t md:border-t-0 md:border-l border-white/10">
        <div className="absolute inset-0 z-0 bg-blueprint-900 transition-transform duration-700 group-hover:scale-105">
          {/* Abstract Blueprint Background Placeholder */}
          <div className="absolute inset-0 opacity-30 bg-[url('https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2071&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay" style={{ filter: 'hue-rotate(200deg)' }}></div>
          <div className="absolute inset-0 bg-gradient-to-t from-blueprint-950 via-blueprint-900/60 to-transparent"></div>
          {/* Grid overlay for blueprint effect */}
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.2) 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative z-10 flex flex-col items-center text-center p-8 max-w-lg"
        >
          <div className="p-4 rounded-full bg-blueprint-800/50 backdrop-blur-md mb-6 border border-blueprint-600/30 group-hover:bg-blueprint-700/80 transition-colors duration-300">
            <Ruler className="w-10 h-10 text-blueprint-200" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight">Architect<br/>Blueprints</h1>
          <p className="text-blueprint-200 text-lg md:text-xl font-light opacity-80 group-hover:opacity-100 transition-opacity duration-300">
            Precision planning and visionary designs for your next big project.
          </p>
          <div className="mt-8 px-8 py-3 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm group-hover:bg-white/10 group-hover:border-white/40 transition-all duration-300">
            View Plans & Consult
          </div>
        </motion.div>
      </Link>
    </main>
  );
}
