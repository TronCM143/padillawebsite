"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Ruler } from "lucide-react";
import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp, doc, onSnapshot } from "firebase/firestore";

export default function BlueprintApplyPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    zipcode: "",
    propertyType: "",
    lotArea: "",
    deliveryDate: "",
    paymentMethod: "COD"
  });

  const [pricing, setPricing] = useState<any[]>([]);
  const [totalAmount, setTotalAmount] = useState<string | number>("Consultation Phase");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    const unsubscribe = onSnapshot(doc(db, "site_content", "blueprint"), (docSnap) => {
      if (docSnap.exists()) {
        const fetchedPricing = docSnap.data().pricing || [];
        setPricing(fetchedPricing);
        if (fetchedPricing.length > 0 && !formData.propertyType) {
          setFormData(prev => ({ ...prev, propertyType: fetchedPricing[0].id }));
          setTotalAmount(fetchedPricing[0].price);
        } else if (fetchedPricing.length === 0 && !formData.propertyType) {
          setFormData(prev => ({ ...prev, propertyType: "Residential" }));
          setTotalAmount("To be discussed during consultation");
        }
      }
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (formData.propertyType && pricing.length > 0) {
      const selectedTier = pricing.find(p => p.id === formData.propertyType);
      if (selectedTier) {
        setTotalAmount(selectedTier.price);
      }
    }
  }, [formData.propertyType, pricing]);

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

      const selectedTier = pricing.find(p => p.id === formData.propertyType);

      await addDoc(collection(db, "transactions"), {
        clientId: clientRef.id,
        email: formData.email,
        service: "Architect Blueprint",
        details: {
          propertyType: selectedTier ? selectedTier.name : formData.propertyType,
          lotArea: formData.lotArea,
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
      <main className="min-h-screen bg-blueprint-950 flex items-center justify-center p-6 relative selection:bg-blueprint-700 selection:text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blueprint-800/20 via-transparent to-transparent opacity-50 z-0"></div>
        <div className="bg-blueprint-900/80 backdrop-blur-md p-10 rounded-3xl shadow-2xl border border-blueprint-800 max-w-md w-full text-center relative z-10">
          <div className="w-24 h-24 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-blue-500/20 shadow-[0_0_30px_rgba(59,130,246,0.2)]">
            <CheckCircle2 className="w-12 h-12 text-blue-400" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">Request Received!</h2>
          <p className="text-blueprint-300 mb-8 leading-relaxed">
            Thank you for requesting a blueprint consultation. Our architects will contact you shortly to discuss your project in detail.
          </p>
          <Link href="/blueprint" className="block w-full bg-white text-blueprint-950 py-4 rounded-xl font-bold text-lg hover:bg-blueprint-200 transition-colors shadow-lg hover:shadow-xl hover:shadow-white/10">
            Return to Portfolio
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-blueprint-950 text-blueprint-50 py-12 px-6 selection:bg-blueprint-700 selection:text-white relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blueprint-800/20 via-transparent to-transparent opacity-50 z-0 pointer-events-none"></div>
      <div className="absolute inset-0 z-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(0, 112, 209, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 112, 209, 0.5) 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      <div className="max-w-3xl mx-auto relative z-10">
        <Link href="/blueprint" className="inline-flex items-center gap-2 text-blueprint-400 hover:text-white font-medium mb-8 transition-colors">
          <ArrowLeft className="w-5 h-5" /> Back to Blueprints
        </Link>
        
        <div className="bg-blueprint-900/80 backdrop-blur-md rounded-3xl shadow-2xl overflow-hidden border border-blueprint-800">
          <div className="bg-blueprint-950/50 text-white p-8 md:p-12 border-b border-blueprint-800 relative overflow-hidden">
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.5) 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-2">
                <Ruler className="w-8 h-8 text-blueprint-400" />
                <h1 className="text-3xl md:text-4xl font-bold">Blueprint Consultation</h1>
              </div>
              <p className="text-blueprint-400 mt-2">Provide your project details to begin the drafting process.</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-8 md:p-12 space-y-8">
            <section>
              <h3 className="text-xl font-semibold mb-6 border-b border-blueprint-800 pb-2 text-white">Client Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-blueprint-300 mb-2">First Name</label>
                  <input required type="text" name="firstName" value={formData.firstName} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-blueprint-700 bg-blueprint-950/50 text-white focus:ring-2 focus:ring-white/20 focus:border-blueprint-500 outline-none transition-all placeholder:text-blueprint-600" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-blueprint-300 mb-2">Last Name</label>
                  <input required type="text" name="lastName" value={formData.lastName} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-blueprint-700 bg-blueprint-950/50 text-white focus:ring-2 focus:ring-white/20 focus:border-blueprint-500 outline-none transition-all placeholder:text-blueprint-600" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-blueprint-300 mb-2">Email Address</label>
                  <input required type="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-blueprint-700 bg-blueprint-950/50 text-white focus:ring-2 focus:ring-white/20 focus:border-blueprint-500 outline-none transition-all placeholder:text-blueprint-600" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-blueprint-300 mb-2">Phone Number</label>
                  <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-blueprint-700 bg-blueprint-950/50 text-white focus:ring-2 focus:ring-white/20 focus:border-blueprint-500 outline-none transition-all placeholder:text-blueprint-600" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-blueprint-300 mb-2">Full Address</label>
                  <textarea required name="address" rows={3} value={formData.address} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-blueprint-700 bg-blueprint-950/50 text-white focus:ring-2 focus:ring-white/20 focus:border-blueprint-500 outline-none transition-all placeholder:text-blueprint-600"></textarea>
                </div>
                <div>
                  <label className="block text-sm font-medium text-blueprint-300 mb-2">Zipcode</label>
                  <input required type="text" name="zipcode" value={formData.zipcode} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-blueprint-700 bg-blueprint-950/50 text-white focus:ring-2 focus:ring-white/20 focus:border-blueprint-500 outline-none transition-all placeholder:text-blueprint-600" />
                </div>
              </div>
            </section>

            <section>
              <h3 className="text-xl font-semibold mb-6 border-b border-blueprint-800 pb-2 text-white">Project Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-blueprint-300 mb-2">Property Type</label>
                  <div className="relative">
                    <select name="propertyType" value={formData.propertyType} onChange={handleChange} className="w-full appearance-none px-4 py-3 rounded-xl border border-blueprint-700 bg-blueprint-950/50 text-white focus:ring-2 focus:ring-white/20 focus:border-blueprint-500 outline-none">
                      {pricing.length === 0 ? (
                        <>
                          <option value="Residential">Residential</option>
                          <option value="Commercial">Commercial</option>
                          <option value="Renovation">Renovation</option>
                          <option value="Landscape">Landscape / Exterior</option>
                        </>
                      ) : (
                        pricing.map((tier) => (
                          <option key={tier.id} value={tier.id}>{tier.name}</option>
                        ))
                      )}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-blueprint-300 mb-2">Estimated Lot Area (sqm)</label>
                  <input type="text" placeholder="e.g. 150" name="lotArea" value={formData.lotArea} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-blueprint-700 bg-blueprint-950/50 text-white focus:ring-2 focus:ring-white/20 focus:border-blueprint-500 outline-none transition-all placeholder:text-blueprint-600/50" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-blueprint-300 mb-2">Target Consultation Date</label>
                  <input required type="date" name="deliveryDate" value={formData.deliveryDate} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-blueprint-700 bg-blueprint-950/50 text-white focus:ring-2 focus:ring-white/20 focus:border-blueprint-500 outline-none transition-all" />
                </div>
              </div>
            </section>

            <section>
              <h3 className="text-xl font-semibold mb-6 border-b border-blueprint-800 pb-2 text-white">Consultation Fee Payment</h3>
              <div className="space-y-4">
                {["GCash", "PayPal", "COD"].map((method) => (
                  <label key={method} className={`flex items-center p-4 border rounded-xl cursor-pointer transition-all ${formData.paymentMethod === method ? 'border-blueprint-500 bg-blueprint-800/50' : 'border-blueprint-800 hover:border-blueprint-600'}`}>
                    <input type="radio" name="paymentMethod" value={method} checked={formData.paymentMethod === method} onChange={handleChange} className="w-5 h-5 text-white focus:ring-white border-blueprint-700 bg-blueprint-950" />
                    <span className="ml-3 font-medium text-blueprint-200">{method === "COD" ? "Cash on Meeting" : method}</span>
                  </label>
                ))}
              </div>
            </section>

            <div className="bg-blueprint-950 p-6 rounded-2xl flex flex-col md:flex-row md:items-center justify-between mt-8 border border-blueprint-800 shadow-inner gap-4">
              <div>
                <span className="text-sm font-medium text-blueprint-500 uppercase tracking-wide block mb-1">Pricing Model</span>
                <span className="text-xl font-extrabold text-white">
                  {typeof totalAmount === 'number' ? `₱${totalAmount.toLocaleString()}` : totalAmount}
                </span>
              </div>
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full md:w-auto bg-white text-blueprint-950 px-10 py-4 rounded-xl font-bold text-lg hover:bg-blueprint-200 transition-colors shadow-lg hover:shadow-xl hover:shadow-white/10 hover:-translate-y-1 disabled:opacity-70 disabled:hover:translate-y-0 flex items-center justify-center gap-3"
              >
                {isSubmitting ? "Sending Request..." : "Schedule Consultation"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
