import pg from 'pg';
const { Pool } = pg;

// Detail dari DBeaver tadi
export const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'postgres', 
  password: 'wonyoung',
  port: 5432,
});

// Cek koneksi
pool.connect((err) => {
  if (err) {
    console.error('❌ Gagal konek ke PostgreSQL:', err.stack);
  } else {
    console.log('✅ Terhubung ke PostgreSQL (DBeaver)');
  }
});