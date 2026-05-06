import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import cors from "cors";
import apiRoutes from "./src/backend/api.ts";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // Gunakan Router Terpisah agar Rapih
  app.use("/api", apiRoutes);

  // Integrasi Vite untuk Frontend
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server Finpals sudah rapi di http://localhost:${PORT}`);
  });
}

startServer();

/**
 * CATATAN UNTUK KAMU:
 * Untuk konek ke PostgreSQL asli, kamu bisa gunakan library 'pg':
 * 
 * import { Pool } from 'pg';
 * const pool = new Pool({
 *   user: 'username',
 *   host: 'localhost',
 *   database: 'finpals',
 *   password: 'password',
 *   port: 5432,
 * });
 * 
 * Lalu ganti 'transactions.unshift' dengan:
 * await pool.query('INSERT INTO transactions(...) VALUES(...)');
 */

