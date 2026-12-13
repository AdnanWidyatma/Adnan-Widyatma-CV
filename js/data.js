/* data.js: semua isi CV. Edit di sini, tidak perlu menyentuh HTML. */
const CV = {
  name: "Adnan Widyatma",
  tagline: "Telecommunication Engineering Student | Network & Systems Enthusiast",
  photo: "assets/images/foto.jpg",
  cv: "assets/cv-adnan-widyatma.pdf", // TODO: ISI DI SINI (contoh: "assets/cv-adnan-widyatma.pdf", tanpa HP/alamat/NIM)
  email: ["adnanwidyatma10", "gmail.com"], // dipisah agar tidak mudah di-scrape bot
  github: "https://github.com/AdnanWidyatma",
  about: "Mahasiswa D4 Teknik Telekomunikasi Politeknik Negeri Semarang angkatan 2023 yang tertarik pada jaringan dan komputer. Teliti, tepat waktu, dan senang troubleshooting.",
  interests: ["Jaringan", "Komputer"],
  traits: ["Tepat waktu", "Teliti", "Suka troubleshooting"],
  goal: "Berkarier sebagai Network Engineer / NOC.",
  education: [
    { school: "Politeknik Negeri Semarang", major: "D4 Teknik Telekomunikasi", year: "2023 - sekarang" }
  ],
  skills: {
    // v = perkiraan tingkat (0-100), ubah sesuai keinginan
    tech: [
      { i: "🛠️", n: "Troubleshooting jaringan", v: 80 },
      { i: "📡", n: "Konfigurasi Router, Switch, AP, MikroTik, Cisco", v: 75 },
      { i: "🔌", n: "Instalasi kabel UTP, STP, fiber optik", v: 82 },
      { i: "🌐", n: "Dasar Internet of Things (IoT)", v: 65 },
      { i: "🧭", n: "Cisco Packet Tracer", v: 80 },
      { i: "🐍", n: "Python", v: 60 },
      { i: "💡", n: "Optisystem", v: 58 },
      { i: "📶", n: "CST Studio Suite", v: 55 },
      { i: "📄", n: "Microsoft Office", v: 82 },
      { i: "📐", n: "MATLAB dan Octave", v: 58 }
    ],
    soft: [
      { i: "⏱️", n: "Manajemen waktu" },
      { i: "🧩", n: "Problem solving" },
      { i: "🤝", n: "Tanggung jawab" },
      { i: "📅", n: "Disiplin waktu" },
      { i: "🚀", n: "Cepat belajar" }
    ]
  },
  experience: [
    {
      role: "Staff Project & Service Delivery 2",
      org: "Telkom Infra (Magang 6 bulan)",
      period: "23 Februari 2026 - 21 Agustus 2026",
      tasks: [
        "Mengolah dan menyusun dokumen proyek.",
        "Terjun langsung ke lokasi (site) untuk mengikuti kegiatan pengujian."
      ]
    }
  ],
  projects: [
    {
      title: "Smart Trash Bin", cat: "IoT",
      short: "Tempat sampah pintar berbasis IoT pemisah sampah organik dan anorganik.",
      desc: "Tempat sampah pintar berbasis IoT yang memisahkan sampah organik dan anorganik secara otomatis. Memakai mikrokontroler ESP32 dengan sensor proximity dan sensor kapasitif untuk mendeteksi jenis sampah.",
      tech: ["ESP32", "Sensor Proximity", "Sensor Kapasitif"], link: "" // TODO: ISI DI SINI
    },
    {
      title: "Web Pencatatan Air", cat: "Web",
      short: "Website untuk mencatat pemakaian air setiap bulan.",
      desc: "Aplikasi web untuk mencatat pemakaian air bulanan secara digital.",
      tech: ["Web"], link: "" // TODO: ISI DI SINI
    },
    {
      title: "IoT Kandang Ayam Pintar", cat: "IoT",
      short: "Pemberi makan dan minum ayam otomatis berbasis ESP32.",
      desc: "Sistem otomatis pemberi makan dan minum ayam berbasis ESP32, dengan kontrol dan monitoring melalui web.",
      tech: ["ESP32", "Web"], link: "" // TODO: ISI DI SINI
    }
  ],
  certs: [
    { title: "CCNA: Enterprise Networking, Security, and Automation", issuer: "Cisco Networking Academy", date: "24 Februari 2026", desc: "Kursus ketiga dari tiga seri CCNA untuk membangun keterampilan jaringan." },
    { title: "CCNA: Switching, Routing, and Wireless Essentials", issuer: "Cisco Networking Academy", date: "26 Juni 2025", desc: "Kursus kedua dari tiga seri CCNA untuk membangun keterampilan jaringan." },
    { title: "Linux Unhatched", issuer: "Cisco Networking Academy", date: "24 April 2025", desc: "Pengantar singkat sistem operasi Linux." },
    { title: "CCNA: Introduction to Networks", issuer: "Cisco Networking Academy", date: "3 Februari 2025", desc: "Kursus pertama dari tiga seri CCNA untuk membangun keterampilan jaringan." },
    { title: "Operating Systems Basics", issuer: "Cisco Networking Academy", date: "25 Desember 2024", desc: "Dasar-dasar sistem operasi komputer dan perangkat mobile." }
  ]
};
