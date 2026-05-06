import React from "react";
import { Home, Camera, User } from "lucide-react";

interface BottomNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, setActiveTab }) => {
  return (
    <div className="absolute bottom-0 w-full h-24 bg-white border-t border-gray-100 flex items-center px-6 pb-2 z-50">
      <button 
        onClick={() => setActiveTab("home")}
        className={`flex-1 flex flex-col items-center gap-1 transition-colors ${activeTab === "home" ? "text-emerald-500" : "text-gray-400"}`}
      >
        <Home className="w-6 h-6" />
        <span className="text-[10px] font-bold">Beranda</span>
      </button>

      <div className="flex-1 flex justify-center -mt-12">
        <button 
          onClick={() => setActiveTab("scan")}
          className="w-16 h-16 bg-emerald-500 rounded-full flex justify-center items-center text-white shadow-xl shadow-emerald-200 border-4 border-white active:scale-90 transition-transform"
        >
          <Camera className="w-8 h-8" />
        </button>
      </div>

      <button 
        onClick={() => setActiveTab("profile")}
        className={`flex-1 flex flex-col items-center gap-1 transition-colors ${activeTab === "profile" ? "text-emerald-500" : "text-gray-400"}`}
      >
        <User className="w-6 h-6" />
        <span className="text-[10px] font-bold">Profil</span>
      </button>
    </div>
  );
};
