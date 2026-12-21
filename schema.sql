-- =====================================================================
-- schema.sql — Kopi Senja Tuban (Live Demo Prototype)
-- Jalankan seluruh skrip ini di SQL Editor Supabase.
-- =====================================================================

-- 1. Tabel Menu
CREATE TABLE IF NOT EXISTS public.menus (
    id BIGSERIAL PRIMARY KEY,
    nama_menu TEXT NOT NULL,
    kategori TEXT NOT NULL CHECK (kategori IN ('Kopi', 'Non-Kopi', 'Makanan')),
    harga INTEGER NOT NULL CHECK (harga >= 0),
    deskripsi TEXT,
    tersedia BOOLEAN NOT NULL DEFAULT TRUE
);

-- 2. Tabel Reservasi Meja
CREATE TABLE IF NOT EXISTS public.reservations (
    id BIGSERIAL PRIMARY KEY,
    nama_pelanggan TEXT NOT NULL,
    no_wa TEXT NOT NULL,
    jumlah_orang INTEGER NOT NULL CHECK (jumlah_orang >= 1),
    waktu_reservasi TIMESTAMPTZ NOT NULL,
    status TEXT NOT NULL DEFAULT 'Menunggu' CHECK (status IN ('Menunggu', 'Dikonfirmasi')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Policy Sandbox Demo (Public Read/Write tanpa error 401/403)
ALTER TABLE public.menus ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reservations ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "demo_public_read_menus" ON public.menus;
CREATE POLICY "demo_public_read_menus"
    ON public.menus FOR SELECT
    TO anon, authenticated
    USING (true);

DROP POLICY IF EXISTS "demo_public_read_reservations" ON public.reservations;
CREATE POLICY "demo_public_read_reservations"
    ON public.reservations FOR SELECT
    TO anon, authenticated
    USING (true);

DROP POLICY IF EXISTS "demo_public_insert_reservations" ON public.reservations;
CREATE POLICY "demo_public_insert_reservations"
    ON public.reservations FOR INSERT
    TO anon, authenticated
    WITH CHECK (true);

DROP POLICY IF EXISTS "demo_public_update_reservations" ON public.reservations;
CREATE POLICY "demo_public_update_reservations"
    ON public.reservations FOR UPDATE
    TO anon, authenticated
    USING (true)
    WITH CHECK (true);

-- 4. Dummy Data Menu Kopi Senja Tuban (9 baris)
INSERT INTO public.menus (nama_menu, kategori, harga, deskripsi, tersedia) VALUES
    ('Es Kopi Susu Senja', 'Kopi', 18000, 'Espresso house blend dengan susu segar dan gula aren Tuban.', true),
    ('Americano Dingin', 'Kopi', 15000, 'Espresso ganda dengan air dingin, segar dan ringan di siang hari.', true),
    ('Kopi Tubruk Rempah', 'Kopi', 16000, 'Racikan kopi robusta lokal dengan sentuhan kayu manis dan jahe.', true),
    ('Matcha Latte Krem', 'Non-Kopi', 22000, 'Bubuk matcha Jepang premium dipadu susu creamy lembut.', true),
    ('Cokelat Klasik Panas', 'Non-Kopi', 20000, 'Cokelat hitam pekat dengan rasa manis seimbang, cocok saat senja.', true),
    ('Teh Leci Segar', 'Non-Kopi', 14000, 'Teh hitam dingin dengan sirup dan buah leci asli.', true),
    ('Croissant Mentega', 'Makanan', 20000, 'Pastry renyah berlapis mentega hangat, teman pas secangkir kopi.', true),
    ('Nasi Goreng Senja', 'Makanan', 28000, 'Nasi goreng kampung dengan telur mata sapi dan kerupuk udang.', true),
    ('Pisang Goreng Keju', 'Makanan', 17000, 'Pisang kepok goreng krispi tabur keju parut dan kental manis.', true);

-- 5. Dummy Data Reservasi Masuk (4 baris)
INSERT INTO public.reservations (nama_pelanggan, no_wa, jumlah_orang, waktu_reservasi, status) VALUES
    ('Raka Pratama', '081234567890', 4, NOW() + INTERVAL '2 hours', 'Menunggu'),
    ('Siti Rahmawati', '085678901234', 2, NOW() + INTERVAL '4 hours', 'Dikonfirmasi'),
    ('Budi Santoso', '082198765432', 6, NOW() + INTERVAL '1 day', 'Menunggu'),
    ('Dina Kusuma', '087812341234', 3, NOW() + INTERVAL '1 day 3 hours', 'Dikonfirmasi');
