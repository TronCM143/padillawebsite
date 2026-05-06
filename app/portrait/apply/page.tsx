"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp, doc, onSnapshot } from "firebase/firestore";

export default function PortraitApplyPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    zipcode: "",
    paperSize: "",
    deliveryDate: "",
    paymentMethod: "COD"
  });

  const [pricing, setPricing] = useState<any[]>([]);
  const [totalAmount, setTotalAmount] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    const unsubscribe = onSnapshot(doc(db, "site_content", "portrait"), (docSnap) => {
      if (docSnap.exists()) {
        const fetchedPricing = docSnap.data().pricing || [];
        setPricing(fetchedPricing);
        if (fetchedPricing.length > 0 && !formData.paperSize) {
          setFormData(prev => ({ ...prev, paperSize: fetchedPricing[0].id }));
          setTotalAmount(fetchedPricing[0].price);
        }
      }
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (formData.paperSize && pricing.length > 0) {
      const selectedTier = pricing.find(p => p.id === formData.paperSize);
      if (selectedTier) {
        setTotalAmount(selectedTier.price);
      }
    }
  }, [formData.paperSize, pricing]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const clientRef = await addDoc(collection(db, "clients"), {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        zipcode: formData.zipcode,
        createdAt: serverTimestamp()
      });

      const selectedTier = pricing.find(p => p.id === formData.paperSize);

      await addDoc(collection(db, "transactions"), {
        clientId: clientRef.id,
        email: formData.email,
        service: "Charcoal Portrait",
        details: {
          paperSize: selectedTier ? selectedTier.name : formData.paperSize,
          deliveryDate: formData.deliveryDate,
        },
        paymentMethod: formData.paymentMethod,
        totalAmount: totalAmount,
        status: "Pending",
        createdAt: serverTimestamp()
      });

      setIsSuccess(true);
    } catch (error) {
      console.error("Error submitting application:", error);
      alert("There was an error submitting your request. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <main className="min-h-screen bg-charcoal-950 flex items-center justify-center p-6 relative selection:bg-charcoal-700 selection:text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-charcoal-800/20 via-transparent to-transparent opacity-50 z-0"></div>
        <div className="bg-charcoal-900/80 backdrop-blur-md p-10 rounded-3xl shadow-2xl border border-charcoal-800 max-w-md w-full text-center relative z-10">
          <div className="w-24 h-24 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-green-500/20 shadow-[0_0_30px_rgba(34,197,94,0.2)]">
            <CheckCircle2 className="w-12 h-12 text-green-400" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">Request Submitted!</h2>
          <p className="text-charcoal-300 mb-8 leading-relaxed">
            Thank you for booking a portrait. We have received your request and will contact you shortly to confirm the details.
          </p>
          <Link href="/portrait" className="block w-full bg-white text-charcoal-950 py-4 rounded-xl font-bold text-lg hover:bg-charcoal-200 transition-colors shadow-lg hover:shadow-xl hover:shadow-white/10">
            Return to Gallery
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-charcoal-950 text-charcoal-50 py-12 px-6 selection:bg-charcoal-700 selection:text-white relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-charcoal-800/20 via-transparent to-transparent opacity-50 z-0 pointer-events-none"></div>
      <div className="max-w-3xl mx-auto relative z-10">
        <Link href="/portrait" className="inline-flex items-center gap-2 text-charcoal-400 hover:text-white font-medium mb-8 transition-colors">
          <ArrowLeft className="w-5 h-5" /> Back to Portraits
        </Link>
        
        <div className="bg-charcoal-900/80 backdrop-blur-md rounded-3xl shadow-2xl overflow-hidden border border-charcoal-800">
          <div className="bg-charcoal-950/50 p-8 md:p-12 border-b border-charcoal-800">
            <h1 className="text-3xl md:text-4xl font-bold mb-2 text-white">Book a Portrait</h1>
            <p className="text-charcoal-400">Fill out the details below to commission your artwork.</p>
          </div>

          <form onSubmit={handleSubmit} className="p-8 md:p-12 space-y-8">
            <section>
              <h3 className="text-xl font-semibold mb-6 border-b border-charcoal-800 pb-2 text-white">Personal Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-charcoal-300 mb-2">First Name</label>
                  <input required type="text" name="firstName" value={formData.firstName} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-charcoal-700 bg-charcoal-950/50 text-white focus:ring-2 focus:ring-white/20 focus:border-charcoal-500 outline-none transition-all placeholder:text-charcoal-600" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-charcoal-300 mb-2">Last Name</label>
                  <input required type="text" name="lastName" value={formData.lastName} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-charcoal-700 bg-charcoal-950/50 text-white focus:ring-2 focus:ring-white/20 focus:border-charcoal-500 outline-none transition-all placeholder:text-charcoal-600" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-charcoal-300 mb-2">Email Address</label>
                  <input required type="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-charcoal-700 bg-charcoal-950/50 text-white focus:ring-2 focus:ring-white/20 focus:border-charcoal-500 outline-none transition-all placeholder:text-charcoal-600" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-charcoal-300 mb-2">Phone Number</label>
                  <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-charcoal-700 bg-charcoal-950/50 text-white focus:ring-2 focus:ring-white/20 focus:border-charcoal-500 outline-none transition-all placeholder:text-charcoal-600" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-charcoal-300 mb-2">Full Address</label>
                  <textarea required name="address" rows={3} value={formData.address} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-charcoal-700 bg-charcoal-950/50 text-white focus:ring-2 focus:ring-white/20 focus:border-charcoal-500 outline-none transition-all placeholder:text-charcoal-600"></textarea>
                </div>
                <div>
                  <label className="block text-sm font-medium text-charcoal-300 mb-2">Zipcode</label>
                  <input required type="text" name="zipcode" value={formData.zipcode} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-charcoal-700 bg-charcoal-950/50 text-white focus:ring-2 focus:ring-white/20 focus:border-charcoal-500 outline-none transition-all placeholder:text-charcoal-600" />
                </div>
              </div>
            </section>

            <section>
              <h3 className="text-xl font-semibold mb-6 border-b border-charcoal-800 pb-2 text-white">Portrait Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-charcoal-300 mb-2">Paper Size</label>
                  <div className="relative">
                    <select required name="paperSize" value={formData.paperSize} onChange={handleChange} className="w-full appearance-none px-4 py-3 rounded-xl border border-charcoal-700 bg-charcoal-950/50 text-white focus:ring-2 focus:ring-white/20 focus:border-charcoal-500 outline-none">
                      {pricing.length === 0 && <option value="" disabled>Loading pricing...</option>}
                      {pricing.map((tier) => (
                        <option key={tier.id} value={tier.id}>{tier.name} (₱{tier.price.toLocaleString()})</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-charcoal-300 mb-2">Target Delivery Date</label>
                  <input required type="date" name="deliveryDate" value={formData.deliveryDate} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-charcoal-700 bg-charcoal-950/50 text-white focus:ring-2 focus:ring-white/20 focus:border-charcoal-500 outline-none transition-all" />
                </div>
              </div>
            </section>

            <section>
              <h3 className="text-xl font-semibold mb-6 border-b border-charcoal-800 pb-2 text-white">Payment Options</h3>
              <div className="space-y-4">
                {["GCash", "PayPal", "COD"].map((method) => (
                  <label key={method} className={`flex items-center p-4 border rounded-xl cursor-pointer transition-all ${formData.paymentMethod === method ? 'border-charcoal-500 bg-charcoal-800/50' : 'border-charcoal-800 hover:border-charcoal-600'}`}>
                    <input type="radio" name="paymentMethod" value={method} checked={formData.paymentMethod === method} onChange={handleChange} className="w-5 h-5 text-white focus:ring-white border-charcoal-700 bg-charcoal-950" />
                    <span className="ml-3 font-medium text-charcoal-200">{method === "COD" ? "Cash on Delivery (COD)" : method}</span>
                  </label>
                ))}
              </div>
            </section>

            <div className="bg-charcoal-950 p-6 rounded-2xl flex items-center justify-between mt-8 border border-charcoal-800 shadow-inner">
              <span className="text-lg font-semibold text-charcoal-400">Total Amount:</span>
              <span className="text-3xl font-extrabold text-white">₱{totalAmount.toLocaleString()}</span>
            </div>

            <button 
              type="submit" 
              disabled={isSubmitting || pricing.length === 0}
              className="w-full bg-white text-charcoal-950 py-5 rounded-xl font-bold text-lg hover:bg-charcoal-200 transition-colors shadow-lg hover:shadow-xl hover:shadow-white/10 disabled:opacity-70 flex items-center justify-center gap-3"
            >
              {isSubmitting ? "Processing..." : "Confirm Booking"}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
