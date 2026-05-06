"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, Star, ArrowRight, Paintbrush } from "lucide-react";
import { db } from "@/lib/firebase";
import { doc, onSnapshot } from "firebase/firestore";

const reviews = [
  { id: 1, name: "Maria Clara", rating: 5, comment: "Absolutely stunning work! The attention to detail is incredible." },
  { id: 2, name: "Jose Rizal", rating: 5, comment: "A perfect masterpiece. Captured the emotion perfectly." },
  { id: 3, name: "Juan Luna", rating: 4, comment: "Very satisfied with the portrait. Great communication throughout." },
];

export default function PortraitPage() {
  const [showPromo, setShowPromo] = useState(false);
  const [siteContent, setSiteContent] = useState<any>({
    promo: { isActive: false, title: "", description: "", discount: "" },
    gallery: []
  });

  useEffect(() => {
    const unsubscribe = onSnapshot(doc(db, "site_content", "portrait"), (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        setSiteContent({
          promo: data.promo || { isActive: false, title: "", description: "", discount: "" },
          gallery: data.gallery || []
        });
      }
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (siteContent.promo.isActive) {
      const timer = setTimeout(() => {
        setShowPromo(true);
      }, 2000);
      return () => clearTimeout(timer);
    } else {
      setShowPromo(false);
    }
  }, [siteContent.promo.isActive]);

  const displayGallery = siteContent.gallery.length > 0 ? siteContent.gallery : [
    "https://images.unsplash.com/photo-1578925518470-4def7aa560b4?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1594122230687-85b45c36209b?q=80&w=1000&auto=format&fit=crop"
  ];

  return (
    <main className="min-h-screen bg-charcoal-950 text-charcoal-50 relative pb-32 selection:bg-charcoal-700 selection:text-white">
      {/* Header */}
      <header className="fixed top-0 w-full z-40 bg-charcoal-950/80 backdrop-blur-md border-b border-charcoal-800">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold flex items-center gap-2 text-white">
            <Paintbrush className="w-6 h-6 text-charcoal-400" />
            Padilla Portraits
          </Link>
          <div className="hidden md:flex gap-6 text-sm font-medium text-charcoal-400">
            <a href="#gallery" className="hover:text-white transition-colors">Gallery</a>
            <a href="#reviews" className="hover:text-white transition-colors">Reviews</a>
            <Link href="/manager" className="hover:text-white transition-colors">Manager Login</Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-40 pb-24 px-6 max-w-7xl mx-auto text-center relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-charcoal-800/20 via-transparent to-transparent opacity-50 z-0"></div>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
          className="relative z-10 text-5xl md:text-7xl font-bold mb-6 tracking-tight text-white drop-shadow-lg"
        >
          Masterpiece in Charcoal
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
          className="relative z-10 text-xl text-charcoal-400 max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          We transform your most cherished memories into timeless, breathtaking charcoal sketches, handcrafted with passion and precision.
        </motion.p>
      </section>

      {/* Gallery Carousel */}
      <section id="gallery" className="py-24 bg-charcoal-900 border-y border-charcoal-800 overflow-hidden relative shadow-inner">
        <div className="max-w-7xl mx-auto px-6 mb-12 text-center md:text-left">
          <h2 className="text-4xl font-bold text-white mb-4">Our Gallery</h2>
          <p className="text-lg text-charcoal-400">A glimpse into our recent commissions.</p>
        </div>
        <div className="relative w-full flex overflow-hidden group">
          <div className="flex w-max animate-marquee gap-8 px-4">
            {[...displayGallery, ...displayGallery].map((src, i) => (
              <div key={i} className="relative w-72 h-[450px] md:w-96 md:h-[600px] rounded-2xl overflow-hidden shadow-[0_0_40px_rgba(0,0,0,0.5)] flex-shrink-0 group/img cursor-pointer">
                <img src={src} alt="Portrait sample" className="absolute inset-0 w-full h-full object-cover grayscale opacity-80 group-hover/img:opacity-100 group-hover/img:grayscale-0 transition-all duration-700 group-hover/img:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-transparent to-transparent opacity-60"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-32 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Client Love</h2>
          <p className="text-lg text-charcoal-400">Hear what our clients have to say about their portraits.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <motion.div 
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-charcoal-900/50 backdrop-blur-sm p-8 rounded-3xl shadow-xl border border-charcoal-800 hover:border-charcoal-600 hover:bg-charcoal-900 transition-all duration-300"
            >
              <div className="flex gap-1 mb-6 text-yellow-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-5 h-5 ${i < review.rating ? "fill-current" : "text-charcoal-700"}`} />
                ))}
              </div>
              <p className="text-charcoal-300 text-lg italic mb-6 leading-relaxed">"{review.comment}"</p>
              <p className="font-semibold text-white tracking-wide">{review.name}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Sticky Bottom Apply Button */}
      <div className="fixed bottom-0 left-0 w-full bg-charcoal-950/90 backdrop-blur-xl border-t border-charcoal-800 p-4 z-40 shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <p className="text-sm text-charcoal-400 font-medium uppercase tracking-wider mb-1">Ready for your masterpiece?</p>
            <p className="text-xl font-bold text-white">Commission a Portrait Today</p>
          </div>
          <Link 
            href="/portrait/apply"
            className="w-full md:w-auto bg-white text-charcoal-950 px-10 py-4 rounded-full font-bold flex items-center justify-center gap-3 hover:bg-charcoal-200 hover:scale-105 transition-all duration-300 shadow-lg shadow-white/10"
          >
            Apply for Portrait <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>

      {/* Promo Popup Dialog */}
      <AnimatePresence>
        {showPromo && siteContent.promo.isActive && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-charcoal-950/80 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-charcoal-900 rounded-3xl p-8 md:p-12 max-w-lg w-full relative shadow-2xl border border-charcoal-800"
            >
              <button 
                onClick={() => setShowPromo(false)}
                className="absolute top-6 right-6 p-2 rounded-full hover:bg-charcoal-800 transition-colors text-charcoal-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
              {siteContent.promo.discount && (
                <div className="inline-block px-4 py-1.5 rounded-full bg-red-500/10 text-red-400 font-bold text-sm tracking-wider uppercase mb-6 border border-red-500/20">
                  {siteContent.promo.discount}
                </div>
              )}
              <h3 className="text-4xl font-extrabold text-white mb-4">
                {siteContent.promo.title || "Special Offer"}
              </h3>
              <p className="text-charcoal-300 text-lg mb-8 leading-relaxed">
                {siteContent.promo.description || "Book a charcoal portrait today and enjoy an exclusive discount."}
              </p>
              <Link 
                href="/portrait/apply"
                className="block w-full text-center bg-white text-charcoal-950 px-8 py-4 rounded-xl font-bold text-lg hover:bg-charcoal-200 transition-colors shadow-lg shadow-white/10"
                onClick={() => setShowPromo(false)}
              >
                Claim Offer Now
              </Link>
              <button 
                onClick={() => setShowPromo(false)}
                className="w-full mt-6 text-center text-charcoal-500 font-medium hover:text-white transition-colors"
              >
                Maybe Later
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
