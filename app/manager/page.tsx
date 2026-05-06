"use client";

import { useState, useEffect } from "react";
import { db } from "@/lib/firebase";
import { collection, query, orderBy, onSnapshot, doc, setDoc } from "firebase/firestore";
import { LayoutDashboard, FileText, Settings, LogOut, Upload, Image as ImageIcon, Tag, DollarSign, Plus, Trash2 } from "lucide-react";

export default function ManagerDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  
  const [transactions, setTransactions] = useState<any[]>([]);
  
  const [activeTab, setActiveTab] = useState("transactions");
  const [activeService, setActiveService] = useState<"portrait" | "blueprint">("portrait");
  
  const [siteContent, setSiteContent] = useState<any>({
    promo: { isActive: false, title: "", description: "", discount: "" },
    pricing: [],
    gallery: []
  });
  const [isSaving, setIsSaving] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === "paulpadilla" && password === "12345") {
      setIsAuthenticated(true);
      setError("");
    } else {
      setError("Invalid credentials");
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      const q = query(collection(db, "transactions"), orderBy("createdAt", "desc"));
      const unsubscribe = onSnapshot(q, (snapshot) => {
        const transData = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setTransactions(transData);
      });
      return () => unsubscribe();
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (isAuthenticated) {
      const unsubscribe = onSnapshot(doc(db, "site_content", activeService), (docSnap) => {
        if (docSnap.exists()) {
          const data = docSnap.data();
          setSiteContent({
            promo: { isActive: false, title: "", description: "", discount: "", ...(data.promo || {}) },
            pricing: data.pricing || [],
            gallery: data.gallery || []
          });
        } else {
          setSiteContent({
            promo: { isActive: false, title: "", description: "", discount: "" },
            pricing: [],
            gallery: []
          });
        }
      });
      return () => unsubscribe();
    }
  }, [isAuthenticated, activeService]);

  const handleSaveContent = async () => {
    setIsSaving(true);
    try {
      await setDoc(doc(db, "site_content", activeService), siteContent);
      alert("Changes saved successfully!");
    } catch (err) {
      console.error(err);
      alert("Error saving changes.");
    } finally {
      setIsSaving(false);
    }
  };

  const addPricingTier = () => {
    setSiteContent((prev: any) => ({
      ...prev,
      pricing: [...prev.pricing, { id: Date.now().toString(), name: "", price: 0 }]
    }));
  };
  
  const updatePricingTier = (id: string, field: string, value: any) => {
    setSiteContent((prev: any) => ({
      ...prev,
      pricing: prev.pricing.map((p: any) => p.id === id ? { ...p, [field]: value } : p)
    }));
  };
  
  const removePricingTier = (id: string) => {
    setSiteContent((prev: any) => ({
      ...prev,
      pricing: prev.pricing.filter((p: any) => p.id !== id)
    }));
  };

  const addGalleryImage = () => {
    setSiteContent((prev: any) => ({
      ...prev,
      gallery: [...prev.gallery, ""]
    }));
  };

  const updateGalleryImage = (index: number, value: string) => {
    const newGallery = [...siteContent.gallery];
    newGallery[index] = value;
    setSiteContent((prev: any) => ({ ...prev, gallery: newGallery }));
  };

  const removeGalleryImage = (index: number) => {
    const newGallery = siteContent.gallery.filter((_: any, i: number) => i !== index);
    setSiteContent((prev: any) => ({ ...prev, gallery: newGallery }));
  };

  if (!isAuthenticated) {
    return (
      <main className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
        <div className="bg-white p-10 rounded-2xl shadow-xl max-w-md w-full border border-gray-200">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-gray-900">Manager Access</h1>
            <p className="text-gray-500">Sign in to manage Padilla Website</p>
          </div>
          {error && <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-lg text-sm text-center">{error}</div>}
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
              <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-gray-900 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-gray-900 outline-none" />
            </div>
            <button type="submit" className="w-full bg-gray-900 text-white py-3 rounded-xl font-bold hover:bg-gray-800 transition-colors mt-6">
              Login
            </button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-gray-900 text-white flex flex-col">
        <div className="p-6">
          <h2 className="text-xl font-bold flex items-center gap-2 mb-8">
            <LayoutDashboard className="w-6 h-6" /> Manager Panel
          </h2>
          <nav className="space-y-2">
            <button onClick={() => setActiveTab('transactions')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${activeTab === 'transactions' ? 'bg-white/20 text-white' : 'text-gray-400 hover:bg-white/10 hover:text-white'}`}>
              <FileText className="w-5 h-5" /> Transactions
            </button>
            <button onClick={() => setActiveTab('promotions')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${activeTab === 'promotions' ? 'bg-white/20 text-white' : 'text-gray-400 hover:bg-white/10 hover:text-white'}`}>
              <Tag className="w-5 h-5" /> Promotions
            </button>
            <button onClick={() => setActiveTab('pricing')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${activeTab === 'pricing' ? 'bg-white/20 text-white' : 'text-gray-400 hover:bg-white/10 hover:text-white'}`}>
              <DollarSign className="w-5 h-5" /> Services & Pricing
            </button>
            <button onClick={() => setActiveTab('gallery')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${activeTab === 'gallery' ? 'bg-white/20 text-white' : 'text-gray-400 hover:bg-white/10 hover:text-white'}`}>
              <ImageIcon className="w-5 h-5" /> Gallery
            </button>
          </nav>
        </div>
        <button onClick={() => setIsAuthenticated(false)} className="flex items-center justify-center gap-3 p-4 text-red-400 hover:bg-white/5 transition-colors mt-auto border-t border-white/10">
          <LogOut className="w-5 h-5" /> Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="p-8 max-w-6xl mx-auto">
          {activeTab !== 'transactions' && (
            <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-2xl shadow-sm border border-gray-200">
              <div className="flex items-center gap-4">
                <span className="font-semibold text-gray-700">Managing Service:</span>
                <select 
                  value={activeService} 
                  onChange={(e) => setActiveService(e.target.value as "portrait" | "blueprint")}
                  className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 font-medium"
                >
                  <option value="portrait">Sketch Portrait</option>
                  <option value="blueprint">Architect Blueprint</option>
                </select>
              </div>
              <button 
                onClick={handleSaveContent} 
                disabled={isSaving}
                className="bg-blue-600 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-blue-700 transition-colors disabled:opacity-50"
              >
                {isSaving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          )}

          {activeTab === 'transactions' && (
            <div>
              <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Recent Transactions</h1>
                <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" /> Export CSV
                </button>
              </div>

              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead className="bg-gray-50 border-b border-gray-200">
                      <tr>
                        <th className="px-6 py-4 font-semibold text-gray-600">Service</th>
                        <th className="px-6 py-4 font-semibold text-gray-600">Client Email</th>
                        <th className="px-6 py-4 font-semibold text-gray-600">Amount / Status</th>
                        <th className="px-6 py-4 font-semibold text-gray-600">Payment</th>
                        <th className="px-6 py-4 font-semibold text-gray-600">Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {transactions.length === 0 ? (
                        <tr>
                          <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                            No transactions found.
                          </td>
                        </tr>
                      ) : (
                        transactions.map((t) => (
                          <tr key={t.id} className="hover:bg-gray-50 transition-colors">
                            <td className="px-6 py-4">
                              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${t.service === 'Charcoal Portrait' ? 'bg-purple-100 text-purple-800' : 'bg-blue-100 text-blue-800'}`}>
                                {t.service}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-gray-900">{t.email}</td>
                            <td className="px-6 py-4">
                              <div className="font-medium text-gray-900">
                                {typeof t.totalAmount === 'number' ? `₱${t.totalAmount}` : t.totalAmount}
                              </div>
                              <div className="text-sm text-yellow-600">{t.status}</div>
                            </td>
                            <td className="px-6 py-4 text-gray-600">{t.paymentMethod}</td>
                            <td className="px-6 py-4 text-sm text-gray-500">
                              {t.createdAt ? new Date(t.createdAt.toDate()).toLocaleDateString() : 'Just now'}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'promotions' && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Manage Promotion</h2>
              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200">
                  <div>
                    <h3 className="font-semibold text-gray-900">Promotion Status</h3>
                    <p className="text-sm text-gray-500">Enable or disable the promotional popup.</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" checked={siteContent.promo.isActive} onChange={(e) => setSiteContent((prev: any) => ({ ...prev, promo: { ...prev.promo, isActive: e.target.checked } }))} />
                    <div className="w-14 h-7 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Discount Label (e.g. "40% OFF")</label>
                  <input type="text" value={siteContent.promo.discount} onChange={(e) => setSiteContent((prev: any) => ({ ...prev, promo: { ...prev.promo, discount: e.target.value } }))} className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="40% OFF" />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                  <input type="text" value={siteContent.promo.title} onChange={(e) => setSiteContent((prev: any) => ({ ...prev, promo: { ...prev.promo, title: e.target.value } }))} className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Limited Time Only" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                  <textarea rows={4} value={siteContent.promo.description} onChange={(e) => setSiteContent((prev: any) => ({ ...prev, promo: { ...prev.promo, description: e.target.value } }))} className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Detailed description of the promotion..."></textarea>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'pricing' && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Manage Services & Pricing</h2>
                  <p className="text-gray-500">Set the dynamic options available for clients in the application form.</p>
                </div>
                <button onClick={addPricingTier} className="flex items-center gap-2 bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors">
                  <Plus className="w-4 h-4" /> Add Tier
                </button>
              </div>

              <div className="space-y-4">
                {siteContent.pricing.map((tier: any) => (
                  <div key={tier.id} className="flex gap-4 items-center bg-gray-50 p-4 rounded-xl border border-gray-200">
                    <div className="flex-1">
                      <label className="block text-xs font-medium text-gray-500 mb-1">Tier Name (e.g. "A3 Size")</label>
                      <input type="text" value={tier.name} onChange={(e) => updatePricingTier(tier.id, 'name', e.target.value)} className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none" />
                    </div>
                    <div className="w-32">
                      <label className="block text-xs font-medium text-gray-500 mb-1">Price (₱)</label>
                      <input type="number" value={tier.price} onChange={(e) => updatePricingTier(tier.id, 'price', parseInt(e.target.value) || 0)} className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none" />
                    </div>
                    <button onClick={() => removePricingTier(tier.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg mt-5 transition-colors">
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                ))}
                {siteContent.pricing.length === 0 && (
                  <div className="text-center p-8 border-2 border-dashed border-gray-300 rounded-xl">
                    <p className="text-gray-500 mb-4">No pricing tiers defined yet.</p>
                    <button onClick={addPricingTier} className="bg-gray-100 text-gray-900 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors font-medium">Add First Tier</button>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'gallery' && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Manage Gallery</h2>
                  <p className="text-gray-500">Provide direct image URLs for the gallery carousel.</p>
                </div>
                <button onClick={addGalleryImage} className="flex items-center gap-2 bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors">
                  <Plus className="w-4 h-4" /> Add Image
                </button>
              </div>

              <div className="space-y-4">
                {siteContent.gallery.map((url: string, index: number) => (
                  <div key={index} className="flex gap-4 items-center bg-gray-50 p-4 rounded-xl border border-gray-200">
                    {url && (
                      <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 border border-gray-200">
                        <img src={url} alt={`Gallery ${index}`} className="w-full h-full object-cover" />
                      </div>
                    )}
                    <div className="flex-1">
                      <label className="block text-xs font-medium text-gray-500 mb-1">Image URL</label>
                      <input type="text" value={url} onChange={(e) => updateGalleryImage(index, e.target.value)} placeholder="https://example.com/image.jpg" className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none" />
                    </div>
                    <button onClick={() => removeGalleryImage(index)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg mt-5 transition-colors">
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                ))}
                {siteContent.gallery.length === 0 && (
                  <div className="text-center p-8 border-2 border-dashed border-gray-300 rounded-xl">
                    <p className="text-gray-500 mb-4">No gallery images defined yet.</p>
                    <button onClick={addGalleryImage} className="bg-gray-100 text-gray-900 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors font-medium">Add First Image</button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
