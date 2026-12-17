# LIBRA – Sistem Informasi Perpustakaan Digital

LIBRA merupakan aplikasi berbasis web untuk mengelola katalog buku, peminjaman, daftar favorit, dan pengumuman perpustakaan dengan dua hak akses, yaitu User dan Admin.

## 1. Fitur Sistem

**User:**
- Login dan logout.
- Melihat serta mencari katalog buku.
- Melakukan peminjaman buku.
- Menambahkan dan menghapus buku favorit.
- Melihat riwayat peminjaman.
- Melihat pengumuman.

**Admin:**
- Dashboard statistik.
- Mengelola data buku (tambah, edit, hapus).
- Mengelola kategori dan pengguna.
- Mengelola transaksi peminjaman dan pengembalian.
- Membuat pengumuman.

## 2. Hasil Pengujian

Pengujian menggunakan metode Black-Box Testing (Functional & Validation Testing).

| Hasil | Jumlah | Persentase |
|---|---:|---:|
| Pass | 23 | 92% |
| Fail | 2 | 8% |
| Total | 25 | 100% |

### Bug yang Ditemukan

| ID | Deskripsi Bug | Test Case |
|---|---|---|
| BUG-01 | Form Edit Buku belum menyediakan input perubahan stok. | TC-19 |
| BUG-02 | Kategori belum terintegrasi dengan form Tambah/Edit Buku. | TC-21 |

**Catatan:** TC-11 (stok habis) berstatus Pass, tetapi belum tervalidasi secara nyata karena tidak tersedia buku dengan stok 0 saat pengujian. Kedua bug masih belum diperbaiki berdasarkan dokumentasi pengujian.

## 3. Struktur Data

LIBRA memiliki 6 entitas utama:

| Entitas | Atribut Utama |
|---|---|
| Users | id, email, password, role, nama/detail |
| Books | id, judul, penulis, kategori, stok |
| Categories | id, nama_kategori |
| Borrowings | id, user_id, book_id, status, tanggal_pinjam, tanggal_kembali |
| Favorites | id, user_id, book_id |
| Announcements | id, judul, isi, created_at |

### Relasi Antar Entitas
- Users (1:N) Borrowings.
- Books (1:N) Borrowings.
- Users (N:N) Books melalui Favorites.
- Categories (1:N) Books.

**Catatan:** Relasi Categories dengan Books belum terintegrasi pada form pengelolaan buku (BUG-02).

---

**Mata Kuliah:** Software Testing dan Quality Assurance
**Program Studi:** D3 Teknologi Informasi – UNIMMA
