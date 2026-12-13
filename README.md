# Personal Digital CV: Adnan Widyatma

Website CV pribadi bertema **Network Operations Center** (gelap bergaya terminal) untuk tugas mata kuliah Manajemen Jaringan Telekomunikasi, Politeknik Negeri Semarang.

## Fitur
- Hero dengan animasi mengetik, foto hexagon, status online berkedip, dan latar topologi jaringan
- Section About, Education, Skills (tab Technical/Soft + progress bar), Experience (kartu expand), Projects (filter + modal), Certificates (lightbox + panah), Contact (form mailto)
- Terminal mini interaktif: `help`, `about`, `skills`, `projects`, `contact`, `clear`
- Dark/light mode (tersimpan di localStorage), navbar sticky, progress scroll, tombol back-to-top
- Responsif 360px sampai desktop, mendukung `prefers-reduced-motion`

## Teknologi
HTML5, CSS3, JavaScript vanilla. Font: Inter dan JetBrains Mono (Google Fonts). Tanpa backend, database, atau framework.

## Struktur folder
```
personal-digital-cv/
├── index.html
├── css/style.css
├── js/data.js      # semua data CV, edit di sini
├── js/main.js      # render data dan interaksi
├── assets/images/foto.jpg
├── assets/icons/favicon.svg
├── vercel.json
└── README.md
```

## Menjalankan lokal
Buka `index.html` di browser, atau jalankan server sederhana:
```
python -m http.server 8000
```
lalu buka http://localhost:8000

## Deploy ke Vercel
1. Push repository ke GitHub (Public).
2. Di vercel.com pilih **Add New > Project**, impor repository `personal-digital-cv`.
3. Framework Preset: **Other**, tanpa build command. Klik **Deploy**.

## Dibuat dengan vibe coding
Website ini dibuat dengan metode vibe coding (pengembangan dibantu AI) memakai **Claude** (Anthropic).
