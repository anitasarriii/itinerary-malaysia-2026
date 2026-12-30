# 🇲🇾 Trip Malaysia 2026–2027 (Full-Stack FE + BE + Database)

Aplikasi web itinerary perjalanan Malaysia (**31 Desember 2026 – 5 Januari 2027**) dalam Bahasa Indonesia, dirancang *mobile-first* dengan arsitektur full-stack yang langsung siap di-deploy.

## Arsitektur
- **Frontend (`public/`)**: HTML5 + CSS3 + Vanilla JS + **Leaflet & OpenStreetMap** + routing jalan raya **OSRM**, mode gelap, foto otomatis Wikipedia/Wikimedia Commons, tombol Google Maps & Cari Makan, modal edit/tambah destinasi (geocoding otomatis), dan **Tracker Biaya** (MYR & IDR).
- **Backend (`server/`)**: **Node.js + Express REST API** (`helmet`, `compression`, `cors`, proxy geocoding Nominatim, backup JSON, optional `EDIT_PIN`).
- **Database (`server/db/`)**:
  - **Otomatis PostgreSQL** apabila `DATABASE_URL` diisi (Render, Railway, Neon, Supabase).
  - **Otomatis SQLite** (`data/itinerary.sqlite` via `sql.js`) saat berjalan lokal tanpa perlu install database tambahan.
  - Ter-seed otomatis saat pertama kali dijalankan (6 hari, 46 destinasi sesuai sheet `RUNDOWN NEW`, 2 hotel, 10 pesanan, 6 peringatan, 13 tempat cadangan, dan biaya awal dari Excel).

## Menjalankan Secara Lokal
```bash
npm install
npm start
```
Lalu buka **http://localhost:3000** di browser.

Opsional: copy `.env.example` menjadi `.env` bila ingin mengatur `PORT`, `DATABASE_URL`, atau `EDIT_PIN` (PIN untuk mengunci edit/hapus saat dipakai bareng-bareng).

## Cara Deploy (Siap Pakai)

### Opsi 1: Render.com (Paling Mudah — 1 Klik via `render.yaml`)
1. Push folder ini ke repository **GitHub**.
2. Buka [render.com](https://render.com) → **New +** → **Blueprint** → pilih repo GitHub Anda.
3. Render otomatis membaca `render.yaml`, membuat **Web Service (FE+BE)** dan **Database PostgreSQL**, menghubungkan `DATABASE_URL`, dan langsung online!

### Opsi 2: Railway.app
1. Push ke GitHub → buat proyek baru di [railway.app](https://railway.app) → **Deploy from GitHub Repo**.
2. Klik **+ New** → **Database** → **Add PostgreSQL**.
3. Di tab **Variables** layanan web Anda, tambahkan `DATABASE_URL` yang merujuk ke `${{Postgres.DATABASE_URL}}`.

### Opsi 3: Docker / VPS (App + PostgreSQL)
```bash
docker compose up -d --build
```
Aplikasi langsung aktif di `http://<IP-VPS>:3000` dengan PostgreSQL persisten.

## Ringkasan Endpoint REST API
| Method | Endpoint | Fungsi |
|---|---|---|
| `GET` | `/api/health` | Status server & engine database (`sqlite` / `postgres`) |
| `GET` | `/api/trip` | Ambil seluruh data itinerary, hotel, booking, dan biaya |
| `PATCH` | `/api/stops/:id/visited` | Toggle status "Sudah Dikunjungi" di database |
| `PATCH` | `/api/stops/:id` | Edit jam, durasi, deadline, dan catatan pribadi |
| `POST` | `/api/days/:dayNumber/stops` | Tambah destinasi baru ke hari tertentu |
| `DELETE` | `/api/stops/:id` | Hapus destinasi tambahan |
| `PATCH` | `/api/bookings/:id` | Centang pesanan tiket & simpan kode booking |
| `PATCH` | `/api/hotels/:id` | Simpan kode booking / nomor kamar hotel |
| `GET/POST/PATCH/DELETE` | `/api/expenses` | CRUD catatan biaya perjalanan (IDR & MYR) |
| `PATCH` | `/api/settings` | Simpan kurs `MYR → IDR` |
| `GET` | `/api/geocode?q=...` | Cari koordinat tempat di Malaysia via OSM Nominatim |
| `GET` | `/api/export` | Unduh backup penuh JSON dari database |
