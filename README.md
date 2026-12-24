# Laravel for Go Starter Kit

Starter kit aplikasi web full-stack yang menyediakan fondasi autentikasi dan pengelolaan profil. Backend ditulis dengan Go menggunakan Laravel for Go, sedangkan antarmuka dibangun dengan React, TypeScript, Inertia.js, dan Bootstrap 5.

Pengguna dapat membuat akun, masuk ke aplikasi, melihat dashboard pribadi, memperbarui informasi profil dan foto, lalu keluar dengan aman. Proyek ini cocok dijadikan titik awal untuk aplikasi yang membutuhkan alur akun dan dashboard.

## Tampilan aplikasi

### Dashboard

Dashboard menampilkan sapaan untuk pengguna, ringkasan detail akun, dan tautan untuk mengelola profil.

![Tampilan dashboard](public/assets/dashboard.png)

### Login

Pengguna terdaftar dapat masuk menggunakan email dan kata sandi. Form menyediakan opsi untuk mengingat sesi.

![Halaman login](public/assets/login.png)

### Profil

Pengguna dapat mengubah nama, alamat email, dan foto profil dari halaman pengaturan profil.

![Halaman edit profil](public/assets/profil.png)

### Registrasi

Pengguna baru dapat membuat akun dengan mengisi nama, email, kata sandi, dan konfirmasi kata sandi.

![Halaman registrasi](public/assets/register.png)

## Fitur

- Registrasi akun dengan validasi nama, email unik, dan kata sandi minimal 8 karakter.
- Login dan logout dengan autentikasi berbasis session.
- Pembatasan percobaan login untuk membantu mencegah percobaan masuk berulang.
- Dashboard yang menampilkan nama, email, dan foto profil pengguna.
- Edit nama, email, dan foto profil; unggahan foto dibatasi hingga 2 MB.
- Notifikasi status setelah registrasi, login, logout, dan penyimpanan profil.
- Antarmuka responsif dengan layout dashboard, navbar, dan sidebar.

## Teknologi

- **Backend:** Go dan Laravel for Go (`go.laravel.com`)
- **Frontend:** React 19, TypeScript, dan Inertia.js
- **CSS dan ikon:** Bootstrap 5 dan Bootstrap Icons
- **Database:** MariaDB/MySQL
- **Asset development:** Vite Plus

## Persyaratan

- Go sesuai versi pada `go.mod`
- Node.js sesuai versi pada `package.json`
- MariaDB atau MySQL
- npm

## Menjalankan aplikasi

1. Salin file konfigurasi lingkungan:

   ```sh
   cp .env.example .env
   ```

2. Sesuaikan konfigurasi database di `.env`. Konfigurasi bawaan menggunakan `mariadb://root@127.0.0.1/laravel`. Buat database jika belum tersedia:

   ```sh
   mariadb -uroot -e 'CREATE DATABASE laravel CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;'
   ```

3. Jalankan migrasi dan pasang dependensi frontend:

   ```sh
   go run . migrate
   npm install
   ```

4. Jalankan server aplikasi, queue worker, dan Vite dalam mode pengembangan:

   ```sh
   npm run dev
   ```

Buka alamat lokal yang ditampilkan oleh server. Pengguna dapat memulai dari halaman `/`, lalu membuka halaman berikut:

| URL | Kegunaan |
| --- | --- |
| `/` | Halaman awal dengan tautan login dan registrasi |
| `/register` | Membuat akun baru |
| `/login` | Masuk ke akun |
| `/dashboard` | Melihat dashboard setelah login |
| `/profile/edit` | Mengubah informasi dan foto profil |

## Struktur utama

```text
bootstrap/              Konfigurasi aplikasi dan layanan
routes/                 Rute web dan API
handlers/               Penanganan request per resource
models/                 Model data, termasuk pengguna
database/               Migrasi, schema, factory, dan seeder
resources/js/pages/     Halaman Inertia React
resources/js/components/Komponen antarmuka yang digunakan ulang
public/assets/          Screenshot aplikasi dan aset publik
tests/feature/          Pengujian fitur
```

## Perintah pengembangan

```sh
go run . route:list       # Melihat daftar rute
go test ./...             # Menjalankan pengujian Go
go vet ./...              # Memeriksa kode Go
npm run types:check       # Memeriksa tipe TypeScript
npm run check             # Memeriksa format dan lint frontend
npm run build             # Membuat build aset frontend
```

## Dokumentasi

- [Laravel for Go](https://laravel.com/go/docs)
- [Inertia.js](https://laravel.com/go/docs/inertia)
- [Bootstrap 5](https://getbootstrap.com/docs/5.3/)

## Lisensi

Laravel for Go adalah perangkat lunak open-source berlisensi [MIT](https://opensource.org/licenses/MIT).
