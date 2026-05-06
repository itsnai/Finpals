-- 1. Tabel Users
CREATE TABLE users (
    user_id SERIAL PRIMARY KEY,
    username VARCHAR(100),
    email VARCHAR(100),
    password VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Tabel Categories
CREATE TABLE categories (
    category_id SERIAL PRIMARY KEY,
    name VARCHAR(50),
    icon VARCHAR(50)
);

-- 3. Tabel Transactions
CREATE TABLE transactions (
    transaction_id SERIAL PRIMARY KEY,
    user_id INT,
    merchant_name VARCHAR(100),
    date DATE,
    total_amount DECIMAL(10,2),
    category_id INT,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id),
    FOREIGN KEY (category_id) REFERENCES categories(category_id)
);

-- 4. Tabel Receipts
CREATE TABLE receipts (
    receipt_id SERIAL PRIMARY KEY,
    transaction_id INT,
    image_url TEXT,
    ocr_text TEXT,
    scan_confidence DECIMAL(5,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (transaction_id) REFERENCES transactions(transaction_id)
);

-- DATA DUMMY UNTUK TESTING
INSERT INTO users (username, email, password) VALUES ('sitinailah', 'nailah@apps.ipb.ac.id', 'password123');

INSERT INTO categories (name, icon) VALUES 
('Makanan', 'utensils'),
('Belanja', 'shopping-bag'),
('Transport', 'car'),
('Hiburan', 'party-popper');

INSERT INTO transactions (user_id, merchant_name, date, total_amount, category_id, notes) 
VALUES (1, 'Starbucks', '2026-05-01', 55000, 1, 'Kopi Pagi');
