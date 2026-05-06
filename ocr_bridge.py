import sys
import json
import pytesseract
from PIL import Image
import re
import os

# 1. KONFIGURASI LOKASI TESSERACT
# Pastikan ini sesuai dengan tempat kamu install Tesseract tadi
pytesseract.pytesseract.tesseract_cmd = r'C:\Program Files\Tesseract-OCR\tesseract.exe'

def real_ocr(image_path):
    try:
        # Cek apakah file fotonya beneran ada
        if not os.path.exists(image_path):
            return {"status": "error", "message": "File gambar tidak ditemukan"}

        # 2. BACA GAMBAR
        img = Image.open(image_path)
        
        # Gunakan mode Grayscale (L) agar tulisan lebih kontras dan mudah dibaca
        raw_text = pytesseract.image_to_string(img.convert('L'))
        
        # Pisahkan teks per baris
        lines = [l.strip() for l in raw_text.split('\n') if l.strip()]
        
        # 3. CARI NAMA TOKO (Merchant)
        # Biasanya nama toko ada di baris 1 atau 2
        merchant = "Toko Tidak Terdeteksi"
        if len(lines) > 0:
            # Jika baris pertama terlalu pendek (seperti logo 'iil'), ambil baris kedua
            merchant = lines[0] if len(lines[0]) > 3 else (lines[1] if len(lines) > 1 else lines[0])

        # 4. CARI TOTAL BELANJA (Logika Anti-Triliun)
        # Kita cari angka yang panjangnya 4 sampai 7 digit (Rp 1.000 - Rp 9.999.999)
        # Kita abaikan angka yang super panjang (seperti nomor struk/telp)
        clean_text = raw_text.replace(',', '').replace('.', '')
        amounts = re.findall(r'\d{4,7}', clean_text)
        
        # Biasanya TOTAL adalah angka paling bawah di struk
        if amounts:
            total = int(amounts[-1]) # Ambil angka terakhir yang ditemukan
        else:
            total = 0

        # 5. HASIL AKHIR
        return {
            "status": "success",
            "merchant": merchant,
            "total": total,
            "date": "2023-08-02", # Default, bisa dikembangkan cari tanggal nanti
            "raw_text_debug": raw_text[:50] # Untuk ngecek apa yang dibaca Tesseract
        }

    except Exception as e:
        return {"status": "error", "message": str(e)}

if __name__ == "__main__":
    # Menangkap lokasi gambar yang dikirim oleh Node.js (api.ts)
    if len(sys.argv) > 1:
        image_path = sys.argv[1]
        # Kirim hasil ke Node.js dalam format JSON
        print(json.dumps(real_ocr(image_path)), flush=True)
    else:
        print(json.dumps({"status": "error", "message": "No image path provided"}))