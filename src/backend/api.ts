import express from "express";
import multer from "multer";
import { spawn } from "child_process";
import path from "path";
import fs from "fs-extra";
import { pool } from "./db.ts";

const router = express.Router();

/**
 * KONFIGURASI PENYIMPANAN GAMBAR (MULTER)
 */
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const dir = "uploads/";
        if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
        cb(null, dir);
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    },
});
const upload = multer({ storage });

/**
 * 1. AMBIL SEMUA TRANSAKSI
 */
router.get("/transactions", async (req, res) => {
    try {
        const query = `
            SELECT 
                t.transaction_id as id,
                t.merchant_name as merchant,
                t.total_amount as total,
                t.date,
                c.name AS category
            FROM transactions t
            LEFT JOIN categories c ON t.category_id = c.category_id
            ORDER BY t.created_at DESC;
        `;
        const result = await pool.query(query);
        res.json(result.rows);
    } catch (err) {
        console.error("Database Error:", err);
        res.status(500).json({ error: "Gagal mengambil data" });
    }
});

/**
 * 2. AMBIL RINGKASAN UNTUK GRAFIK (BARU)
 */
router.get("/summary", async (req, res) => {
    try {
        const query = `
            SELECT 
                c.name as category,
                SUM(t.total_amount) as total
            FROM transactions t
            JOIN categories c ON t.category_id = c.category_id
            WHERE t.date >= date_trunc('month', current_date)
            GROUP BY c.name;
        `;
        const result = await pool.query(query);
        
        // Konversi string total ke number agar tidak NaN di frontend
        const data = result.rows.map(row => ({
            category: row.category,
            total: parseFloat(row.total)
        }));

        res.json(data);
    } catch (err) {
        console.error("Summary Error:", err);
        res.status(500).json({ error: "Gagal mengambil ringkasan" });
    }
});

/**
 * 3. PROSES SCAN OCR
 */
router.post("/scan", upload.single("image"), (req, res) => {
    if (!req.file) return res.status(400).json({ error: "No image" });

    const imagePath = req.file.path;
    const pythonProcess = spawn("python", ["ocr_bridge.py", imagePath]);

    let dataString = "";
    pythonProcess.stdout.on("data", (data) => {
        dataString += data.toString();
    });

    pythonProcess.on("close", (code) => {
        try {
            const result = JSON.parse(dataString.trim());
            if (result.status === "error") {
                return res.status(500).json({ error: result.message });
            }
            res.json({
                message: "Scan Berhasil",
                data: {
                    merchant: result.merchant,
                    total: result.total,
                    date: result.date,
                    category: "Belanja",
                    image_url: imagePath
                }
            });
        } catch (e) {
            res.status(500).json({ error: "Gagal memproses hasil OCR" });
        }
    });
});

/**
 * 4. SIMPAN TRANSAKSI
 */
router.post("/save-transaction", async (req, res) => {
    const { merchant, total, date, category, image_url } = req.body;
    try {
        const catRes = await pool.query("SELECT category_id FROM categories WHERE name = $1", [category]);
        const category_id = catRes.rows.length > 0 ? catRes.rows[0].category_id : 1;

        const transQuery = `
            INSERT INTO transactions (user_id, merchant_name, date, total_amount, category_id)
            VALUES (1, $1, $2, $3, $4) RETURNING transaction_id;
        `;
        const transRes = await pool.query(transQuery, [merchant, date, total, category_id]);
        const transId = transRes.rows[0].transaction_id;

        if (image_url) {
            await pool.query(
                "INSERT INTO receipts (transaction_id, image_url) VALUES ($1, $2)",
                [transId, image_url]
            );
        }

        res.json({ success: true, message: "Transaksi disimpan", transaction_id: transId });
    } catch (err) {
        res.status(500).json({ error: "Gagal menyimpan ke database" });
    }
});

export default router;