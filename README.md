# Laravel Go Bootstrap Starter Kit

Starterkit aplikasi web dengan [Laravel for Go](https://laravel.com/go), Inertia v3, React, TypeScript, dan Bootstrap 5. Struktur ini menyediakan fondasi backend Go dan frontend berbasis komponen React.

## Fitur

- Login, registrasi, logout, dashboard, edit profil, serta notifikasi flash yang hilang otomatis.
- Autentikasi berbasis session, validasi form, password hashing, serta pembatasan percobaan login.
- Halaman Inertia dengan komponen React yang dapat digunakan kembali.
- Bootstrap 5 untuk grid, form, tombol, dan komponen antarmuka, dengan layout admin navbar/sidebar/main yang terinspirasi AdminLTE.
- MariaDB sebagai database default.

## Memulai

Siapkan Go sesuai versi di `go.mod`, Node.js sesuai `package.json`, dan MariaDB. Salin konfigurasi lalu sesuaikan koneksi database jika perlu:

```sh
cp .env.example .env
```

Konfigurasi default memakai `mariadb://root@127.0.0.1/laravel`. Buat databasenya:

```sh
mariadb -uroot -e 'CREATE DATABASE laravel CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;'
```

Jalankan migrasi dan pasang dependency frontend:

```sh
go run . migrate
npm install
```

Jalankan aplikasi, queue worker, dan Vite:

```sh
npm run dev
```

Buka URL yang ditampilkan server development. Rute utama: `/login`, `/register`, `/dashboard`, dan `/profile/edit`.

## Perintah

```sh
go run . route:list       # Daftar rute
go test ./...             # Test Go
go vet ./...              # Analisis Go
npm run types:check       # Typecheck TypeScript
npm run check             # Lint dan format frontend
npm run build             # Build aset frontend
```

## Dokumentasi

- [Laravel for Go](https://laravel.com/go/docs)
- [Inertia](https://laravel.com/go/docs/inertia)
- [Bootstrap 5](https://getbootstrap.com/docs/5.3/)

## Lisensi

Laravel for Go adalah perangkat lunak open-source berlisensi [MIT](https://opensource.org/licenses/MIT).
