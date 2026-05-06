import React, { useState, useEffect } from "react";
import { AnimatePresence } from "motion/react";
import { BottomNav } from "./components/BottomNav";
import { HomeView } from "./components/HomeView";
import { ScanView } from "./components/ScanView";
import { EditTransactionView } from "./components/EditTransactionView";
import { LoginScreen } from "./components/LoginScreen";
import { ExpenseCategoryScreen } from "./components/ExpenseCategoryScreen";
import { ProfileScreen } from "./components/ProfileScreen";

// --- Types ---
interface Transaction {
  id: number;
  merchant: string;
  total: number;
  date: string;
  category: string;
}

// --- OTOMATISASI IP (Agar jalan di Laptop & HP) ---
const API_IP = window.location.hostname; 
const API_BASE_URL = `http://${API_IP}:3000`; 

export default function App() {
  // State dari teman kamu
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showExpenseCategory, setShowExpenseCategory] = useState(false);
  
  // State dari kamu
  const [activeTab, setActiveTab] = useState("home");
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);

  // Fetch data awal
  useEffect(() => {
    if (isLoggedIn) {
      fetchTransactions();
    }
  }, [isLoggedIn]);

  const fetchTransactions = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/transactions`);
      if (res.ok) {
        const data = await res.json();
        setTransactions(data);
      }
    } catch (err) {
      console.error("Gagal ambil data transaksi", err);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const formData = new FormData();
      formData.append("image", file);

      setLoading(true);
      try {
        const res = await fetch(`${API_BASE_URL}/api/scan`, {
          method: "POST",
          body: formData,
        });
        const result = await res.json();
        if (result.data) {
          setEditingTransaction({
            ...result.data,
            category: "Belanja" 
          });
          setActiveTab("edit");
        } else {
          alert("OCR Gagal: " + (result.message || "Gagal membaca struk"));
        }
      } catch (err) {
        alert(`Gagal konek ke server: ${API_BASE_URL}. Pastikan backend jalan!`);
      } finally {
        setLoading(false);
        e.target.value = ""; 
      }
    }
  };

  const saveTransaction = async (data: any) => {
    try {
      setLoading(true);
      const res = await fetch(`${API_BASE_URL}/api/save-transaction`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      
      if (res.ok) {
        fetchTransactions(); 
        setEditingTransaction(null);
        setActiveTab("home");
      } else {
        alert("Gagal simpan ke database");
      }
    } catch (err) {
      alert("Error saat menyimpan");
    } finally {
      setLoading(false);
    }
  };

  const formatRupiah = (val: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0
    }).format(val);
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
    setActiveTab("home");
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setActiveTab("home");
    setShowExpenseCategory(false);
  };

  // 1. Tampilan jika belum Login
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-[#e2f1ed] flex justify-center items-center font-sans">
        <div className="w-full max-w-[400px] h-[850px] bg-white rounded-[48px] shadow-[0_50px_100px_-20px_rgba(0,100,0,0.2)] relative overflow-hidden border-[12px] border-gray-900 flex flex-col scale-90 sm:scale-100">
          <LoginScreen onLogin={handleLogin} />
        </div>
        <div className="fixed top-20 right-20 w-64 h-64 bg-emerald-200/30 rounded-full blur-3xl -z-10"></div>
        <div className="fixed bottom-20 left-20 w-80 h-80 bg-teal-200/30 rounded-full blur-3xl -z-10"></div>
      </div>
    );
  }

  // 2. Tampilan jika memilih kategori (dari Profile)
  if (showExpenseCategory) {
    return (
      <div className="min-h-screen bg-[#e2f1ed] flex justify-center items-center font-sans">
        <div className="w-full max-w-[400px] h-[850px] bg-white rounded-[48px] shadow-[0_50px_100px_-20px_rgba(0,100,0,0.2)] relative overflow-hidden border-[12px] border-gray-900 flex flex-col scale-90 sm:scale-100">
          <div className="flex-1 overflow-y-auto bg-[#f8fbfa]">
            <ExpenseCategoryScreen 
              onBack={() => {
                setShowExpenseCategory(false);
                setActiveTab("profile");
              }}
            />
          </div>
        </div>
        <div className="fixed top-20 right-20 w-64 h-64 bg-emerald-200/30 rounded-full blur-3xl -z-10"></div>
        <div className="fixed bottom-20 left-20 w-80 h-80 bg-teal-200/30 rounded-full blur-3xl -z-10"></div>
      </div>
    );
  }

  // 3. Tampilan Utama Aplikasi (Setelah Login)
  return (
    <div className="min-h-screen bg-[#e2f1ed] flex justify-center items-center font-sans">
      <div className="w-full max-w-[400px] h-[850px] bg-white rounded-[48px] shadow-[0_50px_100px_-20px_rgba(0,100,0,0.2)] relative overflow-hidden border-[12px] border-gray-900 flex flex-col scale-90 sm:scale-100">
        
        <div className="flex-1 overflow-y-auto bg-[#f8fbfa]">
          <AnimatePresence mode="wait">
            {activeTab === "home" && (
              <HomeView 
                key="home" 
                transactions={transactions} 
                formatRupiah={formatRupiah} 
              />
            )}

            {activeTab === "scan" && (
              <ScanView 
                key="scan" 
                loading={loading} 
                onFileUpload={handleFileUpload} 
              />
            )}

            {activeTab === "edit" && editingTransaction && (
              <EditTransactionView 
                key="edit"
                initialData={editingTransaction}
                onSave={saveTransaction}
                onCancel={() => {
                   setEditingTransaction(null);
                   setActiveTab("home");
                }}
              />
            )}

            {activeTab === "profile" && (
              <ProfileScreen 
                key="profile"
                onLogout={handleLogout}
                onViewExpense={() => setShowExpenseCategory(true)}
              />
            )}
          </AnimatePresence>
        </div>

        {/* Bottom Nav - Disembunyikan jika di layar Edit */}
        {activeTab !== "edit" && (
          <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
        )}
      </div>

      {/* Ornamen Background */}
      <div className="fixed top-20 right-20 w-64 h-64 bg-emerald-200/30 rounded-full blur-3xl -z-10"></div>
      <div className="fixed bottom-20 left-20 w-80 h-80 bg-teal-200/30 rounded-full blur-3xl -z-10"></div>
    </div>
  );
}