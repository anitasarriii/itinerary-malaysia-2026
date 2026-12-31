// Data lengkap Itinerary Malaysia 31 Desember 2026 – 5 Januari 2027
// Sumber: Sheet RUNDOWN NEW + pembaruan hotel & catatan transportasi terbaru
// Semua jam menggunakan Waktu Malaysia (MYT = UTC+8 = WIB + 1 jam)

window.TRIP_DATA = {
  meta: {
    title: "Trip Malaysia 2026–2027",
    dateRange: "31 Desember 2026 – 5 Januari 2027",
    timezone: "Asia/Kuala_Lumpur",
    startDateISO: "2026-12-31",
    endDateISO: "2027-01-05"
  },

  hotels: [
    {
      id: "hotel-medini",
      name: "Grand Medini, Iskandar Puteri",
      dates: "31 Des 2026 (1 malam) & 4 Jan 2027 (1 malam)",
      nights: "2 malam terpisah",
      address: "Jalan Medini Utara 2, Medini, 79250 Iskandar Puteri, Johor, Malaysia",
      lat: 1.42592,
      lng: 103.63905,
      priceNote: "Catatan Excel: ±Rp600.000/malam (cek lagi status & total booking)",
      notes: "Sangat dekat ke Legoland (±5–10 menit Grab) dan Puteri Harbour (±10 menit). Hari 1 tiba siang: titip koper dulu karena check-in biasanya sore. Hari 5 check-in agak malam (±22.15) karena ETS tiba 21.45.",
      mapsQuery: "Grand Medini Iskandar Puteri Johor",
      photoQuery: "Grand Medini Iskandar Puteri Johor"
    },
    {
      id: "hotel-meridin-sovo",
      name: "Meridin Sovo Apartments by STAY (Meridin Sovo Couple Room 4 W Co-Living By STAY)",
      dates: "1 – 2 Januari 2027 (Check-in 1 Jan, Check-out 2 Jan)",
      nights: "1 malam",
      address: "No. 5, Persiaran Medini Utara 3, Medini, 79250 Iskandar Puteri, Johor, Malaysia",
      lat: 1.4216,
      lng: 103.6298,
      priceNote: "Cek rincian tarif & instruksi check-in di aplikasi pesanan",
      notes: "Nomor telepon properti: +60177930388. Tipe kamar: Meridin Sovo Couple Room 4 W Co-Living By STAY. Lokasi sangat dekat dengan Legoland Malaysia & kawasan Medini.",
      mapsQuery: "Meridin Sovo Apartments Medini Iskandar Puteri Johor",
      photoQuery: "Meridin Sovo Apartments Medini Iskandar Puteri Johor"
    },
    {
      id: "hotel-riveria",
      name: "The Riv @ Riveria City by Guestonic",
      dates: "2 – 4 Januari 2027 (Check-in 2 Jan, Check-out 4 Jan)",
      nights: "2 malam",
      address: "7 Jalan Tun Sambanthan, Brickfields, 50470 Kuala Lumpur, Malaysia",
      lat: 3.12975,
      lng: 101.69013,
      priceNote: "Konfirmasi ulang rincian tarif & deposit ke host/aplikasi (cek lagi)",
      notes: "Menginap 2–4 Januari 2027 (2 malam). Lokasi sangat strategis — bisa jalan kaki (±8–10 menit) ke KL Sentral untuk naik ETS ke Ipoh, KTM Komuter ke Batu Caves & ETS ke JB (Hari 5). Konfirmasi jam check-in 2 Jan & titip koper 4 Jan pagi.",
      mapsQuery: "Riveria City 7 Jalan Tun Sambanthan Brickfields Kuala Lumpur",
      photoQuery: "The Riv Riveria City Brickfields Kuala Lumpur"
    }
  ],

  bookings: [
    {
      id: "bk-mdac",
      title: "Isi MDAC (Malaysia Digital Arrival Card)",
      when: "Wajib sebelum berangkat (maksimal H-3 s.d. hari keberangkatan)",
      priority: "WAJIB",
      estimate: "Gratis (situs resmi Imigrasi Malaysia)",
      detail: "Wajib diisi untuk setiap paspor Indonesia sebelum tiba di imigrasi Stulang Laut. Simpan bukti PDF/tangkapan layar di HP.",
      checkAgain: false
    },
    {
      id: "bk-ferry-go",
      title: "Tiket Ferry Batam Centre → Stulang Laut (31 Des)",
      when: "Berangkat 13.30 WIB (14.30 MYT)",
      priority: "WAJIB",
      estimate: "Mulai ±RM60–77 / catatan Rp600.000 (cek lagi tarif resmi)",
      detail: "Bawa paspor aktif (>6 bulan). Alternatif pelabuhan: cek juga rute tujuan Puteri Harbour karena jauh lebih dekat ke Grand Medini dibanding Stulang Laut.",
      checkAgain: true
    },
    {
      id: "bk-ferry-back",
      title: "Tiket Ferry Stulang Laut → Batam Centre (5 Jan)",
      when: "Perkiraan 17.30 MYT (16.30 WIB)",
      priority: "WAJIB",
      estimate: "Cek lagi jadwal & tarif operator terbaru",
      detail: "Pesan lebih awal karena masih periode akhir libur Tahun Baru. Pastikan cocok dengan jadwal operator resmi.",
      checkAgain: true
    },
    {
      id: "bk-legoland",
      title: "Tiket Legoland Malaysia (31 Des — Malam Tahun Baru)",
      when: "Masuk 17.30–00.30 MYT (Drone show 20.45)",
      priority: "PRIORITAS",
      estimate: "Cek lagi harga & ketersediaan tiket di situs resmi Legoland",
      detail: "Pastikan jenis tiket mencakup acara malam Tahun Baru (fireworks & 500 drone show pukul 20.45) serta cek jam tutup taman.",
      checkAgain: true
    },
    {
      id: "bk-bus-mayangsari",
      title: "Tiket Bus Mayang Sari Johor → KL (1 Jan)",
      when: "08.00 MYT dari Larkin Sentral → TBS",
      priority: "WAJIB",
      estimate: "Catatan Excel: Rp210.000/orang atau mulai ±RM30 (cek lagi)",
      detail: "Periksa titik naik pasti pada e-tiket (umumnya Larkin Sentral). Tanggal 1 Januari libur nasional — rawan penuh & macet.",
      checkAgain: true
    },
    {
      id: "bk-ets-ipoh",
      title: "Tiket Kereta KTM ETS PP KL Sentral ↔ Ipoh (2 Jan)",
      when: "Pergi ±07.00–07.20 | Pulang ±18.00 (cek jadwal 2027 di KTMB)",
      priority: "PRIORITAS",
      estimate: "Cek lagi tarif & jadwal resmi di aplikasi KTMB (KITS)",
      detail: "PENTING: Jadwal 2027 jam 07.00 & 18.00 belum dapat dipastikan (di jadwal 2026: pergi 07.20 tiba 09.42; pulang 17.46 atau 19.00). Pesan secepatnya di aplikasi KITS karena hari Sabtu cepat habis!",
      checkAgain: true
    },
    {
      id: "bk-skyworlds",
      title: "Tiket Genting SkyWorlds + Awana SkyWay (3 Jan)",
      when: "Minggu, 3 Januari 2027 (buka sekitar 10.00/11.00 — cek lagi)",
      priority: "PRIORITAS",
      estimate: "SkyWorlds: cek lagi | Awana SkyWay ±RM10 sekali jalan (cek lagi)",
      detail: "Beli online sebelum hari H dan unduh aplikasi Genting SkyWorlds untuk booking antrean Virtual Queue (VQ). Simpan tiket/QR Awana SkyWay untuk transit di Chin Swee Temple.",
      checkAgain: true
    },
    {
      id: "bk-car-rental",
      title: "Sewa Mobil + Sopir untuk 2 Jan (Ipoh) & 3 Jan (Colmar–Genting)",
      when: "2 Jan (sehari di Ipoh) & 3 Jan (KL → Colmar → Genting → KL)",
      priority: "DISARANKAN",
      estimate: "Cek lagi penawaran harga charter/sopir lokal",
      detail: "Sangat disarankan untuk Hari 4 karena mencari Grab di area Bukit Tinggi / Colmar Tropicale sulit, dan untuk Hari 3 agar perpindahan Stasiun Ipoh → Kellie's Castle → Tasik Cermin → Old Town efisien.",
      checkAgain: true
    },
    {
      id: "bk-ets-jb",
      title: "Tiket Kereta KTM ETS KL Sentral → JB Sentral (4 Jan)",
      when: "Disarankan 17.20 MYT dari KL Sentral (tiba 21.45)",
      priority: "WAJIB",
      estimate: "Gold ±RM73–81, Platinum ±RM96–109 (cek lagi di KTMB)",
      detail: "PENTING: Tidak ada jadwal ETS jam 15.30! Opsi terbaik 17.20 dari KL Sentral (dekat hotel). Jika memilih 15.15 dari Stasiun Kuala Lumpur (tiba 19.45), lewati Chinatown 1974.",
      checkAgain: true
    },
    {
      id: "bk-tng",
      title: "Kartu Touch 'n Go / RapidKL & Aplikasi Grab",
      when: "Siapkan setiba di KL (atau beli di stasiun/mini market)",
      priority: "DISARANKAN",
      estimate: "Cek lagi biaya kartu & top-up di stasiun KL Sentral",
      detail: "Memudahkan naik MRT (Merdeka → Bukit Bintang, TRX), LRT (KL Sentral ↔ KLCC), dan KTM Komuter (Batu Caves) tanpa antre beli token tiap perjalanan.",
      checkAgain: true
    }
  ],

  warnings: [
    {
      icon: "🕒",
      severity: "info",
      title: "Selisih Waktu: Malaysia = WIB + 1 Jam",
      body: "Semua jadwal di website ini memakai Waktu Malaysia (MYT / UTC+8). Contoh: Ferry berangkat 08.00 WIB berarti 09.00 waktu Malaysia, dan ferry pulang 17.30 MYT berarti 16.30 WIB."
    },
    {
      icon: "🎆",
      severity: "priority",
      title: "Hari 1 — Drone Show Legoland Pukul 20.45 (Bukan Tengah Malam)",
      body: "500 drone show Legoland dijadwalkan pukul 20.45 MYT (bisa berubah — cek lagi situs resmi). Pastikan sudah berada di area pertunjukan sebelum 20.30 agar dapat posisi terbaik."
    },
    {
      icon: "🚆",
      severity: "danger",
      title: "Hari 3 & Hari 5 — Cek Jadwal ETS 2027 di Aplikasi KTMB",
      body: "Hari 3 (Ipoh): bila hanya dapat kereta pulang 17.46, lewati Iskandar Polo. Hari 5 (KL→JB): tidak ada kereta jam 15.30 — disarankan naik 17.20 dari KL Sentral (tiba 21.45), sehingga check-in Grand Medini & jalan malam Puteri Harbour mundur ±1 jam."
    },
    {
      icon: "🦁",
      severity: "warning",
      title: "Hari 6 — Johor Zoo TUTUP Hari Selasa!",
      body: "Jadwal buka harian Johor Zoo hanya sampai 3 Januari (libur sekolah). Selasa 5 Januari TUTUP. Gunakan slot 09.00–11.30 untuk mulai lebih siang dari hotel, titip koper di JB Sentral, atau menambah waktu santai di Kota Jail & Jalan Tan Hiok Nee."
    },
    {
      icon: "🧳",
      severity: "warning",
      title: "Penitipan Koper Hari 1, 2, 5, dan 6",
      body: "Hari 1 & 2: titip koper di lobi hotel bila belum jam check-in. Hari 5: check-out pagi lalu titip koper di The Riv sebelum ke Batu Caves. Hari 6: koper dibawa keluar sejak pagi — cari loker/penitipan koper di JB Sentral / City Square agar nyaman jalan di JB."
    },
    {
      icon: "🚗",
      severity: "info",
      title: "Puncak Libur Tahun Baru (1–3 Januari)",
      body: "Bus 1 Jan rawan macet (berdampak pada slot Mak Kimbong & House of Spells). Minggu 3 Jan antrean gondola Awana SkyWay & jalan turun Genting bisa padat. Selalu sisakan buffer waktu."
    }
  ],

  backupPlaces: [
    { name: "Jalan Sang Guna", area: "Kuala Lumpur", note: "Spot foto urban heritage", query: "Jalan Sang Guna Kuala Lumpur" },
    { name: "News & Coffee (pop up), Else Hotel", area: "Chinatown, KL", note: "Kafe estetik dekat Petaling Street", query: "Else Hotel Kuala Lumpur" },
    { name: "Kampung Baru", area: "Kuala Lumpur", note: "Kuliner Melayu & view Petronas (Saloma Link)", query: "Kampung Baru Kuala Lumpur" },
    { name: "Titiwangsa Park", area: "Kuala Lumpur", note: "Taman danau dengan latar skyline KL", query: "Titiwangsa Lake Gardens Kuala Lumpur" },
    { name: "Niko Neko Matcha", area: "Chinatown / Bangsar, KL", note: "Kafe matcha artisan populer", query: "Niko Neko Matcha Chinatown Kuala Lumpur" },
    { name: "Come True Cafe", area: "KL / Bukit Bintang", note: "Souffle pancake & kopi", query: "Come True Cafe Kuala Lumpur" },
    { name: "Sungei Wang Plaza", area: "Bukit Bintang, KL", note: "Belanja thrift & aksesori", query: "Sungei Wang Plaza Kuala Lumpur" },
    { name: "Plaza Low Yat", area: "Bukit Bintang, KL", note: "Pusat gadget & elektronik", query: "Plaza Low Yat Kuala Lumpur" },
    { name: "LaLaport BBCC", area: "Bukit Bintang, KL", note: "Mal Jepang modern & rooftop garden", query: "LaLaport Bukit Bintang City Centre" },
    { name: "Ombak KLCC", area: "KLCC, KL", note: "Kuliner di sekitar KLCC", query: "Ombak KLCC Kuala Lumpur" },
    { name: "Sunway Lagoon", area: "Subang Jaya, Selangor", note: "Theme park besar (butuh 1 hari penuh)", query: "Sunway Lagoon Selangor" },
    { name: "Cameron Highlands", area: "Pahang", note: "Kebun teh sejuk (trip terpisah)", query: "Cameron Highlands Pahang" },
    { name: "George Town, Chew Jetty & Gurney Bay", area: "Penang", note: "Trip utara terpisah", query: "George Town Penang" }
  ],

  days: [
    {
      dayNumber: 1,
      id: "day-1",
      dateISO: "2026-12-31",
      shortDate: "Kam, 31 Des",
      fullDate: "Kamis, 31 Desember 2026",
      title: "Batam → Legoland",
      subtitle: "Menyeberang ke Johor, BookXcess & Drone Show Tahun Baru",
      color: "#EA580C",
      colorSoft: "rgba(234, 88, 12, 0.14)",
      emoji: "🎆",
      cityFocusIndices: [1, 2, 3, 4], // Stulang Laut -> Medini -> BookXcess -> Legoland
      cityFocusLabel: "🏙️ Detail Johor & Medini",
      gmapsRoutes: [
        {
          label: "🧭 Rute Johor Hari 1 di Google Maps",
          waypoints: [
            "Berjaya Waterfront Ferry Terminal Stulang Laut",
            "Grand Medini Iskandar Puteri",
            "BookXcess Sunway Big Box Johor",
            "Legoland Malaysia Resort"
          ]
        }
      ],
      notes: [
        "Semua jam adalah Waktu Malaysia (MYT = WIB + 1). Ferry berangkat 13.30 WIB berarti 14.30 MYT (tiba di pelabuhan Batam Centre maks 12.30 WIB).",
        "Drone show 500 unit Legoland dijadwalkan pukul 20.45 (bukan tengah malam) — bisa berubah, cek lagi di situs resmi.",
        "Alternatif ferry: tujuan Puteri Harbour jauh lebih dekat ke Grand Medini daripada Stulang Laut (cek jadwal).",
        "Pastikan MDAC sudah diisi sebelum berangkat dan paspor terbawa."
      ],
      stops: [
        {
          id: "d1-s1",
          seq: 1,
          time: "14.30–16.30",
          duration: "±2 jam (berangkat 13.30 WIB)",
          deadline: "Tiba pelabuhan maks 12.30 WIB • Berangkat 13.30 WIB (14.30 MYT)",
          title: "Ferry Batam Centre → Stulang Laut",
          placeName: "Batam Centre Ferry Terminal",
          area: "Batam, Indonesia",
          lat: 1.1307,
          lng: 104.0552,
          labels: ["check"],
          category: "transport",
          icon: "⛴️",
          description: "Keberangkatan internasional dari Terminal Ferry Batam Centre pukul 13.30 WIB (14.30 MYT) menuju Johor Bahru. Perjalanan laut sekitar 1,5–2 jam ditambah proses imigrasi.",
          notes: "Tarif mulai ±RM60–77 (catatan Excel Rp600.000 — cek lagi harga & jadwal operator). Wajib isi MDAC online sebelum berangkat & bawa paspor. Alternatif: cek rute tujuan Puteri Harbour yang lebih dekat ke Medini.",
          food: {
            tip: "Makan siang dulu di area terminal Batam Centre sebelum boarding (banyak pilihan restoran, roti, kopi).",
            searchQuery: "restoran halal dekat Batam Centre Ferry Terminal"
          },
          mapsQuery: "Batam Centre International Ferry Terminal",
          photoQuery: "Batam Centre Ferry Terminal",
          wikiTitle: "Batam",
          commonsQuery: "Batam Centre Ferry Terminal",
          transportToNext: {
            mode: "Ferry Internasional",
            type: "ferry",
            duration: "±1,5–2 jam (ditambah imigrasi)",
            cost: "Mulai ±RM60–77 (cek lagi)",
            detail: "Berangkat 13.30 WIB (14.30 MYT) menyeberangi Selat Singapura menuju Terminal Ferry Stulang Laut (Berjaya Waterfront)."
          }
        },
        {
          id: "d1-s2",
          seq: 2,
          time: "16.30–17.00",
          duration: "±30 menit",
          deadline: "Selesai imigrasi ±17.00 MYT",
          title: "Tiba di Stulang Laut & Imigrasi Malaysia",
          placeName: "Terminal Ferry Stulang Laut (Berjaya Waterfront)",
          area: "Johor Bahru, Johor",
          lat: 1.4710,
          lng: 103.7831,
          labels: [],
          category: "transport",
          icon: "🛂",
          description: "Pemeriksaan imigrasi masuk Malaysia (tunjukkan paspor & bukti MDAC bila diminta), tukar sedikit Ringgit / aktifkan eSIM/roaming, lalu pesan Grab ke area Iskandar Puteri.",
          notes: "Sesuaikan tipe mobil Grab (GrabCar 6-seater / Plus) dengan jumlah orang dan ukuran koper.",
          food: {
            tip: "Bisa beli air minum / camilan cepat di minimarket atau kafe Berjaya Waterfront sebelum naik Grab.",
            searchQuery: "halal food cafe near Berjaya Waterfront Stulang Laut"
          },
          mapsQuery: "Berjaya Waterfront Ferry Terminal Stulang Laut Johor Bahru",
          photoQuery: "Stulang Laut Ferry Terminal Johor Bahru",
          wikiTitle: "Stulang",
          commonsQuery: "Berjaya Waterfront Johor Bahru",
          transportToNext: {
            mode: "Grab Mobil",
            type: "drive",
            duration: "±30–40 menit",
            cost: "Cek tarif live di aplikasi Grab",
            detail: "Naik Grab dari Berjaya Waterfront Stulang Laut langsung ke Grand Medini, Iskandar Puteri."
          }
        },
        {
          id: "d1-s3",
          seq: 3,
          time: "17.30–18.15",
          duration: "±45 menit",
          deadline: "Batas keluar hotel: 18.15 MYT",
          title: "Grand Medini — Check-in & Taruh Koper",
          placeName: "Grand Medini, Iskandar Puteri",
          area: "Medini, Iskandar Puteri",
          lat: 1.42592,
          lng: 103.63905,
          labels: [],
          category: "hotel",
          icon: "🏨",
          description: "Tiba di hotel/apartemen menginap malam pertama (31 Des). Sudah melewati jam check-in (15.00), sehingga bisa langsung check-in kamar, taruh koper, dan bersiap untuk acara malam.",
          notes: "Konfirmasi akses kunci / self check-in dengan host atau resepsionis Grand Medini sebelum tiba.",
          food: {
            tip: "Bisa makan sore/malam di Sunway Big Box atau langsung di Mall of Medini depan Legoland.",
            searchQuery: "halal restaurant near Grand Medini Iskandar Puteri"
          },
          mapsQuery: "Grand Medini Iskandar Puteri Johor",
          photoQuery: "Grand Medini Iskandar Puteri",
          wikiTitle: "Iskandar Puteri",
          commonsQuery: "Iskandar Puteri Medini",
          transportToNext: {
            mode: "Grab",
            type: "drive",
            duration: "±10–15 menit",
            cost: "Cek tarif Grab",
            detail: "Pastikan pin tujuan di aplikasi Grab mengarah ke BookXcess Sunway Big Box Retail Park (cabang terdekat dari Medini)."
          }
        },
        {
          id: "d1-s4",
          seq: 4,
          time: "18.30–19.30",
          duration: "±1 jam (fleksibel)",
          deadline: "Batas berangkat ke Legoland: 19.30 MYT",
          title: "BookXcess Johor (Sunway Big Box)",
          placeName: "BookXcess Sunway Big Box",
          area: "Iskandar Puteri, Johor",
          lat: 1.4038,
          lng: 103.6262,
          labels: [],
          category: "attraction",
          icon: "📚",
          description: "Toko buku raksasa paling estetik di Johor dengan rak buku menjulang tinggi setinggi 7,5 meter, sudut baca nyaman, dan banyak spot foto keren.",
          notes: "Masuk gratis. Karena berangkat dari Batam 13.30 WIB, waktu di sini sekitar 1 jam — jika antrean imigrasi/Grab padat, slot ini bisa disingkat atau langsung menuju Legoland / Mall of Medini agar santai sebelum Drone Show 20.45.",
          food: {
            tip: "Banyak pilihan makan malam & ngopi halal di dalam Sunway Big Box Retail Park (restoran lokal, kopi, dan bakery).",
            searchQuery: "halal restaurant cafe Sunway Big Box Iskandar Puteri"
          },
          mapsQuery: "BookXcess Sunway Big Box Iskandar Puteri",
          photoQuery: "BookXcess Sunway Big Box Johor",
          wikiTitle: null,
          commonsQuery: "BookXcess Malaysia",
          transportToNext: {
            mode: "Grab",
            type: "drive",
            duration: "±10–15 menit",
            cost: "Cek tarif Grab",
            detail: "Menuju Legoland Malaysia Resort (sebelum pukul 20.00 agar dapat posisi nyaman untuk Drone Show)."
          }
        },
        {
          id: "d1-s5",
          seq: 5,
          time: "19.45–00.30",
          duration: "±4 jam 45 menit",
          deadline: "Wajib di area panggung sebelum 20.30 • Drone Show 20.45",
          title: "Legoland: Fireworks & 500 Drone Tahun Baru",
          placeName: "Legoland Malaysia Resort",
          area: "Medini, Iskandar Puteri",
          lat: 1.42777,
          lng: 103.62948,
          labels: ["priority", "check"],
          category: "attraction",
          icon: "🎆",
          description: "Highlight utama Hari 1! Merayakan malam pergantian Tahun Baru di Legoland Malaysia dengan pertunjukan spektakuler 500 drone dan kembang api.",
          notes: "PENTING: 500 drone show dijadwalkan pukul 20.45 (bukan tengah malam) dan jadwal bisa berubah — cek lagi situs resmi Legoland & jam tutup taman. Pulang naik Grab ke Grand Medini sangat dekat (±5–10 menit).",
          food: {
            tip: "Makan malam di dalam area Legoland atau di Mall of Medini tepat di depan gerbang masuk Legoland (banyak restoran keluarga & halal).",
            searchQuery: "halal restaurant Mall of Medini Legoland Malaysia"
          },
          mapsQuery: "Legoland Malaysia Resort",
          photoQuery: "Legoland Malaysia Resort",
          wikiTitle: "Legoland Malaysia Resort",
          commonsQuery: "Legoland Malaysia",
          transportToNext: null
        }
      ]
    },

    {
      dayNumber: 2,
      id: "day-2",
      dateISO: "2027-01-01",
      shortDate: "Jum, 1 Jan",
      fullDate: "Jumat, 1 Januari 2027",
      title: "Johor → KL, Harry Potter",
      subtitle: "Bus ke Kuala Lumpur, Mak Kimbong, House of Spells & Wisata Malam",
      color: "#2563EB",
      colorSoft: "rgba(37, 99, 235, 0.14)",
      emoji: "⚡",
      cityFocusIndices: [1, 2, 3, 4, 5, 6, 7], // TBS -> KL spots
      cityFocusLabel: "🏙️ Detail Kuala Lumpur",
      gmapsRoutes: [
        {
          label: "🧭 Rute Kuala Lumpur Hari 2 di Google Maps",
          waypoints: [
            "Terminal Bersepadu Selatan Kuala Lumpur",
            "Riveria City 7 Jalan Tun Sambanthan Brickfields",
            "Merdeka 118 Kuala Lumpur",
            "Pavilion Kuala Lumpur",
            "The Waterfront Desa ParkCity",
            "Jalan Alor Kuala Lumpur"
          ]
        }
      ],
      notes: [
        "Kalau bus Mayang Sari terlambat karena macet libur Tahun Baru, jadwal Mak Kimbong dan House of Spells yang paling terdampak.",
        "Hotel 1–2 Jan: Meridin Sovo Apartments by STAY (+60177930388). Hotel KL 2–4 Jan: The Riv @ Riveria City by Guestonic, 7 Jalan Tun Sambanthan, Brickfields (2 malam).",
        "Event Harry Potter di Pavilion (dekorasi sampai 6 Jan, stamp hunting sampai 3 Jan) & Waterfront Desa ParkCity (sampai 3 Jan, lampu menyala mulai 19.00, gratis)."
      ],
      stops: [
        {
          id: "d2-s1",
          seq: 1,
          time: "07.00–08.00",
          duration: "1 jam",
          deadline: "Check-out maks 07.00 • Tiba di Larkin maks 07.40",
          title: "Grab ke Larkin Sentral (Titik Naik Bus)",
          placeName: "Larkin Sentral Bus Terminal",
          area: "Johor Bahru, Johor",
          lat: 1.4958,
          lng: 103.7427,
          labels: ["check"],
          category: "transport",
          icon: "🚌",
          description: "Check-out dari Grand Medini dan menuju terminal bus keberangkatan Mayang Sari ke Kuala Lumpur. Cek titik naik pasti di e-tiket (umumnya Larkin Sentral) dan tukar boarding pass di loket bila diperlukan.",
          notes: "Beri kelonggaran waktu minimal 20 menit sebelum keberangkatan bus pukul 08.00 untuk cari peron.",
          food: {
            tip: "Beli sarapan bungkus (roti, nasi lemak, kopi) di sekitar Larkin Sentral sebelum naik bus untuk dimakan saat perjalanan.",
            searchQuery: "sarapan makanan halal Larkin Sentral Johor Bahru"
          },
          mapsQuery: "Larkin Sentral Johor Bahru",
          photoQuery: "Larkin Sentral Bus Terminal Johor Bahru",
          wikiTitle: "Larkin Sentral",
          commonsQuery: "Larkin Sentral",
          transportToNext: {
            mode: "Bus Mayang Sari (Antarkota)",
            type: "bus",
            duration: "±4,5–5,5 jam (bisa lebih lama saat libur)",
            cost: "Mulai ±RM30 / catatan Rp210.000/org (cek lagi)",
            detail: "Perjalanan tol utara-selatan Johor → Kuala Lumpur menuju Terminal Bersepadu Selatan (TBS). Manfaatkan waktu untuk tidur & istirahat di bus."
          }
        },
        {
          id: "d2-s2",
          seq: 2,
          time: "08.00–13.30",
          duration: "5 jam 30 menit",
          deadline: "Perkiraan tiba di TBS: 13.30",
          title: "Tiba di Terminal Bersepadu Selatan (TBS)",
          placeName: "Terminal Bersepadu Selatan (TBS)",
          area: "Bandar Tasik Selatan, KL",
          lat: 3.0767,
          lng: 101.7103,
          labels: [],
          category: "transport",
          icon: "🚉",
          description: "Terminal bus utama terpadu di selatan Kuala Lumpur. Dari sini bisa langsung menuju hotel menggunakan Grab (paling praktis bawa koper) atau kereta KTM Komuter / KLIA Transit ke KL Sentral.",
          notes: "Tanggal 1 Januari adalah libur Tahun Baru; arus balik/wisata ke KL berpotensi macet. Jika bus terlambat, pantau waktu untuk slot Merdeka 118.",
          food: {
            tip: "Banyak gerai makanan cepat & minimarket di dalam gedung TBS jika lapar sebelum lanjut ke hotel.",
            searchQuery: "halal food Terminal Bersepadu Selatan Kuala Lumpur"
          },
          mapsQuery: "Terminal Bersepadu Selatan Kuala Lumpur",
          photoQuery: "Terminal Bersepadu Selatan Kuala Lumpur",
          wikiTitle: "Terminal Bersepadu Selatan",
          commonsQuery: "Terminal Bersepadu Selatan",
          transportToNext: {
            mode: "Grab / KTM Komuter",
            type: "drive",
            duration: "±20–30 menit",
            cost: "Cek tarif Grab atau KTM Komuter ke KL Sentral",
            detail: "Grab langsung ke lobi hotel (paling nyaman bawa koper), atau KTM Komuter Bandar Tasik Selatan → KL Sentral lalu jalan kaki ke hotel."
          }
        },
        {
          id: "d2-s3",
          seq: 3,
          time: "13.30–14.15",
          duration: "45 menit",
          deadline: "Batas keluar hotel: 14.20",
          title: "The Riv @ Riveria City — Check-in / Titip Koper",
          placeName: "The Riv @ Riveria City by Guestonic",
          area: "7 Jalan Tun Sambanthan, Brickfields, KL",
          lat: 3.12975,
          lng: 101.69013,
          labels: [],
          category: "hotel",
          icon: "🏨",
          description: "Persinggahan / titip koper menuju hotel KL (menginap di The Riv @ Riveria City tanggal 2–4 Januari, 2 malam; tanggal 1–2 Januari di Meridin Sovo Apartments by STAY).",
          notes: "Alamat: 7 Jalan Tun Sambanthan, Brickfields, KL. Sangat dekat dengan KL Sentral (bisa jalan kaki).",
          food: {
            tip: "Tahan makan besar dulu karena 30 menit lagi sudah jadwal makan siang di Mak Kimbong!",
            searchQuery: "halal restaurant Brickfields KL Sentral"
          },
          mapsQuery: "Riveria City 7 Jalan Tun Sambanthan Brickfields Kuala Lumpur",
          photoQuery: "Riveria City Brickfields Kuala Lumpur",
          wikiTitle: "Brickfields",
          commonsQuery: "Brickfields Kuala Lumpur",
          transportToNext: {
            mode: "Grab / LRT-MRT",
            type: "drive",
            duration: "±10–20 menit",
            cost: "Cek tarif Grab / RapidKL",
            detail: "Naik Grab langsung ke 118 Mall / Merdeka 118, atau LRT/MRT menuju Stasiun Merdeka (dekat pintu keluar ke precinct 118)."
          }
        },
        {
          id: "d2-s4",
          seq: 4,
          time: "14.45–15.30",
          duration: "45 menit",
          deadline: "Batas selesai makan: 15.30",
          title: "Mak Kimbong, Merdeka 118",
          placeName: "Mak Kimbong (Area Merdeka 118 / 118 Mall)",
          area: "Presint Merdeka 118, KL",
          lat: 3.14135,
          lng: 101.70035,
          labels: ["priority", "check"],
          category: "food",
          icon: "🍽️",
          description: "Makan besar masakan kampung & seafood bakar terkenal khas Malaysia (ikan bakar, sotong bakar, sambal kampung).",
          notes: "CEK LAGI: Pastikan lokasi gerai & jam operasional outlet Mak Kimbong di 118 Mall / Merdeka 118 pada 1 Januari (gerai flagship utamanya berada di Bandar Baru Bangi).",
          food: {
            tip: "Menu andalan: Ikan bakar, sotong bakar jumbo, daging salai, dan lauk kampung (halal). Jika antre/tutup, banyak opsi makan di food court 118 Mall / Chinatown di sebelahnya.",
            searchQuery: "Mak Kimbong Merdeka 118 Kuala Lumpur"
          },
          mapsQuery: "Merdeka 118 Kuala Lumpur",
          photoQuery: "Mak Kimbong Malaysia",
          wikiTitle: "Merdeka 118",
          commonsQuery: "Merdeka 118 Kuala Lumpur",
          transportToNext: {
            mode: "Jalan Kaki (di dalam kompleks)",
            type: "walk",
            duration: "±2–5 menit",
            cost: "Gratis",
            detail: "Berada di area kompleks yang sama — langsung menuju 118 Mall lantai LG (Mezzanine)."
          }
        },
        {
          id: "d2-s5",
          seq: 5,
          time: "15.30–16.30",
          duration: "1 jam",
          deadline: "Batas berangkat ke Pavilion: 16.30",
          title: "House of Spells, 118 Mall",
          placeName: "House of Spells — 118 Mall (LG M-02)",
          area: "Merdeka 118, Kuala Lumpur",
          lat: 3.14167,
          lng: 101.70056,
          labels: ["priority"],
          category: "attraction",
          icon: "🪄",
          description: "Toko merchandise resmi bertema Harry Potter & dunia fantasi pertama di Asia! Berlokasi di 118 Mall lantai Lower Ground Mezzanine (LG M-02). Wajib mampir untuk pecinta Wizarding World.",
          notes: "Cek lagi jam operasional khusus hari libur 1 Januari & siapkan budget suvenir/wand/jubah.",
          food: {
            tip: "Bisa beli minuman/snack ringan di 118 Mall sebelum lanjut naik MRT ke Bukit Bintang.",
            searchQuery: "cafe halal food 118 Mall Merdeka 118"
          },
          mapsQuery: "House of Spells 118 Mall Merdeka 118 Kuala Lumpur",
          photoQuery: "House of Spells 118 Mall Kuala Lumpur",
          wikiTitle: "Merdeka 118",
          commonsQuery: "Merdeka 118",
          transportToNext: {
            mode: "MRT Kajang Line / Grab",
            type: "train",
            duration: "±15–20 menit",
            cost: "±RM2–3 (MRT) atau Grab",
            detail: "Naik MRT dari Stasiun Merdeka → Stasiun Bukit Bintang (hanya 1 stasiun!), lalu jalan kaki ±5 menit ke Pavilion KL."
          }
        },
        {
          id: "d2-s6",
          seq: 6,
          time: "17.00–18.30",
          duration: "1 jam 30 menit",
          deadline: "Batas berangkat ke Desa ParkCity: 18.30",
          title: "Pavilion KL — Stamp Hunting Harry Potter",
          placeName: "Pavilion Kuala Lumpur",
          area: "Bukit Bintang, KL",
          lat: 3.1492,
          lng: 101.7135,
          labels: ["priority", "check"],
          category: "attraction",
          icon: "🏰",
          description: "Berburu stempel (stamp hunting) dan foto di dekorasi megah bertema Harry Potter di pusat perbelanjaan paling ikonik Bukit Bintang.",
          notes: "Catatan jadwal acara: Stamp hunting 18 Nov 2026 – 3 Jan 2027, dekorasi hingga 6 Jan. Cek lagi lokasi kartu stempel/booth di meja informasi (Concierge) saat tiba.",
          food: {
            tip: "Banyak pilihan camilan, kafe, hingga Food Republic di lantai bawah Pavilion KL untuk isi tenaga sebelum ke Desa ParkCity.",
            searchQuery: "halal food Pavilion Kuala Lumpur"
          },
          mapsQuery: "Pavilion Kuala Lumpur",
          photoQuery: "Pavilion Kuala Lumpur",
          wikiTitle: "Pavilion Kuala Lumpur",
          commonsQuery: "Pavilion Kuala Lumpur",
          transportToNext: {
            mode: "Grab",
            type: "drive",
            duration: "±25–35 menit",
            cost: "Cek tarif Grab",
            detail: "Pesan Grab dari titik drop-off Pavilion menuju The Waterfront @ Desa ParkCity. Jam 18.30 bisa agak macet di Bukit Bintang."
          }
        },
        {
          id: "d2-s7",
          seq: 7,
          time: "19.00–22.00",
          duration: "3 jam",
          deadline: "Lampu menyala 19.00 • Batas berangkat ke Alor: 22.00",
          title: "Waterfront Desa ParkCity — Lampu Harry Potter (Gratis)",
          placeName: "The Waterfront @ ParkCity",
          area: "Desa ParkCity, KL",
          lat: 3.18695,
          lng: 101.62773,
          labels: ["priority", "check"],
          category: "attraction",
          icon: "✨",
          description: "Nikmati suasana malam romantis penuh instalasi lampu bertema Harry Potter di tepi danau The Waterfront Desa ParkCity — GRATIS masuk!",
          notes: "Lampu mulai menyala 19.00, event berlangsung hingga 3 Jan 2027 (catatan: hari biasa 19.00–23.00; Sabtu & Minggu 19.30–22.00 — cek lagi jadwal salju/pertunjukan malam).",
          food: {
            tip: "Banyak restoran tepi danau di The Waterfront (Western, Jepang, Malaysia). Periksa tanda halal / pork-free karena area ini cukup beragam.",
            searchQuery: "halal restaurant The Waterfront Desa ParkCity"
          },
          mapsQuery: "The Waterfront @ ParkCity Kuala Lumpur",
          photoQuery: "The Waterfront Desa ParkCity Kuala Lumpur",
          wikiTitle: "Desa ParkCity",
          commonsQuery: "Desa ParkCity Kuala Lumpur",
          transportToNext: {
            mode: "Grab",
            type: "drive",
            duration: "±25–30 menit",
            cost: "Cek tarif Grab",
            detail: "Naik Grab kembali ke pusat kota Bukit Bintang menuju Jalan Alor."
          }
        },
        {
          id: "d2-s8",
          seq: 8,
          time: "22.30–23.30",
          duration: "1 jam",
          deadline: "Kembali ke hotel sebelum terlalu larut (besok berangkat 06.00!)",
          title: "Jalan Alor (Wisata Kuliner Malam)",
          placeName: "Jalan Alor Food Street",
          area: "Bukit Bintang, KL",
          lat: 3.1454,
          lng: 101.7082,
          labels: ["viral"],
          category: "food",
          icon: "🍢",
          description: "Koridor street food malam paling legendaris dan viral di Kuala Lumpur — penuh lampu lampion, aroma sate, seafood bakar, dessert Thailand, dan durian.",
          notes: "Pulang naik Grab ke The Riv @ Riveria City (±15–20 menit). Ingat besok Hari 3 bangun pagi pukul 06.00 untuk naik ETS ke Ipoh!",
          food: {
            tip: "Coba sate ayam/sapi, ikan bakar, mango sticky rice, atau es kelapa. Cari gerai berlabel Halal / Muslim-owned karena sebagian kios non-halal.",
            searchQuery: "halal food Jalan Alor Kuala Lumpur"
          },
          mapsQuery: "Jalan Alor Kuala Lumpur",
          photoQuery: "Jalan Alor Kuala Lumpur",
          wikiTitle: "Jalan Alor",
          commonsQuery: "Jalan Alor Kuala Lumpur",
          transportToNext: null
        }
      ]
    },

    {
      dayNumber: 3,
      id: "day-3",
      dateISO: "2027-01-02",
      shortDate: "Sab, 2 Jan",
      fullDate: "Sabtu, 2 Januari 2027",
      title: "PP Ipoh & KLCC",
      subtitle: "Kereta ETS ke Ipoh, Kellie's Castle, Tasik Cermin, Old Town & Petronas Malam",
      color: "#DC2626",
      colorSoft: "rgba(220, 38, 38, 0.14)",
      emoji: "🚆",
      cityFocusIndices: [1, 2, 3, 4, 5], // Ipoh spots (Stasiun Ipoh -> Iskandar Polo)
      cityFocusLabel: "🏙️ Detail Area Ipoh",
      gmapsRoutes: [
        {
          label: "🧭 Rute Wisata Ipoh di Google Maps",
          waypoints: [
            "Ipoh Railway Station",
            "Kellie's Castle Batu Gajah",
            "Tasik Cermin Ipoh",
            "Concubine Lane Ipoh Old Town",
            "Iskandar Polo Club Ipoh",
            "Ipoh Railway Station"
          ]
        },
        {
          label: "🌃 Rute Malam KLCC di Google Maps",
          waypoints: [
            "KL Sentral Kuala Lumpur",
            "KLCC Park Kuala Lumpur",
            "Petronas Twin Towers Kuala Lumpur"
          ]
        }
      ],
      notes: [
        "CEK LAGI JADWAL ETS 2027 di aplikasi KTMB (KITS): jam 07.00 & 18.00 belum pasti (di jadwal 2026: kereta pertama 07.20 tiba 09.42; sore 17.46 & 19.00). Pesan secepatnya!",
        "Kalau hanya dapat ETS pulang jam 17.46, LEWATI Iskandar Polo agar tidak ketinggalan kereta.",
        "Di Ipoh, sangat disarankan sewa mobil + sopir seharian agar tidak repot cari Grab di Batu Gajah (Kellie's Castle) & Tasik Cermin."
      ],
      stops: [
        {
          id: "d3-s1",
          seq: 1,
          time: "06.00–07.00",
          duration: "1 jam",
          deadline: "Keluar hotel maks 06.15 • Tiba peron ETS min 20 mnt sebelum berangkat",
          title: "Jalan Kaki ke KL Sentral",
          placeName: "Stasiun KL Sentral",
          area: "Brickfields, Kuala Lumpur",
          lat: 3.13430,
          lng: 101.68640,
          labels: [],
          category: "transport",
          icon: "🚶",
          description: "Jalan kaki santai dari The Riv @ Riveria City menuju stasiun utama KL Sentral (±8–10 menit). Siapkan e-tiket QR KTMB untuk gerbang keberangkatan ETS.",
          notes: "Periksa layar informasi peron (Gate A/B ETS) begitu tiba di hall utama KL Sentral.",
          food: {
            tip: "Beli roti, kopi, atau nasi lemak bungkus di minimarket/gerai KL Sentral untuk sarapan di dalam kereta ETS.",
            searchQuery: "breakfast cafe KL Sentral Kuala Lumpur"
          },
          mapsQuery: "KL Sentral Kuala Lumpur",
          photoQuery: "KL Sentral Kuala Lumpur",
          wikiTitle: "Kuala Lumpur Sentral",
          commonsQuery: "KL Sentral",
          transportToNext: {
            mode: "Kereta KTM ETS",
            type: "train",
            duration: "±2–2,5 jam (07.00–09.45)",
            cost: "Cek lagi tarif di aplikasi KTMB (KITS)",
            detail: "PRIORITAS! Kereta cepat ber-AC nyaman menuju Ipoh (jadwal 2027 cek lagi di KITS; tahun 2026 kereta pagi 07.20 tiba 09.42)."
          }
        },
        {
          id: "d3-s2",
          seq: 2,
          time: "09.45–10.15",
          duration: "30 menit (setelah ETS 07.00–09.45)",
          deadline: "Batas berangkat ke Kellie's Castle: 10.15",
          title: "ETS Tiba & Foto Ipoh Railway Station",
          placeName: "Stasiun Kereta Api Ipoh",
          area: "Ipoh, Perak",
          lat: 4.59722,
          lng: 101.07333,
          labels: ["priority", "check"],
          category: "attraction",
          icon: "🏛️",
          description: "Berfoto di depan bangunan kolonial putih megah bergaya Moorish-Indo-Saracenic yang dijuluki 'Taj Mahal-nya Ipoh', lengkap dengan taman air mancur di depannya.",
          notes: "Atur titik jemput mobil sewaan + sopir (atau Grab) di pelataran depan stasiun tepat pukul 10.15.",
          food: {
            tip: "Bisa beli minuman ringan di sekitar stasiun; makan siang besar nanti setelah Kellie's Castle atau di Ipoh Old Town.",
            searchQuery: "halal cafe near Ipoh Railway Station"
          },
          mapsQuery: "Ipoh Railway Station Perak",
          photoQuery: "Ipoh Railway Station Malaysia",
          wikiTitle: "Ipoh railway station",
          commonsQuery: "Ipoh Railway Station",
          transportToNext: {
            mode: "Sewa Mobil + Sopir (disarankan) / Grab",
            type: "drive",
            duration: "±25–30 menit",
            cost: "Cek lagi tarif sewa mobil seharian / Grab",
            detail: "Perjalanan ke arah selatan menuju Batu Gajah. Jika naik Grab, pertimbangkan minta sopir menunggu atau pesan pulang lebih awal."
          }
        },
        {
          id: "d3-s3",
          seq: 3,
          time: "10.45–12.30",
          duration: "1 jam 45 menit",
          deadline: "Batas berangkat ke Tasik Cermin: 12.30",
          title: "Kellie's Castle",
          placeName: "Kellie's Castle (Batu Gajah)",
          area: "Batu Gajah, Perak",
          lat: 4.47448,
          lng: 101.08776,
          labels: ["priority"],
          category: "attraction",
          icon: "🏰",
          description: "Kastil bersejarah abad ke-20 yang belum selesai dibangun oleh William Kellie-Smith. Arsitektur perpaduan Skotlandia, Moorish, dan India dengan lorong bata klasik dan rooftop yang sangat fotogenik.",
          notes: "Pakai sepatu nyaman, topi/payung (cukup terik siang hari). Harga tiket masuk: cek lagi tarif terbaru untuk wisatawan asing di loket.",
          food: {
            tip: "Ada kios minuman & jajanan ringan di area pintu masuk. Untuk makan siang lengkap, lanjut ke area Gunung Rapat / Ipoh.",
            searchQuery: "halal restaurant near Kellie's Castle Batu Gajah"
          },
          mapsQuery: "Kellie's Castle Batu Gajah Perak",
          photoQuery: "Kellie's Castle Malaysia",
          wikiTitle: "Kellie's Castle",
          commonsQuery: "Kellie's Castle",
          transportToNext: {
            mode: "Mobil Sewaan / Grab",
            type: "drive",
            duration: "±20–25 menit",
            cost: "Termasuk charter / cek tarif Grab",
            detail: "Kembali ke arah Ipoh menuju area perbukitan kapur Gunung Rapat (Tasik Cermin)."
          }
        },
        {
          id: "d3-s4",
          seq: 4,
          time: "13.00–14.45",
          duration: "1 jam 45 menit",
          deadline: "Batas berangkat ke Ipoh Old Town: 14.45",
          title: "Tasik Cermin Ipoh",
          placeName: "Tasik Cermin (Mirror Lake)",
          area: "Gunung Rapat, Ipoh",
          lat: 4.55895,
          lng: 101.12044,
          labels: ["viral", "check"],
          category: "attraction",
          icon: "🏞️",
          description: "Danau tersembunyi berair tenang seperti cermin yang dikelilingi tebing batu kapur tinggi — diakses melewati terowongan batu yang dramatis!",
          notes: "CEK LAGI jam buka, tiket masuk, dan antrean (hari Sabtu libur panjang bisa ramai). Bila waktu mulai mepet, sesuaikan durasi agar Ipoh Old Town tidak terpotong.",
          food: {
            tip: "Bisa makan siang cepat di restoran halal area Gunung Rapat saat keluar dari Tasik Cermin, atau lanjut makan besar di Ipoh Old Town (15 menit).",
            searchQuery: "halal restaurant near Tasik Cermin Gunung Rapat Ipoh"
          },
          mapsQuery: "Tasik Cermin Ipoh Perak",
          photoQuery: "Tasik Cermin Ipoh",
          wikiTitle: null,
          commonsQuery: "Tasik Cermin Ipoh",
          transportToNext: {
            mode: "Mobil Sewaan / Grab",
            type: "drive",
            duration: "±15–20 menit",
            cost: "Termasuk charter / cek tarif Grab",
            detail: "Menuju pusat kota lama Ipoh (Concubine Lane & kawasan heritage)."
          }
        },
        {
          id: "d3-s5",
          seq: 5,
          time: "15.00–17.15",
          duration: "2 jam 15 menit",
          deadline: "Batas berangkat: 17.15 (atau langsung ke stasiun bila ETS 17.46!)",
          title: "Ipoh Old Town (Concubine Lane & Heritage)",
          placeName: "Ipoh Old Town / Concubine Lane",
          area: "Ipoh, Perak",
          lat: 4.5957,
          lng: 101.0822,
          labels: ["priority"],
          category: "attraction",
          icon: "☕",
          description: "Jalan kaki menyusuri Concubine Lane (Lorong Panglima), mural terkenal Ernest Zacharevic, deretan ruko kolonial penuh warna, dan kafe legendaris Ipoh.",
          notes: "Area ini sangat dekat dengan Stasiun Ipoh (hanya ±5 menit berkendara / 12 menit jalan kaki).",
          food: {
            tip: "Wajib coba Ipoh White Coffee, tau fu fah, dim sum halal (seperti Greentown Dimsum / Canning Dim Sum), atau Nasi Ganja Ipoh (Kedai Kopi Yong Suan — cek jam buka & status halal sesuai preferensi).",
            searchQuery: "halal cafe white coffee Ipoh Old Town Concubine Lane"
          },
          mapsQuery: "Concubine Lane Ipoh Old Town",
          photoQuery: "Ipoh Old Town Concubine Lane",
          wikiTitle: "Ipoh",
          commonsQuery: "Concubine Lane Ipoh",
          transportToNext: {
            mode: "Grab / Mobil",
            type: "drive",
            duration: "±10 menit",
            cost: "Cek tarif Grab",
            detail: "Menuju Iskandar Polo Club (hanya jika tiket ETS pulang pukul 18.00/19.00; LEWATI bila kereta jam 17.46)."
          }
        },
        {
          id: "d3-s6",
          seq: 6,
          time: "17.15–17.40",
          duration: "25 menit",
          deadline: "WAJIB berangkat ke stasiun maks 17.40!",
          title: "Iskandar Polo Club (Foto Singkat)",
          placeName: "Iskandar Polo Club",
          area: "Ipoh, Perak",
          lat: 4.58751,
          lng: 101.15011,
          labels: ["check"],
          category: "attraction",
          icon: "🐎",
          description: "Singgah foto singkat di kawasan klub polo bersejarah Ipoh yang berlatar lapangan hijau dan perbukitan kapur.",
          notes: "CEK LAGI akses masuk umum sebelum ke sini. Jika tiket ETS pulang adalah 17.46 (bukan 18.00/19.00), LEWATI titik ini demi keamanan jadwal kereta.",
          food: {
            tip: "Segera menuju Stasiun Ipoh setelah foto singkat; beli camilan di stasiun untuk di kereta.",
            searchQuery: "halal food near Ipoh Railway Station"
          },
          mapsQuery: "Iskandar Polo Club Ipoh Perak",
          photoQuery: "Iskandar Polo Club Ipoh",
          wikiTitle: null,
          commonsQuery: "Ipoh Perak Padang Polo",
          transportToNext: {
            mode: "Grab → Stasiun Ipoh → ETS ke KL Sentral",
            type: "train",
            duration: "Grab ±15 mnt + ETS 18.00–20.45 (±2 jam 45 mnt)",
            cost: "Cek lagi tarif ETS di aplikasi KTMB",
            detail: "Naik kereta ETS pulang dari Stasiun Ipoh menuju KL Sentral (istirahat di kereta). Setiba di KL Sentral, lanjut LRT Kelana Jaya ke Stasiun KLCC (±15 mnt)."
          }
        },
        {
          id: "d3-s7",
          seq: 7,
          time: "21.15–21.50",
          duration: "35 menit (setelah ETS 18.00–20.45)",
          deadline: "Lanjut ke pelataran Petronas 21.50",
          title: "KLCC Park (Malam)",
          placeName: "KLCC Park",
          area: "KLCC, Kuala Lumpur",
          lat: 3.15550,
          lng: 101.71300,
          labels: ["viral"],
          category: "attraction",
          icon: "🌳",
          description: "Taman kota hijau ikonik di jantung Kuala Lumpur dengan pemandangan air mancur Lake Symphony dan siluet Menara Kembar Petronas di malam hari (gratis).",
          notes: "Dari KL Sentral naik LRT Kelana Jaya (5 stasiun langsung ke KLCC). Pertunjukan air mancur Lake Symphony biasanya berlangsung hingga pukul 22.00 (cek lagi jam terbaru).",
          food: {
            tip: "Jika belum makan malam, segera ke Food Court / restoran di Suria KLCC sebelum kebanyakan toko tutup pukul 22.00.",
            searchQuery: "halal restaurant Suria KLCC Kuala Lumpur"
          },
          mapsQuery: "KLCC Park Kuala Lumpur",
          photoQuery: "KLCC Park Kuala Lumpur",
          wikiTitle: "KLCC Park",
          commonsQuery: "KLCC Park Kuala Lumpur",
          transportToNext: {
            mode: "Jalan Kaki",
            type: "walk",
            duration: "±3–5 menit",
            cost: "Gratis",
            detail: "Jalan kaki melintasi Suria KLCC ke pelataran depan Menara Kembar Petronas."
          }
        },
        {
          id: "d3-s8",
          seq: 8,
          time: "21.50–23.00",
          duration: "1 jam 10 menit",
          deadline: "Cek kereta LRT terakhir (±23.30) atau pulang pakai Grab",
          title: "Petronas Twin Towers (Foto Malam)",
          placeName: "Menara Kembar Petronas",
          area: "KLCC, Kuala Lumpur",
          lat: 3.15797,
          lng: 101.71176,
          labels: ["viral"],
          category: "attraction",
          icon: "🏙️",
          description: "Foto ikonik di bawah kilauan lampu Menara Kembar Petronas pada malam hari. Area pelataran luar gratis diakses; spot foto populer ada di air mancur depan & Public Bank crossing.",
          notes: "Pulang ke The Riv @ Riveria City naik LRT Kelana Jaya (KLCC → KL Sentral) lalu jalan kaki, atau naik Grab (±15–20 menit).",
          food: {
            tip: "Makan malam larut di sekitar Jalan P. Ramlee / Nasi Kandar Pelita KLCC (buka larut malam/24 jam — cek lagi) atau dekat Brickfields.",
            searchQuery: "halal late night food near Petronas Twin Towers KLCC"
          },
          mapsQuery: "Petronas Twin Towers Kuala Lumpur",
          photoQuery: "Petronas Twin Towers night Kuala Lumpur",
          wikiTitle: "Petronas Towers",
          commonsQuery: "Petronas Twin Towers night",
          transportToNext: null
        }
      ]
    },

    {
      dayNumber: 4,
      id: "day-4",
      dateISO: "2027-01-03",
      shortDate: "Min, 3 Jan",
      fullDate: "Minggu, 3 Januari 2027",
      title: "Colmar & Genting",
      subtitle: "Desa Prancis Bukit Tinggi, SkyWorlds, Awana SkyWay & TRX Malam",
      color: "#059669",
      colorSoft: "rgba(5, 150, 105, 0.14)",
      emoji: "🎡",
      cityFocusIndices: [2, 3, 4, 5], // Genting Highlands spots
      cityFocusLabel: "🚠 Detail Genting Highlands",
      gmapsRoutes: [
        {
          label: "🧭 Rute Colmar → Genting → TRX di Google Maps",
          waypoints: [
            "Riveria City 7 Jalan Tun Sambanthan Brickfields",
            "Colmar Tropicale Bukit Tinggi",
            "Genting SkyWorlds Theme Park",
            "Chin Swee Caves Temple",
            "SkyAvenue Genting Highlands",
            "Genting Highlands Premium Outlets",
            "The Exchange TRX Kuala Lumpur"
          ]
        }
      ],
      notes: [
        "Hari Minggu libur panjang: antrean cable car Awana SkyWay dan jalur turun ke KL berpotensi padat.",
        "Sangat disarankan sewa mobil + sopir (mencari Grab dari Colmar Tropicale / Bukit Tinggi cukup sulit).",
        "Bawa jaket tipis & payung/jas hujan karena suhu Genting sejuk (±15–22°C) dan sering berkabut/hujan gerimis."
      ],
      stops: [
        {
          id: "d4-s1",
          seq: 1,
          time: "07.30–09.00",
          duration: "1 jam 30 menit",
          deadline: "WAJIB berangkat dari hotel pukul 07.30",
          title: "Berangkat Sewa Mobil ke Colmar Tropicale",
          placeName: "The Riv @ Riveria City (Titik Jemput)",
          area: "Brickfields, KL",
          lat: 3.12975,
          lng: 101.69013,
          labels: [],
          category: "transport",
          icon: "🚗",
          description: "Berangkat pagi dari hotel menuju dataran tinggi Bukit Tinggi, Pahang menggunakan mobil sewaan + sopir agar perjalanan tepat waktu dan bebas repot mencari transportasi di pegunungan.",
          notes: "Konfirmasi titik jemput sopir malam sebelumnya. Jangan lupa bawa jaket, powerbank, dan e-tiket Genting SkyWorlds.",
          food: {
            tip: "Sarapan cepat di hotel atau beli sarapan bungkus di Brickfields / KL Sentral sebelum berangkat jam 07.30.",
            searchQuery: "sarapan halal Brickfields KL Sentral"
          },
          mapsQuery: "Riveria City 7 Jalan Tun Sambanthan Brickfields Kuala Lumpur",
          photoQuery: "Brickfields Kuala Lumpur",
          wikiTitle: "Brickfields",
          commonsQuery: "Kuala Lumpur Sentral Brickfields",
          transportToNext: {
            mode: "Sewa Mobil + Sopir (Disarankan)",
            type: "drive",
            duration: "±1 jam 15 mnt – 1 jam 30 mnt",
            cost: "Cek lagi tarif charter mobil",
            detail: "Melalui Lebuhraya Karak menanjak menuju kawasan Berjaya Hills Resort, Bukit Tinggi."
          }
        },
        {
          id: "d4-s2",
          seq: 2,
          time: "09.00–10.15",
          duration: "1 jam 15 menit",
          deadline: "Batas berangkat ke Genting: 10.15",
          title: "Colmar Tropicale (Desa Prancis)",
          placeName: "Colmar Tropicale, Berjaya Hills",
          area: "Bukit Tinggi, Pahang",
          lat: 3.40029,
          lng: 101.83958,
          labels: ["priority", "check"],
          category: "attraction",
          icon: "🏘️",
          description: "Desa wisata bergaya abad pertengahan Colmar, Alsace (Prancis) di ketinggian 2.600 kaki dengan jalan batu, menara jam, jembatan kayu, dan bangunan warna-warni yang ikonik.",
          notes: "CEK LAGI jam buka gerbang wisata & tarif tiket masuk terbaru sebelum berangkat (umumnya buka sekitar 09.00/09.30). Jalan kaki santai eksplorasi desa & foto.",
          food: {
            tip: "Nikmati kopi hangat, croissant, atau pastry di La Boulangerie / kafe di sepanjang jalan utama Colmar Tropicale.",
            searchQuery: "cafe restaurant Colmar Tropicale Bukit Tinggi"
          },
          mapsQuery: "Colmar Tropicale Bukit Tinggi Pahang",
          photoQuery: "Colmar Tropicale Bukit Tinggi",
          wikiTitle: "Colmar Tropicale",
          commonsQuery: "Colmar Tropicale",
          transportToNext: {
            mode: "Mobil Sewaan",
            type: "drive",
            duration: "±50–60 menit (10.15–11.15)",
            cost: "Termasuk charter mobil",
            detail: "Perjalanan pegunungan dari Bukit Tinggi menuju puncak Resorts World Genting / SkyWorlds."
          }
        },
        {
          id: "d4-s3",
          seq: 3,
          time: "11.15–15.00",
          duration: "3 jam 45 menit",
          deadline: "Batas keluar taman: 15.00 (lanjut ke gondola Chin Swee)",
          title: "Genting SkyWorlds Theme Park",
          placeName: "Genting SkyWorlds Theme Park",
          area: "Genting Highlands, Pahang",
          lat: 3.4219,
          lng: 101.7945,
          labels: ["priority"],
          category: "attraction",
          icon: "🎢",
          description: "Taman bermain outdoor kelas dunia bertema film (Ice Age, Rio, Night at the Museum, Andromeda Base, dll.) di puncak sejuk Genting Highlands.",
          notes: "Beli tiket online lebih awal & unduh aplikasi Genting SkyWorlds untuk booking antrean Virtual Queue (VQ). Cek lagi jam buka & cuaca karena wahana outdoor bisa jeda sementara bila hujan deras.",
          food: {
            tip: "Makan siang di gerai restoran tematik dalam park (cek tanda halal/pork-free) atau bawa camilan ringan sesuai aturan taman.",
            searchQuery: "halal food Genting SkyWorlds SkyAvenue"
          },
          mapsQuery: "Genting SkyWorlds Theme Park",
          photoQuery: "Genting SkyWorlds Theme Park",
          wikiTitle: "Genting SkyWorlds",
          commonsQuery: "Genting SkyWorlds",
          transportToNext: {
            mode: "Jalan Kaki + Awana SkyWay (Cable Car)",
            type: "cablecar",
            duration: "±15 menit (termasuk antre)",
            cost: "±RM10 sekali jalan (cek lagi)",
            detail: "Naik kereta gantung Awana SkyWay dari Stasiun SkyAvenue lalu turun di Stasiun Chin Swee. SIMPAN TIKET/QR Anda untuk lanjut naik lagi!"
          }
        },
        {
          id: "d4-s4",
          seq: 4,
          time: "15.00–15.45",
          duration: "45 menit",
          deadline: "Batas naik gondola kembali ke SkyAvenue: 15.45",
          title: "Chin Swee Caves Temple (via Awana SkyWay)",
          placeName: "Chin Swee Caves Temple",
          area: "Genting Highlands, Pahang",
          lat: 3.41320,
          lng: 101.78837,
          labels: ["viral", "check"],
          category: "attraction",
          icon: "⛩️",
          description: "Kompleks kuil megah di lereng tebing berkabut pada ketinggian 1.400 meter dengan pagoda 9 tingkat, jembatan pandang, dan patung Buddha raksasa. Masuk area kuil gratis.",
          notes: "Gunakan eskalator dari stasiun gondola menuju teras kuil. Simpan baik-baik tiket/QR Awana SkyWay agar tidak perlu beli baru saat melanjutkan perjalanan.",
          food: {
            tip: "Ada kafe/gerai minuman hangat kecil di stasiun Chin Swee; makan sore lebih lengkap nanti di SkyAvenue.",
            searchQuery: "cafe restaurant near Chin Swee Temple Genting"
          },
          mapsQuery: "Chin Swee Caves Temple Genting Highlands",
          photoQuery: "Chin Swee Caves Temple Genting",
          wikiTitle: "Chin Swee Caves Temple",
          commonsQuery: "Chin Swee Caves Temple",
          transportToNext: {
            mode: "Awana SkyWay (Cable Car)",
            type: "cablecar",
            duration: "±10–15 menit",
            cost: "Pakai tiket/QR transit (cek ketentuan)",
            detail: "Naik kembali kereta gantung menuju puncak Stasiun SkyAvenue."
          }
        },
        {
          id: "d4-s5",
          seq: 5,
          time: "16.00–17.00",
          duration: "1 jam",
          deadline: "Batas menuju gondola turun ke Awana: 17.00",
          title: "SkyAvenue Mall",
          placeName: "SkyAvenue, Resorts World Genting",
          area: "Genting Highlands, Pahang",
          lat: 3.4239,
          lng: 101.7932,
          labels: [],
          category: "attraction",
          icon: "🛍️",
          description: "Mal modern di puncak Genting dengan layar LED raksasa SkySymphony, pertunjukan bola kinetik, tempat ngopi sejuk, dan ribuan pilihan belanja serta kuliner.",
          notes: "Istirahat kaki, hangatkan badan dengan kopi/teh, lalu siapkan diri turun menggunakan Awana SkyWay pukul 17.00.",
          food: {
            tip: "Pilihan makan sangat beragam: Malaysian Food Street (cek gerai halal), restoran cepat saji halal, kafe kopi, dan dessert.",
            searchQuery: "halal restaurant SkyAvenue Genting Highlands"
          },
          mapsQuery: "SkyAvenue Genting Highlands",
          photoQuery: "SkyAvenue Genting Highlands",
          wikiTitle: "Genting Highlands",
          commonsQuery: "SkyAvenue Genting",
          transportToNext: {
            mode: "Awana SkyWay (Turun ke Stasiun Awana)",
            type: "cablecar",
            duration: "±15 menit",
            cost: "±RM10 sekali jalan (cek lagi)",
            detail: "Turun dengan kereta gantung ke Stasiun Awana yang terhubung langsung dengan Genting Premium Outlets."
          }
        },
        {
          id: "d4-s6",
          seq: 6,
          time: "17.15–18.15",
          duration: "1 jam",
          deadline: "WAJIB berangkat turun ke KL pukul 18.15",
          title: "Genting Highlands Premium Outlets (GPO)",
          placeName: "Genting Highlands Premium Outlets",
          area: "Stasiun Awana, Genting",
          lat: 3.4031,
          lng: 101.7830,
          labels: [],
          category: "attraction",
          icon: "🏷️",
          description: "Pusat belanja factory outlet terbuka berhawa dingin dengan deretan merek internasional dan olahraga berdiskon.",
          notes: "Atur titik jemput mobil sewaan di area drop-off GPO pukul 18.15. Bila tidak sewa mobil, alternatifnya Grab atau bus Genting Express ke KL Sentral (antrean Minggu sore bisa panjang).",
          food: {
            tip: "Food court GPO & gerai kopi/kudapan tersedia tepat di tengah mal terbuka untuk ganjal perut sebelum perjalanan turun 2 jam.",
            searchQuery: "halal food Genting Highlands Premium Outlets"
          },
          mapsQuery: "Genting Highlands Premium Outlets",
          photoQuery: "Genting Highlands Premium Outlets",
          wikiTitle: null,
          commonsQuery: "Genting Highlands Premium Outlets",
          transportToNext: {
            mode: "Mobil Sewaan / Grab / Bus Genting Express",
            type: "drive",
            duration: "±1,5–2 jam (18.15–20.15)",
            cost: "Termasuk charter / cek tarif bus/Grab",
            detail: "Perjalanan turun dari Genting kembali ke Kuala Lumpur (bisa macet Minggu malam)."
          }
        },
        {
          id: "d4-s7",
          seq: 7,
          time: "20.30–22.30",
          duration: "2 jam",
          deadline: "Toko mal umumnya tutup 22.00 • TRX City Park tetap estetik malam",
          title: "The Exchange TRX (Malam)",
          placeName: "The Exchange TRX",
          area: "Tun Razak Exchange, KL",
          lat: 3.14264,
          lng: 101.71795,
          labels: ["viral"],
          category: "attraction",
          icon: "🌃",
          description: "Destinasi gaya hidup paling hits di Kuala Lumpur — lengkap dengan Apple Store pertama Malaysia dan taman atap raksasa TRX City Park yang sangat indah di malam hari.",
          notes: "Bisa langsung diantar sopir ke TRX, atau naik MRT langsung turun Stasiun Tun Razak Exchange (TRX). Pulang ke The Riv naik Grab atau MRT/LRT.",
          food: {
            tip: "Makan malam di Food Exchange / Dining Terrace TRX (banyak pilihan halal, Jepang, Melayu modern, hingga kafe estetik).",
            searchQuery: "halal restaurant The Exchange TRX Kuala Lumpur"
          },
          mapsQuery: "The Exchange TRX Kuala Lumpur",
          photoQuery: "The Exchange TRX Kuala Lumpur",
          wikiTitle: "The Exchange TRX",
          commonsQuery: "The Exchange TRX Kuala Lumpur",
          transportToNext: null
        }
      ]
    },

    {
      dayNumber: 5,
      id: "day-5",
      dateISO: "2027-01-04",
      shortDate: "Sen, 4 Jan",
      fullDate: "Senin, 4 Januari 2027",
      title: "KL Lama → Johor",
      subtitle: "Batu Caves, Chow Kit, Heritage Walk Chinatown–Merdeka & ETS ke Johor",
      color: "#7C3AED",
      colorSoft: "rgba(124, 58, 237, 0.14)",
      emoji: "🕌",
      cityFocusIndices: [0, 1, 2, 3, 4, 5, 6, 7, 8], // KL city spots (Batu Caves -> Chinatown 1974)
      cityFocusLabel: "🏙️ Detail Kuala Lumpur",
      gmapsRoutes: [
        {
          label: "🧭 Rute Bagian 1 (KL Lama) di Google Maps",
          waypoints: [
            "Batu Caves Selangor",
            "Pasar Raja Bot Chow Kit Kuala Lumpur",
            "Ho Kow Hainam Kopitiam Kuala Lumpur",
            "Kwai Chai Hong Kuala Lumpur",
            "Petaling Street Kuala Lumpur",
            "Sri Maha Mariamman Temple Kuala Lumpur",
            "Central Market Kuala Lumpur",
            "Dataran Merdeka Kuala Lumpur",
            "Chinatown 1974 Jalan Petaling Kuala Lumpur"
          ]
        },
        {
          label: "🧭 Rute Bagian 2 (Johor Malam) di Google Maps",
          waypoints: [
            "JB Sentral Johor Bahru",
            "Grand Medini Iskandar Puteri",
            "Puteri Harbour Iskandar Puteri"
          ]
        }
      ],
      notes: [
        "PENTING: Tidak ada kereta ETS jam 15.30 seperti draf lama! Saran terbaik: ambil ETS 17.20 dari KL Sentral (tiba JB Sentral 21.45), sehingga check-in Grand Medini & Puteri Harbour mundur ±1 jam.",
        "Alternatif: kalau pilih ETS 15.15 dari Stasiun Kuala Lumpur (tiba 19.45), LEWATI Chinatown 1974 agar tidak tertinggal kereta.",
        "Check-out & titip koper di The Riv @ Riveria City pagi pukul 06.30 sebelum naik KTM Komuter ke Batu Caves."
      ],
      stops: [
        {
          id: "d5-s1",
          seq: 1,
          time: "06.30–08.45",
          duration: "2 jam 15 menit (termasuk PP Komuter)",
          deadline: "Check-out & titip koper 06.30 • Batas meninggalkan Batu Caves: 08.45",
          title: "Batu Caves (Check-out & Titip Koper dulu)",
          placeName: "Batu Caves",
          area: "Gombak, Selangor",
          lat: 3.2374,
          lng: 101.6839,
          labels: ["viral"],
          category: "attraction",
          icon: "🌈",
          description: "Check-out & titip koper di The Riv @ Riveria City, jalan kaki ke KL Sentral lalu naik KTM Komuter langsung ke Stasiun Batu Caves (~30 mnt). Saksikan patung emas Dewa Murugan setinggi 43 m dan 272 anak tangga pelangi yang ikonik.",
          notes: "Masuk area tangga & gua utama gratis. Pakai pakaian sopan yang menutupi bahu dan lutut (kain sarung disewakan di pintu bila perlu). Hati-hati dengan monyet di tangga — simpan makanan dalam tas.",
          food: {
            tip: "Coba air kelapa segar atau sarapan ringan roti canai / teh tarik di kedai sekitar pelataran Batu Caves.",
            searchQuery: "halal breakfast teh tarik Batu Caves Selangor"
          },
          mapsQuery: "Batu Caves Selangor Malaysia",
          photoQuery: "Batu Caves Malaysia",
          wikiTitle: "Batu Caves",
          commonsQuery: "Batu Caves",
          transportToNext: {
            mode: "Grab",
            type: "drive",
            duration: "±20–25 menit",
            cost: "Cek tarif Grab",
            detail: "Naik Grab langsung dari Batu Caves ke Pasar Chow Kit agar lebih cepat dibanding menunggu jadwal Komuter."
          }
        },
        {
          id: "d5-s2",
          seq: 2,
          time: "09.15–10.00",
          duration: "45 menit",
          deadline: "Batas berangkat ke Ho Kow: 10.00",
          title: "Pasar Chow Kit (Pasar Raja Bot)",
          placeName: "Pasar Chow Kit (Pasar Raja Bot)",
          area: "Chow Kit, Kuala Lumpur",
          lat: 3.1645,
          lng: 101.6993,
          labels: ["priority"],
          category: "attraction",
          icon: "🥭",
          description: "Pasar tradisional terbesar dan paling otentik di pusat Kuala Lumpur — penuh buah tropis lokal, bumbu rempah, jajanan pasar Melayu, dan kehidupan warga setempat.",
          notes: "Simpan tas di depan badan di lorong pasar yang ramai; bawa uang tunai Ringgit pecahan kecil untuk jajan.",
          food: {
            tip: "Cicipi kuih-muih tradisional Melayu, buah potong segar (mangga, jambu, durian musiman), atau teh tarik di sekitar pasar.",
            searchQuery: "halal food kuih Pasar Chow Kit Kuala Lumpur"
          },
          mapsQuery: "Pasar Raja Bot Chow Kit Kuala Lumpur",
          photoQuery: "Chow Kit Market Kuala Lumpur",
          wikiTitle: "Chow Kit",
          commonsQuery: "Chow Kit Market Kuala Lumpur",
          transportToNext: {
            mode: "Grab",
            type: "drive",
            duration: "±10–15 menit",
            cost: "Cek tarif Grab",
            detail: "Menuju Jalan Balai Polis, Chinatown KL (tepat di depan Ho Kow Hainam Kopitiam)."
          }
        },
        {
          id: "d5-s3",
          seq: 3,
          time: "10.15–10.40",
          duration: "25 menit",
          deadline: "Ambil nomor antre begitu tiba • Batas lanjut 10.40",
          title: "Ho Kow Hainam Kopitiam",
          placeName: "Ho Kow Hainam Kopitiam",
          area: "1 Jalan Balai Polis, Chinatown KL",
          lat: 3.14115,
          lng: 101.69720,
          labels: ["check"],
          category: "food",
          icon: "🥪",
          description: "Kopitiam legendaris bergaya klasik Hainan (pork-free) yang terkenal dengan roti bakar kaya butter, kopi kaw, telur setengah matang, nasi lemak, dan dim sum kukus.",
          notes: "Bisa antre cukup panjang! Cek estimasi tunggu di pintu; jika antrean terlalu lama, pesan takeaway atau ganti ke kopitiam sekitar Petaling Street agar jadwal tetap aman.",
          food: {
            tip: "Menu wajib: Kaya Butter Toast, Hainanese Coffee / Cham, Half-Boiled Eggs, dan Nasi Lemak (pork-free — cek lagi sertifikasi sesuai preferensi).",
            searchQuery: "Ho Kow Hainam Kopitiam Chinatown Kuala Lumpur"
          },
          mapsQuery: "Ho Kow Hainam Kopitiam Kuala Lumpur",
          photoQuery: "Ho Kow Hainam Kopitiam Kuala Lumpur",
          wikiTitle: null,
          commonsQuery: "Petaling Street kopitiam Kuala Lumpur",
          transportToNext: {
            mode: "Jalan Kaki (Heritage Walk)",
            type: "walk",
            duration: "±1 menit",
            cost: "Gratis",
            detail: "Lorong Kwai Chai Hong berada tepat di sebelah Ho Kow Hainam Kopitiam!"
          }
        },
        {
          id: "d5-s4",
          seq: 4,
          time: "10.40–11.00",
          duration: "20 menit",
          deadline: "Lanjut Petaling Street 11.00",
          title: "Kwai Chai Hong",
          placeName: "Kwai Chai Hong",
          area: "Lorong Panggung, Chinatown KL",
          lat: 3.14160,
          lng: 101.69768,
          labels: ["viral"],
          category: "attraction",
          icon: "🎨",
          description: "Gang warisan Chinatown yang direstorasi cantik dengan jembatan merah ikonik, mural 3D interaktif kehidupan 1960-an, dan deretan kafe kekinian (masuk gratis).",
          notes: "Datang di pagi menjelang siang pencahayaan sangat bagus untuk foto mural.",
          food: {
            tip: "Banyak kafe artisan & gelato di sekeliling lorong Kwai Chai Hong (termasuk Niko Neko Matcha bila sempat).",
            searchQuery: "halal cafe near Kwai Chai Hong Kuala Lumpur"
          },
          mapsQuery: "Kwai Chai Hong Kuala Lumpur",
          photoQuery: "Kwai Chai Hong Kuala Lumpur",
          wikiTitle: null,
          commonsQuery: "Kwai Chai Hong Kuala Lumpur",
          transportToNext: {
            mode: "Jalan Kaki",
            type: "walk",
            duration: "±2 menit",
            cost: "Gratis",
            detail: "Jalan kaki singkat ke koridor utama Petaling Street."
          }
        },
        {
          id: "d5-s5",
          seq: 5,
          time: "11.00–11.20",
          duration: "20 menit",
          deadline: "Lanjut ke Kuil Sri Maha Mariamman 11.20",
          title: "Petaling Street",
          placeName: "Petaling Street Market",
          area: "Chinatown, KL",
          lat: 3.14150,
          lng: 101.69700,
          labels: ["viral"],
          category: "attraction",
          icon: "🏮",
          description: "Jantung Chinatown Kuala Lumpur dengan gerbang tradisional merah, kios suvenir, dan berbagai jajanan legendaris Malaysia.",
          notes: "Bila belanja suvenir di kios kaki lima, jangan ragu menawar dengan sopan.",
          food: {
            tip: "Jajanan populer sekitar sini: minuman mata kucing (longan), apam balik, dan mochi kacang (muah chee).",
            searchQuery: "halal street food Petaling Street Kuala Lumpur"
          },
          mapsQuery: "Petaling Street Kuala Lumpur",
          photoQuery: "Petaling Street Kuala Lumpur",
          wikiTitle: "Petaling Street",
          commonsQuery: "Petaling Street Kuala Lumpur",
          transportToNext: {
            mode: "Jalan Kaki",
            type: "walk",
            duration: "±3 menit",
            cost: "Gratis",
            detail: "Jalan kaki ke arah utara menyusuri Jalan Tun H S Lee menuju kuil Hindu tertua KL."
          }
        },
        {
          id: "d5-s6",
          seq: 6,
          time: "11.20–11.35",
          duration: "15 menit",
          deadline: "Lanjut Central Market 11.35",
          title: "Sri Maha Mariamman Temple",
          placeName: "Sri Maha Mariamman Temple",
          area: "Jalan Tun H S Lee, KL",
          lat: 3.14337,
          lng: 101.69645,
          labels: ["viral"],
          category: "attraction",
          icon: "🛕",
          description: "Kuil Hindu tertua di Kuala Lumpur (berdiri 1873) yang memukau lewat menara gerbang Raja Gopuram penuh ukiran dewa-dewi berwarna cerah.",
          notes: "Foto fasad dari luar gratis; bila masuk ke dalam, lepas alas kaki di konter penitipan dan jaga ketenangan.",
          food: {
            tip: "Lanjut 4 menit jalan kaki ke Central Market / Kasturi Walk untuk jajan dingin.",
            searchQuery: "halal food near Sri Maha Mariamman Temple KL"
          },
          mapsQuery: "Sri Maha Mariamman Temple Kuala Lumpur",
          photoQuery: "Sri Maha Mariamman Temple Kuala Lumpur",
          wikiTitle: "Sri Maha Mariamman Temple, Kuala Lumpur",
          commonsQuery: "Sri Maha Mariamman Temple Kuala Lumpur",
          transportToNext: {
            mode: "Jalan Kaki",
            type: "walk",
            duration: "±4 menit",
            cost: "Gratis",
            detail: "Jalan kaki menuju gedung biru pastel Central Market & area Pasar Seni."
          }
        },
        {
          id: "d5-s7",
          seq: 7,
          time: "11.35–12.20",
          duration: "45 menit (Central Market 25 mnt + Pasar Seni 20 mnt)",
          deadline: "Batas jalan ke Dataran Merdeka: 12.20",
          title: "Central Market & Pasar Seni Photo Spots",
          placeName: "Central Market (Pasar Seni)",
          area: "Jalan Hang Kasturi, KL",
          lat: 3.14572,
          lng: 101.69546,
          labels: ["viral"],
          category: "attraction",
          icon: "🛍️",
          description: "Gedung cagar budaya Art Deco (1937) pusat suvenir, batik, dan kerajinan tangan Malaysia, lengkap dengan koridor Kasturi Walk dan spot foto estetis sekitar Pasar Seni & River of Life.",
          notes: "Tempat terbaik & ber-AC untuk beli oleh-oleh khas Malaysia (magnet kulkas, cokelat, batik, gantungan kunci).",
          food: {
            tip: "Ada food court halal di lantai atas Central Market, es cendol di Kasturi Walk, dan restoran Melayu klasik (Precious Old China — cek status halal).",
            searchQuery: "halal food Central Market Pasar Seni Kuala Lumpur"
          },
          mapsQuery: "Central Market Kuala Lumpur",
          photoQuery: "Central Market Pasar Seni Kuala Lumpur",
          wikiTitle: "Central Market, Kuala Lumpur",
          commonsQuery: "Central Market Kuala Lumpur",
          transportToNext: {
            mode: "Jalan Kaki",
            type: "walk",
            duration: "±5 menit",
            cost: "Gratis",
            detail: "Menyusuri tepi Sungai Klang (River of Life) langsung ke Dataran Merdeka."
          }
        },
        {
          id: "d5-s8",
          seq: 8,
          time: "12.25–13.05",
          duration: "40 menit (Dataran 20 mnt + Sultan Abdul Samad 20 mnt)",
          deadline: "Batas berangkat ke Chinatown 1974: 13.05",
          title: "Dataran Merdeka & Gedung Sultan Abdul Samad",
          placeName: "Dataran Merdeka & Sultan Abdul Samad",
          area: "Jalan Raja, Kuala Lumpur",
          lat: 3.1486,
          lng: 101.6942,
          labels: ["viral"],
          category: "attraction",
          icon: "🏛️",
          description: "Lapangan bersejarah tempat proklamasi kemerdekaan Malaysia 1957, berhadapan langsung dengan Gedung Sultan Abdul Samad (1897) yang ikonik berkubah tembaga & menara jam Moorish.",
          notes: "Siang hari cukup terik — bawa payung/kacamata hitam. Gratis berfoto di seluruh kawasan lapangan.",
          food: {
            tip: "Simpan ruang untuk makan siang / kopi di Chinatown 1974 atau di mal Nu Sentral sebelum naik ETS.",
            searchQuery: "halal restaurant near Dataran Merdeka Kuala Lumpur"
          },
          mapsQuery: "Sultan Abdul Samad Building Dataran Merdeka Kuala Lumpur",
          photoQuery: "Sultan Abdul Samad Building Dataran Merdeka",
          wikiTitle: "Sultan Abdul Samad Building",
          commonsQuery: "Sultan Abdul Samad Building",
          transportToNext: {
            mode: "Grab / Jalan Kaki",
            type: "walk",
            duration: "±10 menit jalan kaki / 5 mnt Grab",
            cost: "Gratis / Grab",
            detail: "Menuju Jalan Petaling No. 144–148 untuk spot foto rooftop Chinatown 1974."
          }
        },
        {
          id: "d5-s9",
          seq: 9,
          time: "13.15–14.00",
          duration: "45 menit",
          deadline: "Batas berangkat ambil koper: 14.00 (LEWATI bila pilih ETS 15.15)",
          title: "Chinatown 1974 x Merdeka 118",
          placeName: "Chinatown 1974 (144–148 Jalan Petaling)",
          area: "Chinatown, Kuala Lumpur",
          lat: 3.1465,
          lng: 101.6980,
          labels: ["viral"],
          category: "attraction",
          icon: "📸",
          description: "Gedung retro heritage 8 lantai di Jalan Petaling dengan kafe, galeri nostalgia, dan spot foto rooftop viral yang membingkai Menara Merdeka 118 secara megah.",
          notes: "Jika naik ETS 17.20 dari KL Sentral, waktu Anda sangat lega di sini. Namun jika mengambil opsi ETS 15.15 dari Stasiun Kuala Lumpur, lewati tempat ini.",
          food: {
            tip: "Tersedia kopitiam & kafe di dalam gedung Chinatown 1974 untuk makan siang ringan sambil ngadem.",
            searchQuery: "Chinatown 1974 Jalan Petaling Kuala Lumpur"
          },
          mapsQuery: "Chinatown 1974 144 Jalan Petaling Kuala Lumpur",
          photoQuery: "Chinatown 1974 Merdeka 118 Kuala Lumpur",
          wikiTitle: null,
          commonsQuery: "Merdeka 118 Chinatown Kuala Lumpur",
          transportToNext: {
            mode: "Grab Ambil Koper → KL Sentral → Kereta ETS ke JB Sentral",
            type: "train",
            duration: "Ambil koper 14.00–15.15 + ETS 17.20–21.45 (±4 jam 25 mnt)",
            cost: "Grab + ETS (Gold ±RM73–81, Platinum ±RM96–109 — cek lagi)",
            detail: "Ambil koper di The Riv @ Riveria City, jalan kaki ke KL Sentral, makan sore di Nu Sentral, lalu naik ETS 17.20 menuju JB Sentral!"
          }
        },
        {
          id: "d5-s10",
          seq: 10,
          time: "17.20–21.45",
          duration: "4 jam 25 menit (Ambil koper & siap 14.00–17.00)",
          deadline: "WAJIB di peron ETS KL Sentral maks 16.55!",
          title: "ETS KL Sentral → JB Sentral",
          placeName: "KL Sentral → JB Sentral (Kereta ETS)",
          area: "Kuala Lumpur → Johor Bahru",
          lat: 1.46250,
          lng: 103.76472,
          labels: ["check"],
          category: "transport",
          icon: "🚆",
          description: "Perjalanan kereta cepat ETS menuju Johor Bahru (tiba di JB Sentral pukul 21.45). Jauh lebih nyaman dan bebas macet dibanding bus malam.",
          notes: "PENTING: Tidak ada kereta jam 15.30! Jadwal 2027 (cek lagi di KTMB): 17.20 dari KL Sentral (tiba 21.45; Gold ±RM73–81, Platinum ±RM96–109), atau 15.15 dari Stasiun Kuala Lumpur (tiba 19.45).",
          food: {
            tip: "Makan sore lengkap di Mal Nu Sentral (terhubung langsung dengan KL Sentral) sebelum berangkat, dan beli air/snack untuk di kereta.",
            searchQuery: "halal restaurant Nu Sentral KL Sentral"
          },
          mapsQuery: "JB Sentral Johor Bahru",
          photoQuery: "JB Sentral Johor Bahru",
          wikiTitle: "Johor Bahru Sentral",
          commonsQuery: "JB Sentral",
          transportToNext: {
            mode: "Grab",
            type: "drive",
            duration: "±25–30 menit",
            cost: "Cek tarif Grab",
            detail: "Tiba di JB Sentral 21.45 → naik Grab langsung ke Grand Medini untuk check-in malam kedua."
          }
        },
        {
          id: "d5-s11",
          seq: 11,
          time: "22.15–23.30",
          duration: "±1 jam 15 menit (mundur dari rencana awal)",
          deadline: "Cek jam tutup kafe/restoran Puteri Harbour (±22.30–23.00)",
          title: "Check-in Grand Medini & Jalan Malam Puteri Harbour",
          placeName: "Puteri Harbour Marina Walk",
          area: "Iskandar Puteri, Johor",
          lat: 1.4191,
          lng: 103.6622,
          labels: [],
          category: "attraction",
          icon: "⛵",
          description: "Check-in malam kedua di Grand Medini, letakkan koper, lalu jalan santai menikmati angin malam dan pemandangan dermaga yacht di Puteri Harbour yang hanya 10 menit dari hotel.",
          notes: "Karena ETS tiba 21.45, jadwal malam ini mundur sekitar 1 jam dari rencana awal (20.45–23.30). Jika terlalu lelah, bisa istirahat langsung di hotel atau makan malam dekat Medini.",
          food: {
            tip: "Ada restoran & kafe tepi marina di Puteri Harbour (beberapa tutup 22.00–23.00, cek jam buka di Maps sebelum berangkat) atau restoran mamak 24 jam sekitar Medini.",
            searchQuery: "halal restaurant open late Puteri Harbour Iskandar Puteri"
          },
          mapsQuery: "Puteri Harbour Iskandar Puteri Johor",
          photoQuery: "Puteri Harbour Iskandar Puteri",
          wikiTitle: "Puteri Harbour",
          commonsQuery: "Puteri Harbour",
          transportToNext: null
        }
      ]
    },

    {
      dayNumber: 6,
      id: "day-6",
      dateISO: "2027-01-05",
      shortDate: "Sel, 5 Jan",
      fullDate: "Selasa, 5 Januari 2027",
      title: "Johor → Batam (Pulang)",
      subtitle: "Taman Botani, Kota Jail, Jalan Tan Hiok Nee & Ferry Pulang",
      color: "#0891B2",
      colorSoft: "rgba(8, 145, 178, 0.14)",
      emoji: "⛴️",
      cityFocusIndices: [1, 2, 3, 4, 5], // Pusat JB -> Stulang Laut
      cityFocusLabel: "🏙️ Detail Pusat Johor Bahru",
      gmapsRoutes: [
        {
          label: "🧭 Rute Johor Bahru Hari 6 di Google Maps",
          waypoints: [
            "Grand Medini Iskandar Puteri",
            "Zoo Johor Johor Bahru",
            "Istana Besar Taman Botani Diraja Johor",
            "Kota Jail Jalan Ayer Molek Johor Bahru",
            "Jalan Tan Hiok Nee Johor Bahru",
            "Berjaya Waterfront Ferry Terminal Stulang Laut"
          ]
        }
      ],
      notes: [
        "PERINGATAN: Johor Zoo TUTUP hari Selasa (jadwal buka harian hanya sampai 3 Jan di masa libur sekolah). Pin Zoo tetap ditampilkan sebagai referensi rundown; saran: mulai lebih siang dari hotel, atau perpanjang waktu di Kota Jail & Jalan Tan Hiok Nee.",
        "Koper dibawa keluar hotel sejak pagi — cari loker/penitipan koper di JB Sentral / Johor Bahru City Square agar bebas jalan-jalan.",
        "Ferry pulang 17.30 MYT = 16.30 WIB. Cocokkan jam pasti dengan operator ferry!"
      ],
      stops: [
        {
          id: "d6-s1",
          seq: 1,
          time: "08.00–09.00",
          duration: "1 jam",
          deadline: "Check-out Grand Medini (bisa mundur ke 09.30–10.00 karena Johor Zoo tutup!)",
          title: "Check-out Grand Medini → Pusat JB (Bawa Koper)",
          placeName: "Grand Medini, Iskandar Puteri",
          area: "Medini → Pusat Johor Bahru",
          lat: 1.42592,
          lng: 103.63905,
          labels: [],
          category: "hotel",
          icon: "🧳",
          description: "Check-out akhir dari Grand Medini membawa seluruh koper dan oleh-oleh menuju pusat kota Johor Bahru.",
          notes: "Tips: Titipkan koper dulu di loker/layanan penitipan koper di JB Sentral / City Square (±5 mnt dari Tan Hiok Nee) sebelum keliling wisata, lalu ambil lagi sebelum ke Stulang Laut!",
          food: {
            tip: "Bisa sarapan santai di sekitar Medini atau langsung sarapan roti pisang & kopi di Jalan Tan Hiok Nee (Hiap Joo Bakery buka pagi — cek antrean).",
            searchQuery: "luggage storage JB Sentral City Square Johor Bahru"
          },
          mapsQuery: "Grand Medini Iskandar Puteri Johor",
          photoQuery: "Grand Medini Iskandar Puteri",
          wikiTitle: "Iskandar Puteri",
          commonsQuery: "Johor Bahru skyline",
          transportToNext: {
            mode: "Grab",
            type: "drive",
            duration: "±25–35 menit",
            cost: "Cek tarif Grab",
            detail: "Menuju kawasan pusat kota Johor Bahru."
          }
        },
        {
          id: "d6-s2",
          seq: 2,
          time: "09.00–11.30",
          duration: "2 jam 30 menit",
          deadline: "Slot fleksibel (Johor Zoo TUTUP Selasa)",
          title: "Waktu Luang — Catatan: Johor Zoo TUTUP Selasa",
          placeName: "Area Johor Zoo (Referensi Rundown — TUTUP)",
          area: "Jalan Gertak Merah, Johor Bahru",
          lat: 1.4578,
          lng: 103.7528,
          labels: ["check"],
          category: "warning",
          icon: "⚠️",
          description: "Di sheet RUNDOWN NEW slot ini adalah Johor Zoo, NAMUN Zoo Johor TUTUP setiap hari Selasa (di luar musim libur sekolah; buka setiap hari hanya sampai 3 Jan).",
          notes: "SARAN PENGGANTI: (1) Bangun & check-out lebih santai dari Grand Medini pukul 10.00, ATAU (2) Sarapan legendaris lebih dulu di Jalan Tan Hiok Nee & JB City Square sembari menitipkan koper, lalu langsung ke Taman Botani / Kota Jail (buka 10.00).",
          food: {
            tip: "Manfaatkan waktu pagi untuk sarapan santai di kopitiam klasik JB (Hiap Joo Bakery, Hua Mui — cek status halal, atau kafe halal sekitar Jalan Dhoby).",
            searchQuery: "halal breakfast kopitiam Jalan Dhoby Tan Hiok Nee Johor Bahru"
          },
          mapsQuery: "Zoo Johor Johor Bahru",
          photoQuery: "Zoo Johor Johor Bahru",
          wikiTitle: "Johor Zoo",
          commonsQuery: "Johor Zoo",
          transportToNext: {
            mode: "Grab / Jalan Kaki",
            type: "drive",
            duration: "±5 menit",
            cost: "Cek tarif Grab",
            detail: "Sangat dekat ke kawasan Istana Besar / Taman Botani Diraja Johor."
          }
        },
        {
          id: "d6-s3",
          seq: 3,
          time: "11.30–13.00",
          duration: "1 jam 30 menit",
          deadline: "Batas berangkat ke Kota Jail: 13.00",
          title: "Taman Botani Diraja Johor",
          placeName: "Taman Botani Diraja (Kawasan Istana Besar)",
          area: "Jalan Tun Dr Ismail, Johor Bahru",
          lat: 1.4529,
          lng: 103.7579,
          labels: ["check"],
          category: "attraction",
          icon: "🌿",
          description: "Taman kerajaan yang rindang dan tertata rapi di lingkungan bersejarah Istana Besar Johor menghadap Selat Johor.",
          notes: "CEK LAGI akses masuk umum, biaya tiket (bila ada), serta jam buka hari Selasa sebelum pesan Grab ke gerbang.",
          food: {
            tip: "Makan siang bisa sekalian di kafe-kafe estetik dalam Kota Jail (pemberhentian berikutnya, cuma 5 menit).",
            searchQuery: "halal lunch near Istana Besar Johor Bahru"
          },
          mapsQuery: "Taman Botani Diraja Johor Istana Besar",
          photoQuery: "Royal Botanical Gardens Istana Besar Johor Bahru",
          wikiTitle: "Istana Besar, Johor Bahru",
          commonsQuery: "Istana Besar Johor Bahru",
          transportToNext: {
            mode: "Grab",
            type: "drive",
            duration: "±5–10 menit",
            cost: "Cek tarif Grab",
            detail: "Menuju Jalan Ayer Molek, lokasi bekas Penjara Johor Bahru (Kota Jail)."
          }
        },
        {
          id: "d6-s4",
          seq: 4,
          time: "13.00–15.00",
          duration: "2 jam",
          deadline: "Batas berangkat ke Tan Hiok Nee: 15.00",
          title: "Kota Jail (Galeri Penjara & Kafe)",
          placeName: "Kota Jail (Ex-Penjara Ayer Molek)",
          area: "Jalan Ayer Molek, Johor Bahru",
          lat: 1.46328,
          lng: 103.75646,
          labels: ["viral"],
          category: "attraction",
          icon: "🏛️",
          description: "Bangunan bekas penjara kolonial tahun 1883 yang kini disulap menjadi ruang kreatif viral berisi galeri sejarah penjara, instalasi seni, toko kreatif, dan kafe-kafe estetik (buka 10.00–22.00).",
          notes: "Cek lagi biaya tiket masuk khusus area galeri sejarah di lokasi. Sangat cocok untuk foto arsitektur unik & ngopi santai siang hari.",
          food: {
            tip: "Banyak kafe & gerai makanan kekinian di dalam halaman Kota Jail — cocok untuk makan siang santai!",
            searchQuery: "cafe halal food Kota Jail Johor Bahru"
          },
          mapsQuery: "Kota Jail Jalan Ayer Molek Johor Bahru",
          photoQuery: "Kota Jail Johor Bahru",
          wikiTitle: "Johor Bahru Prison",
          commonsQuery: "Johor Bahru Prison",
          transportToNext: {
            mode: "Grab",
            type: "drive",
            duration: "±5–10 menit",
            cost: "Cek tarif Grab",
            detail: "Menuju kawasan heritage Jalan Tan Hiok Nee untuk jajan & oleh-oleh terakhir."
          }
        },
        {
          id: "d6-s5",
          seq: 5,
          time: "15.00–16.15",
          duration: "1 jam 15 menit",
          deadline: "WAJIB berangkat ke Stulang Laut pukul 16.15! (Jangan lupa ambil koper)",
          title: "Jalan Tan Hiok Nee (Heritage & Oleh-oleh)",
          placeName: "Jalan Tan Hiok Nee Heritage Walk",
          area: "Pusat Kota Johor Bahru",
          lat: 1.4566,
          lng: 103.7640,
          labels: [],
          category: "attraction",
          icon: "🥐",
          description: "Jalan warisan budaya paling hidup di Johor Bahru dengan deretan bangunan kolonial warna pastel, toko kue legendaris, kafe estetik, dan spot foto mural.",
          notes: "Sangat dekat dengan JB Sentral / City Square bila Anda menitipkan koper di sana. Pastikan sudah mengambil koper dan naik Grab menuju Stulang Laut tepat pukul 16.15!",
          food: {
            tip: "Wajib cek: Hiap Joo Bakery (kue pisang panggang kayu bakar yang legendaris — datang cepat sebelum habis!), kopi tradisional, atau kafe halal sepanjang Jalan Dhoby & Tan Hiok Nee.",
            searchQuery: "halal cafe bakery Jalan Tan Hiok Nee Johor Bahru"
          },
          mapsQuery: "Jalan Tan Hiok Nee Johor Bahru",
          photoQuery: "Jalan Tan Hiok Nee Johor Bahru",
          wikiTitle: "Jalan Tan Hiok Nee",
          commonsQuery: "Jalan Tan Hiok Nee Johor Bahru",
          transportToNext: {
            mode: "Grab",
            type: "drive",
            duration: "±10–15 menit",
            cost: "Cek tarif Grab",
            detail: "Menuju Terminal Ferry Stulang Laut (Berjaya Waterfront) untuk check-in & imigrasi."
          }
        },
        {
          id: "d6-s6",
          seq: 6,
          time: "16.15–17.30",
          duration: "1 jam 15 menit",
          deadline: "Check-in & imigrasi maks 16.45 MYT • Boarding sebelum 17.15 MYT",
          title: "Terminal Stulang Laut & Imigrasi",
          placeName: "Terminal Ferry Stulang Laut (Berjaya Waterfront)",
          area: "Stulang Laut, Johor Bahru",
          lat: 1.4710,
          lng: 103.7831,
          labels: [],
          category: "transport",
          icon: "🛂",
          description: "Proses check-in tiket ferry pulang, bayar seaport tax bila belum termasuk tiket (cek lagi), dan pemeriksaan imigrasi keluar Malaysia.",
          notes: "Datang minimal 45–60 menit sebelum keberangkatan agar tidak terburu-buru di antrean imigrasi.",
          food: {
            tip: "Belanja camilan/cokelat terakhir di area bebas bea Berjaya Waterfront atau beli minuman sebelum masuk ruang tunggu.",
            searchQuery: "cafe halal Berjaya Waterfront Stulang Laut"
          },
          mapsQuery: "Berjaya Waterfront Ferry Terminal Stulang Laut",
          photoQuery: "Berjaya Waterfront Ferry Terminal Stulang Laut",
          wikiTitle: "Stulang",
          commonsQuery: "Berjaya Waterfront Johor Bahru",
          transportToNext: {
            mode: "Ferry Internasional Pulang",
            type: "ferry",
            duration: "±1,5–2 jam (17.30 MYT / 16.30 WIB)",
            cost: "Cek lagi jadwal & tarif operator",
            detail: "Berlayar kembali menyeberangi Selat Singapura menuju Batam Centre."
          }
        },
        {
          id: "d6-s7",
          seq: 7,
          time: "17.30 MYT (16.30 WIB)",
          duration: "±1,5–2 jam pelayaran",
          deadline: "Cocokkan jam pasti dengan e-tiket operator ferry!",
          title: "Ferry Stulang Laut → Batam Centre (Pulang)",
          placeName: "Batam Centre Ferry Terminal",
          area: "Batam, Indonesia",
          lat: 1.1307,
          lng: 104.0552,
          labels: ["check"],
          category: "transport",
          icon: "🏠",
          description: "Perjalanan pulang menuju Batam Centre (perkiraan tiba ±18.00–18.30 WIB). Selesaikan imigrasi & bea cukai Indonesia. Selamat tiba kembali di tanah air!",
          notes: "CEK LAGI jadwal resmi operator ferry untuk tanggal 5 Januari 2027 dan simpan e-tiket secara offline di HP.",
          food: {
            tip: "Makan malam santai setelah tiba di Batam Centre!",
            searchQuery: "restoran dekat Batam Centre Ferry Terminal"
          },
          mapsQuery: "Batam Centre International Ferry Terminal",
          photoQuery: "Batam Centre Ferry Terminal",
          wikiTitle: "Batam",
          commonsQuery: "Batam Centre Ferry Terminal",
          transportToNext: null
        }
      ]
    }
  ]
};
