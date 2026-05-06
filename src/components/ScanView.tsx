import React from "react";
import { 
  Camera, 
  Loader2,
  Image as ImageIcon,
  Upload
} from "lucide-react";
import { motion } from "motion/react";

interface ScanViewProps {
  loading: boolean;
  onFileUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const ScanView: React.FC<ScanViewProps> = ({ loading, onFileUpload }) => {
  return (
    <motion.div 
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="p-6 min-h-screen flex flex-col items-center pt-10 text-center bg-white"
    >
      <div className="w-full max-w-sm space-y-8">
        <div className="space-y-2">
          <h2 className="text-2xl font-extrabold text-gray-800">Scan Struk</h2>
          <p className="text-gray-400 text-sm">Pilih metode untuk mencatat pengeluaran</p>
        </div>

        {loading ? (
          <div className="h-80 flex flex-col items-center justify-center bg-emerald-50/30 rounded-[40px] border-2 border-dashed border-emerald-200">
            <Loader2 className="w-12 h-12 text-emerald-600 animate-spin" />
            <p className="mt-4 font-bold text-emerald-700">Membaca Struk...</p>
          </div>
        ) : (
          <div className="space-y-4">
            {/* OPSI 1: AMBIL FOTO (LANGSUNG KAMERA) */}
            <label className="flex flex-col items-center justify-center w-full py-10 border-2 border-emerald-500 rounded-[32px] bg-emerald-500 text-white cursor-pointer active:scale-95 transition-all shadow-lg shadow-emerald-200">
              <Camera className="w-10 h-10 mb-2" />
              <span className="font-bold text-lg">Ambil Foto Langsung</span>
              <input 
                type="file" 
                className="hidden" 
                accept="image/*" 
                capture="environment" 
                onChange={onFileUpload} 
              />
            </label>

            {/* OPSI 2: UPLOAD DARI GALERI */}
            <label className="flex flex-col items-center justify-center w-full py-8 border-2 border-dashed border-gray-200 rounded-[32px] bg-gray-50 text-gray-600 cursor-pointer active:scale-95 transition-all">
              <ImageIcon className="w-8 h-8 mb-2 text-gray-400" />
              <span className="font-bold">Pilih dari Galeri</span>
              <input 
                type="file" 
                className="hidden" 
                accept="image/*" 
                onChange={onFileUpload} 
              />
            </label>
          </div>
        )}

        <div className="pt-6">
          <p className="text-[10px] text-gray-300 uppercase tracking-widest font-semibold">
            Finpals AI Technology
          </p>
        </div>
      </div>
    </motion.div>
  );
};