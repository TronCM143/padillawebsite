"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, Star, ArrowRight, Ruler } from "lucide-react";
import { db } from "@/lib/firebase";
import { doc, onSnapshot } from "firebase/firestore";

const reviews = [
  { id: 1, name: "Antonio Luna", rating: 5, comment: "Exceptional drafting. The precision and layout were exactly what we needed." },
  { id: 2, name: "Emilio Aguinaldo", rating: 5, comment: "Professional and timely delivery of architectural plans." },
  { id: 3, name: "Andres Bonifacio", rating: 4, comment: "Solid structural understanding. Highly recommend for blueprints." },
];

export default function BlueprintPage() {
  const [showPromo, setShowPromo] = useState(false);
  const [siteContent, setSiteContent] = useState<any>({
    promo: { isActive: false, title: "", description: "", discount: "" },
    gallery: []
  });

  useEffect(() => {
    const unsubscribe = onSnapshot(doc(db, "site_content", "blueprint"), (docSnap) => {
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
    "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=1000&auto=format&fit=crop"
  ];

  return (
    <main className="min-h-screen bg-blueprint-950 text-blueprint-50 relative pb-32 selection:bg-blueprint-700 selection:text-white">
      {/* Header */}
      <header className="fixed top-0 w-full z-40 bg-blueprint-950/80 backdrop-blur-md border-b border-blueprint-800">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold flex items-center gap-2 text-white">
            <Ruler className="w-6 h-6 text-blueprint-400" />
            Padilla Blueprints
          </Link>
          <div className="hidden md:flex gap-6 text-sm font-medium text-blueprint-400">
            <a href="#plans" className="hover:text-white transition-colors">Past Projects</a>
            <a href="#reviews" className="hover:text-white transition-colors">Testimonials</a>
            <Link href="/manager" className="hover:text-white transition-colors">Manager Login</Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-40 pb-24 px-6 max-w-7xl mx-auto text-center relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blueprint-800/20 via-transparent to-transparent opacity-50 z-0 pointer-events-none"></div>
        <div className="absolute inset-0 z-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(0, 112, 209, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 112, 209, 0.5) 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
          className="relative z-10 text-5xl md:text-7xl font-bold mb-6 tracking-tight text-white drop-shadow-lg"
        >
          Precision & Vision
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
          className="relative z-10 text-xl text-blueprint-400 max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          Expert architectural drafting and blueprinting services to lay the perfect foundation for your next grand design.
        </motion.p>
      </section>

      {/* Gallery Carousel */}
      <section id="plans" className="py-24 bg-blueprint-900 border-y border-blueprint-800 overflow-hidden relative shadow-inner">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.2) 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        
        <div className="max-w-7xl mx-auto px-6 mb-12 text-center md:text-left relative z-10">
          <h2 className="text-4xl font-bold text-white mb-4">Project Portfolio</h2>
          <p className="text-lg text-blueprint-400">Exploring our detailed architectural drafting.</p>
        </div>
        <div className="relative w-full flex overflow-hidden group z-10">
          <div className="flex w-max animate-marquee gap-8 px-4" style={{ animationDuration: '25s' }}>
            {[...displayGallery, ...displayGallery].map((src, i) => (
              <div key={i} className="relative w-[300px] h-[250px] md:w-[500px] md:h-[350px] rounded-2xl overflow-hidden shadow-[0_0_40px_rgba(0,0,0,0.5)] flex-shrink-0 group/img cursor-pointer border border-blueprint-700/50">
                <img src={src} alt="Blueprint sample" className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover/img:opacity-100 transition-all duration-700 group-hover/img:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-blueprint-950 via-blueprint-950/20 to-transparent opacity-60 pointer-events-none"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-32 max-w-7xl mx-auto px-6 relative">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Client Feedback</h2>
          <p className="text-lg text-blueprint-400">Testimonials from our satisfied partners and clients.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <motion.div 
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-blueprint-900/50 backdrop-blur-sm p-8 rounded-3xl shadow-xl border border-blueprint-800 hover:border-blueprint-600 hover:bg-blueprint-900 transition-all duration-300"
            >
              <div className="flex gap-1 mb-6 text-blueprint-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-5 h-5 ${i < review.rating ? "fill-current" : "text-blueprint-800"}`} />
                ))}
              </div>
              <p className="text-blueprint-300 text-lg italic mb-6 leading-relaxed">"{review.comment}"</p>
              <p className="font-semibold text-white tracking-wide">{review.name}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Sticky Bottom Apply Button */}
      <div className="fixed bottom-0 left-0 w-full bg-blueprint-950/90 backdrop-blur-xl border-t border-blueprint-800 p-4 z-40 shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <p className="text-sm text-blueprint-400 font-medium uppercase tracking-wider mb-1">Ready to start planning?</p>
            <p className="text-xl font-bold text-white">Request a Blueprint Consultation</p>
          </div>
          <Link 
            href="/blueprint/apply"
            className="w-full md:w-auto bg-white text-blueprint-950 px-10 py-4 rounded-full font-bold flex items-center justify-center gap-3 hover:bg-blueprint-200 hover:scale-105 transition-all duration-300 shadow-lg shadow-white/10"
          >
            Apply for Blueprint <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>

      {/* Promo Popup Dialog */}
      <AnimatePresence>
        {showPromo && siteContent.promo.isActive && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-blueprint-950/80 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-blueprint-900 rounded-3xl p-8 md:p-12 max-w-lg w-full relative shadow-2xl border border-blueprint-800"
            >
              <button 
                onClick={() => setShowPromo(false)}
                className="absolute top-6 right-6 p-2 rounded-full hover:bg-blueprint-800 transition-colors text-blueprint-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
              {siteContent.promo.discount && (
                <div className="inline-block px-4 py-1.5 rounded-full bg-blue-500/10 text-blue-400 font-bold text-sm tracking-wider uppercase mb-6 border border-blue-500/20">
                  {siteContent.promo.discount}
                </div>
              )}
              <h3 className="text-4xl font-extrabold text-white mb-4">
                {siteContent.promo.title || "Consultation Offer"}
              </h3>
              <p className="text-blueprint-300 text-lg mb-8 leading-relaxed">
                {siteContent.promo.description || "Book a consultation today and receive a complimentary concept sketch alongside your detailed blueprint order."}
              </p>
              <Link 
                href="/blueprint/apply"
                className="block w-full text-center bg-white text-blueprint-950 px-8 py-4 rounded-xl font-bold text-lg hover:bg-blueprint-200 transition-colors shadow-lg shadow-white/10"
                onClick={() => setShowPromo(false)}
              >
                Claim Offer Now
              </Link>
              <button 
                onClick={() => setShowPromo(false)}
                className="w-full mt-6 text-center text-blueprint-500 font-medium hover:text-white transition-colors"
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
