# Analisis Komparatif Platform: Web, Desktop, dan Mobile

## 1. Tabel Analisis Platform

| Aspek | Web | Desktop | Mobile |
| :--- | :--- | :--- | :--- |
| **Bahasa Utama** | HTML, CSS, JavaScript/TypeScript | C#, C++, Java, Python (tergantung framework) | Kotlin (Android), Swift (iOS), Dart (Flutter) |
| **Arsitektur** | Client-Server (thin client, logika dominan di server) | Monolitik / Rich Client (logika & UI berjalan lokal di mesin) | Client-Server dengan optimasi resource ketat (native UI, sinkronisasi cloud) |
| **Cara Distribusi** | Diakses via URL/Browser (tanpa instalasi) | File Installer (.exe, .dmg, .deb) via website/vendor | App Store (Google Play, Apple App Store) melalui review |
| **Keunggulan** | Multi-platform instan, update terpusat, tanpa instalasi | Performa maksimal, akses penuh hardware & file system, offline total | Akses hardware native (kamera, GPS, sensor), notifikasi push, UX layar sentuh |
| **Keterbatasan** | Akses hardware terbatas, bergantung koneksi internet, performa terbatas untuk tugas berat | Kompatibilitas OS terbatas (Windows ≠ Mac), memakan ruang disk, update manual | Fragmentasi OS (Android & iOS terpisah), ukuran file besar, dibatasi aturan App Store |
| **Contoh Aplikasi** | Google Docs, Figma (Web), Trello | Visual Studio Code, Adobe Photoshop, Steam Client | WhatsApp, Gojek, Mobile Legends, Instagram |

## 2. Sumber Referensi
1. **MDN Web Docs.** *Web App Manifest.* (Referensi resmi standar aplikasi web modern & kemampuannya).
2. **Microsoft Learn.** *Desktop Application Architecture.* (Referensi arsitektur aplikasi desktop berbasis .NET/Windows).
3. **Android Developers.** *Guide to App Architecture.* (Membahas arsitektur aplikasi mobile native & siklus hidupnya).

## 3. Refleksi (150–250 kata)

Platform yang paling menarik bagi saya adalah **Mobile**. Alasannya, pengembangan mobile menuntut kita untuk benar-benar memikirkan efisiensi resource—sesuatu yang jarang menjadi prioritas utama di Web atau Desktop. Di mobile, setiap milidetik waktu startup, setiap megabita memori, dan setiap persen baterai sangat berarti. Tantangan ini memaksa developer untuk menulis kode yang lebih ramping dan optimal, sekaligus mendorong saya untuk memahami arsitektur perangkat secara lebih mendalam.

Tantangan terbesar saat setup environment justru bukan pada instalasi Git atau VS Code yang relatif mudah, melainkan pada konfigurasi **Java JDK dan Android Studio**. Seringkali terjadi konflik antara versi JAVA_HOME yang terpasang di sistem dengan versi yang diminta oleh Android Studio, sehingga Gradle gagal melakukan build. Selain itu, ukuran file Android Studio yang sangat besar (beberapa GB) serta kebutuhan akan emulator yang memakan RAM menjadi kendala tersendiri di laptop dengan spesifikasi terbatas.

Untuk mengatasi tantangan tersebut, rencana saya adalah: (1) memastikan hanya ada satu versi JDK utama yang terpasang dan mengatur variabel PATH secara manual dengan benar; (2) menggunakan emulator alternatif yang lebih ringan atau memanfaatkan fitur *physical device debugging* via USB agar tidak membebani RAM; dan (3) mengunduh komponen Android Studio secara bertahap (SDK Manager) sesuai kebutuhan agar tidak membuang ruang disk.