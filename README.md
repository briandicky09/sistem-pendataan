<div align="center">

<h3>Sistem Pendataan Kampus — Dashboard Admin Manajemen Data Dosen &amp; Mahasiswa</h3>

[![HTML5](https://img.shields.io/badge/HTML5-Multi--Page-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/docs/Web/HTML)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)](https://getbootstrap.com)
[![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)
[![License](https://img.shields.io/badge/License-MIT-2563EB?style=for-the-badge)](LICENSE)

<p>
  <a href="#fitur-utama">Fitur Utama</a> •
  <a href="#alur-halaman">Alur Halaman</a> •
  <a href="#tech-stack--struktur">Tech Stack</a> •
  <a href="#cara-menjalankan">Cara Menjalankan</a>
</p>

</div>

---

## Tentang Sistem Pendataan Kampus

**Sistem Pendataan Kampus** adalah aplikasi antarmuka web admin statis untuk mengelola pendataan **dosen** dan **mahasiswa** di lingkungan perguruan tinggi—dibangun menggunakan **HTML5, Bootstrap 5, CSS modular, dan Vanilla JavaScript** dengan komponen shell navigasi dinamis (`shell.js` &amp; `topbar.js`) tanpa ketergantungan backend.

---

## Fitur Utama

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>Dashboard &amp; Pendataan Akademik</h3>
      <ul>
        <li><b>Dashboard Statistik (<code>index.html</code>)</b>: Ringkasan visual statistik kampus dan pintasan navigasi modul akademik.</li>
        <li><b>Input Data Dosen &amp; Mahasiswa</b>: Formulir terstruktur pada <code>input-dosen.html</code> dan <code>input-mahasiswa.html</code> lengkap dengan validasi form (<code>script.js</code>).</li>
        <li><b>Tabel Data Dosen &amp; Mahasiswa</b>: Tampilan daftar dosen (<code>data-dosen.html</code>) serta tabel mahasiswa dengan NIM, program studi, progres studi, dan status (<i>Aktif / Cuti / Lulus</i>).</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>Arsitektur Shell &amp; Dokumentasi UI</h3>
      <ul>
        <li><b>Modular Shell UI (<code>shell.js</code> &amp; <code>topbar.js</code>)</b>: Sidebar &amp; topbar responsif dengan submenu lipat yang terpasang konsisten di seluruh halaman.</li>
        <li><b>Live Preview (<code>live-preview.html</code>)</b>: Halaman pratinjau antarmuka langsung.</li>
        <li><b>Documentation Page (<code>documentation.html</code>)</b>: Panduan struktur &amp; penggunaan langsung di dalam aplikasi web.</li>
      </ul>
    </td>
  </tr>
</table>

---

## Alur Halaman

```mermaid
flowchart LR
    A["Dashboard Utama\nindex.html"] --> B["Pendataan Dosen\ninput-dosen · data-dosen"]
    A --> C["Pendataan Mahasiswa\ninput-mahasiswa · data-mahasiswa"]
    A --> D["Pratinjau &amp; Panduan\nlive-preview · documentation"]
```

---

## Tech Stack &amp; Struktur

| Lapisan | Teknologi |
| :--- | :--- |
| **Struktur &amp; Styling** | HTML5 • Bootstrap 5 • Custom CSS (`shell.css`, `style.css`, `topbar-extra.css`) |
| **Interaktivitas** | Vanilla JavaScript (`shell.js`, `topbar.js`, `script.js`, `data-mahasiswa.js`) |
| **Lisensi** | MIT License ([LICENSE](LICENSE)) |

<details>
<summary><b>Struktur Direktori Proyek</b></summary>

```text
sistem-pendataan/
├── index.html                   # Dashboard statistik kampus
├── input-dosen.html             # Form tambah data dosen
├── input-mahasiswa.html         # Form tambah data mahasiswa
├── data-dosen.html              # Tabel daftar dosen
├── data-mahasiswa.html          # Tabel daftar mahasiswa (NIM, prodi, progres, status)
├── live-preview.html            # Halaman pratinjau live
├── documentation.html           # Dokumentasi antarmuka internal
├── assets/
│   ├── css/                     # shell.css, style.css, topbar-extra.css
│   ├── js/                      # shell.js, topbar.js, script.js, data-mahasiswa.js
│   └── img/                     # profil.jpeg
└── LICENSE                      # MIT License
```

</details>

---

## Cara Menjalankan

```powershell
git clone https://github.com/briandicky09/sistem-pendataan.git
cd sistem-pendataan
# Jalankan static server lokal atau buka index.html langsung di browser:
python -m http.server 3000
```

<div align="center">
  <br />
  <sub>Built with HTML5, Bootstrap 5 &amp; Vanilla JavaScript — Sistem Pendataan Kampus</sub>
</div>
