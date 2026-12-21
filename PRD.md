# PRD.md — Live Demo Prototype
**Nama Klien / Bisnis:** Kopi Senja Tuban (Coffee Shop & Booking Meja)  
**Tanggal Meeting:** 22 Desember 2026  
**Target Waktu Demo:** < 10 Menit  
**Tipe Proyek:** Website Demo Interaktif (Katalog Menu + Simulasi Reservasi Meja)

---

## 1. Tujuan Demo
Menunjukkan kepada pemilik Kopi Senja Tuban bagaimana pelanggan bisa melihat katalog menu kopi/makanan secara praktis di HP dan melakukan reservasi meja secara *online*, lengkap dengan tampilan admin sederhana untuk memantau reservasi masuk.

## 2. Pengguna & Alur Utama
1. **Pelanggan (Mobile-first):**
   - Melihat *hero banner* dan daftar menu berdasarkan kategori (*Kopi*, *Non-Kopi*, *Makanan*).
   - Mengisi formulir **Reservasi Meja** (Nama, No. WhatsApp, Jumlah Orang, Tanggal & Jam).
   - Mendapatkan notifikasi sukses bahwa reservasi sudah tercatat.
2. **Admin / Kasir (Simulasi Tab/Modal di halaman yang sama):**
   - Melihat daftar reservasi masuk secara *real-time* dari database Supabase.
   - Bisa mengubah status reservasi (*Menunggu* -> *Dikonfirmasi*).

## 3. Kebutuhan Data (Supabase)
- **Tabel `menus`:** `id`, `nama_menu`, `kategori`, `harga`, `deskripsi`, `tersedia`
- **Tabel `reservations`:** `id`, `nama_pelanggan`, `no_wa`, `jumlah_orang`, `waktu_reservasi`, `status` (default: `'Menunggu'`), `created_at`

## 4. Gaya Visual & Branding
- **Nuansa:** Hangat, modern, dan bersih (warna cokelat kopi gelap `#3E2723`, krem `#F5EFE6`, aksen oranye/amber).
- **Bahasa:** Bahasa Indonesia santai dan ramah.
- **Gambar:** Gunakan *placeholder* bersih (`placehold.co`) sesuai rasio kartu menu.

## 5. Batasan (Out of Scope untuk Live Demo)
- Tidak ada *login* / autentikasi admin asli (cukup tombol *switch* ke tampilan Admin).
- Tidak ada *payment gateway* atau notifikasi WhatsApp otomatis asli.
- Tidak perlu halaman terpisah (*Single Page Application* sederhana agar cepat di-load).

## 6. Kriteria Sukses Saat Didemokan
- [ ] Tampilan rapi saat dibuka di layar HP klien.
- [ ] Filter kategori menu berjalan mulus tanpa *reload*.
- [ ] Data reservasi yang disubmit klien langsung muncul di tab Daftar Reservasi.
- [ ] Link GitHub Pages aktif dan bisa diakses tanpa *error* di Console.