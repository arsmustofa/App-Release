<div align="center">

<img src="app/src/main/res/drawable-nodpi/ic_fg.png" width="180" alt="MHW Line-4">

# MHW LINE-4 Integrated Apps

Aplikasi Android untuk laporan packing mesin MHW Line-4: isi angka, hitung otomatis, langsung salin laporan.

![Android](https://img.shields.io/badge/Android-12+-3DDC84?logo=android&logoColor=white)
![Kotlin](https://img.shields.io/badge/Kotlin-Jetpack_Compose-7F52FF?logo=kotlin&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-Auth_&_Firestore-FFCA28?logo=firebase&logoColor=black)

👇 <b>Klik untuk ganti bahasa</b>

[![ID](https://img.shields.io/badge/🇮🇩_Bahasa_Indonesia-AKTIF-0E9AA7?style=for-the-badge)](README.md) [![EN](https://img.shields.io/badge/🇬🇧_English-pilih-555?style=for-the-badge)](README.en.md)

</div>

---

## ✨ Fitur

| Fitur | Keterangan |
|---|---|
| **📝 Laporan otomatis** | Hitung hasil packing, persentase reject, dan sampel VP |
| **🕘 Riwayat** | Laporan tersimpan otomatis, terhapus setelah 30 hari |
| **👥 Pengguna** | Kartu anggota dalam tampilan grid atau list |
| **✉️ Pesan** | Obrolan pribadi antara pengguna dan admin |
| **🛡️ Panel Admin** | Kelola pengguna, produk, nomor leader, dan sosial media |
| **🤖 Bot Telegram** | Notifikasi pendaftar baru, approve atau reject |
| **🌙 Tema** | Mode terang dan gelap |
| **🌐 Bahasa** | Indonesia dan Inggris (form laporan tetap Indonesia) |

## 🔄 Cara Pakai

1. Daftar akun dengan nama, nomor WhatsApp, email, dan password.
2. Tunggu persetujuan admin.
3. Pilih mesin dan produk, lalu isi hasil, reject, dan batch.
4. Tekan **Generate Laporan**, lalu **Copy**.

## 🔐 Akun & Keamanan

- Akun baru harus disetujui admin.
- Otomatis logout setelah 30 menit tidak dipakai.
- Satu akun hanya untuk satu HP (kecuali admin). Admin bisa melakukan reset.
- Login Google belum berfungsi.

## 🛠️ Teknologi

```mermaid
flowchart LR
  A["Android App"] --> B[("Firebase")]
  A --> C["Apps Script"]
  C <--> B
  C <--> D["Telegram Bot"]
```

Kotlin · Jetpack Compose · Firebase · Google Apps Script · GitHub Actions

## 🚀 Build APK

1. Commit ke repository.
2. Buka tab **Actions**, tunggu **Build APK** berwarna hijau.
3. Unduh artifact **MHW-Line4-apk**, ekstrak, lalu pasang (Android 12 ke atas).

<details>
<summary><b>⚙️ Penyiapan Server</b></summary>

1. Buat project Firebase, aktifkan Email/Password dan Firestore.
2. Taruh `google-services.json` di folder `app/`.
3. Publish isi `firestore.rules` di Firestore → Rules.
4. Tempel `Code.gs` di Apps Script, isi Script Properties (`BOT_TOKEN`, `ADMIN_ID`, `SA_JSON`, `WEB_URL`), deploy sebagai aplikasi web, lalu jalankan `pasang`.

</details>

> [!WARNING]
> Repository ini harus tetap **Private**. Di dalamnya ada kunci tanda tangan APK (`app/mhw.p12`). Jangan pernah mengunggah token bot atau file service account.

## 📁 Struktur

```
app/                  # Tampilan dan logika aplikasi
server/firestore.rules  # Aturan akses database
server/Code.gs          # Script bot Telegram
.github/workflows/      # Build otomatis
```

## 👨‍💻 Pengembang

<div align="center">

Dibuat oleh **Aris Mustofa** · Jombang, Indonesia

</div>
