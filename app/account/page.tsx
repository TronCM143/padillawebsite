"use client";

import { useState, useEffect } from "react";
import { auth, db } from "@/lib/firebase";
import { signInWithPopup, GoogleAuthProvider, signOut, onAuthStateChanged, User } from "firebase/auth";
import { collection, query, where, orderBy, getDocs } from "firebase/firestore";
import { UserCircle, LogOut, Package, History } from "lucide-react";
import Link from "next/link";

export default function AccountPage() {
  const [user, setUser] = useState<User | null>(null);
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser && currentUser.email) {
        // Fetch purchase history using email
        const q = query(
          collection(db, "transactions"), 
          where("email", "==", currentUser.email),
          // orderBy requires a composite index if used with where, so we might sort client-side or assume index exists.
          // For simplicity in this demo, we'll fetch and sort.
        );
        const querySnapshot = await getDocs(q);
        const userHistory = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        // Sort descending by date
        userHistory.sort((a: any, b: any) => {
          if (!a.createdAt || !b.createdAt) return 0;
          return b.createdAt.toMillis() - a.createdAt.toMillis();
        });
        setHistory(userHistory);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleGoogleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Error signing in with Google", error);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (!user) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <div className="bg-white p-10 rounded-3xl shadow-xl max-w-md w-full text-center">
          <UserCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 mb-2">My Account</h1>
          <p className="text-gray-500 mb-8">Sign in to view your purchase history and manage your account.</p>
          <button 
            onClick={handleGoogleLogin}
            className="w-full flex items-center justify-center gap-3 bg-white border-2 border-gray-200 text-gray-700 py-3 rounded-xl font-bold hover:bg-gray-50 hover:border-gray-300 transition-colors"
          >
            <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-5 h-5" />
            Sign in with Google
          </button>
          <div className="mt-6">
            <Link href="/" className="text-sm text-gray-500 hover:text-gray-900">Back to Home</Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 p-6 md:p-12">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
          <div className="flex items-center gap-4">
            {user.photoURL ? (
              <img src={user.photoURL} alt="Profile" className="w-16 h-16 rounded-full border-2 border-gray-200" />
            ) : (
              <UserCircle className="w-16 h-16 text-gray-400" />
            )}
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{user.displayName || "User"}</h1>
              <p className="text-gray-500">{user.email}</p>
            </div>
          </div>
          <div className="flex gap-3">
            <Link href="/" className="px-5 py-2 border border-gray-300 rounded-lg font-medium hover:bg-gray-100 transition-colors">
              Home
            </Link>
            <button 
              onClick={handleLogout}
              className="flex items-center gap-2 px-5 py-2 bg-red-50 text-red-600 rounded-lg font-medium hover:bg-red-100 transition-colors"
            >
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex items-center gap-2">
            <History className="w-5 h-5 text-gray-500" />
            <h2 className="text-xl font-bold text-gray-900">Purchase History</h2>
          </div>
          
          <div className="divide-y divide-gray-100">
            {history.length === 0 ? (
              <div className="p-10 text-center flex flex-col items-center text-gray-500">
                <Package className="w-12 h-12 mb-3 text-gray-300" />
                <p>You have no recent purchases.</p>
              </div>
            ) : (
              history.map((item) => (
                <div key={item.id} className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-gray-50 transition-colors">
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider ${item.service === 'Charcoal Portrait' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
                        {item.service}
                      </span>
                      <span className="text-sm text-gray-500">
                        {item.createdAt ? new Date(item.createdAt.toDate()).toLocaleDateString() : 'Recent'}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mt-2">
                      {item.service === 'Charcoal Portrait' ? `Size: ${item.details.paperSize}` : `Type: ${item.details.propertyType}`} • Method: {item.paymentMethod}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-gray-900">
                      {typeof item.totalAmount === 'number' ? `₱${item.totalAmount}` : item.totalAmount}
                    </p>
                    <p className={`text-sm font-medium ${item.status === 'Pending' ? 'text-yellow-600' : 'text-green-600'}`}>
                      {item.status}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
