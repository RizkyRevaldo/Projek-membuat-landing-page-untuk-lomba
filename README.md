# 🚀 Panduan Pengembangan Proyek (Git Cheat Sheet)

Selamat datang di proyek tim kita! Dokumen ini dibuat sebagai panduan utama agar alur kerja (workflow) Git kita rapi, terstruktur, dan menghindari terjadinya tabrakan kode (_conflict_).

---

## 👥 Anggota Tim & Cabang (Branch)

Setiap anggota tim wajib bekerja di dalam **branch masing-masing** dan dilarang keras melakukan _push_ langsung ke branch `main` tanpa diskusi.

- **`main`** : Branch utama (hanya berisi kode produksi yang sudah stabil dan siap jalan).
- **`aldoo`** : Ruang kerja khusus aldo.
- **`syahrul`** : Ruang kerja khusus syahrul.
- **`danu`** : Ruang kerja khusus danu.

---

## 🛠️ Cheat Sheet Alur Kerja Harian

### 1. Persiapan Awal (Untuk Teman yang Baru Gabung)

Jika folder proyek belum ada di laptop kamu, lakukan perintah ini sekali saja di awal:

```bash
# Clone proyek dari GitHub
git clone <URL_REPOSITORI_GITHUB_KITA>

# Masuk ke folder proyek
cd <nama-folder-proyek>

# Ambil informasi semua branch dari server
git fetch

# Pindah ke branch bagianmu sendiri (misal: dev-budi)
git checkout aldoo
```

# LALU CEK STATUS (Pastikan kamu berada di branch-mu sendiri)

git status

# 1. Kumpulkan semua file yang diubah

git add .

# 2. Simpan permanen ke dalam histori lokal beserta pesan penjelas

git commit -m "Fitur: menambahkan halaman login"

# 3. Kirim kodingan kamu ke GitHub

# (Gunakan perintah ini untuk push PERTAMA KALI di branch baru)

git push -u origin <nama-branch-kamu>

# (Untuk push kedua dan seterusnya, cukup ketik ini saja)

git push

Jika branch main di GitHub sudah diperbarui (misalnya setelah kode aldo di-merge ke main), maka Budi dan Siti harus memperbarui kodingan di laptop mereka agar tidak ketinggalan zaman.

Jalankan perintah ini di laptop masing-masing:

# 1. Pindah ke branch main lokal

git checkout main

# 2. Tarik kodingan terbaru dari GitHub ke laptop

git pull origin main

# 3. Kembali ke branch kerja kamu sendiri

git checkout <nama-branch-kamu>

# 4. Gabungkan kodingan main terbaru tadi ke dalam branch kamu

git merge main

⚠️ Aturan Tambahan (Anti-Crash)
Selalu git status sebelum melakukan commit untuk memastikan file yang kamu ubah sudah benar.

Jangan lupa Ctrl + S (Save) file di VS Code sebelum menjalankan perintah Git.

Jika terjadi Merge Conflict (bentrok kode), jangan panik! Diskusikan dengan anggota tim yang baris kodenya sama untuk menentukan kodingan siapa yang akan dipakai.
