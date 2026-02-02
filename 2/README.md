# 📘 User Service API

RESTful API untuk manajemen pengguna menggunakan **Node.js, Express, dan MongoDB**.  
API ini menyediakan fitur **registrasi pengguna, melihat daftar pengguna, melihat detail pengguna, dan menghapus pengguna** dengan validasi, pagination, HATEOAS, serta dokumentasi Swagger.

---

## 🚀 Fitur

- Register user baru
- Ambil semua user (dengan pagination + HATEOAS)
- Ambil user berdasarkan ID
- Hapus user berdasarkan ID
- Validasi request (express-validator)
- Password hashing (Argon2)
- Email unik
- Dokumentasi API (Swagger)
- MongoDB sebagai database

---

## 🧰 Tech Stack

- Node.js
- Express.js
- MongoDB + Mongoose
- Argon2 (password hashing)
- express-validator
- Swagger (express-jsdoc-swagger)

---

## ⚙️ Cara Menjalankan Project

### 
1. Clone repository

 - git clone (repository-url)
 - cd (this-project)

2. Install dependencies
 - npm install

3. Buat file env
 - example: MONGO_URI=mongodb://localhost:27017/user_service

4. Jalankan MongoDB
5. Jalankan program
 - node index.js
---

### 📘 Dokumentasi API (Swagger)
Setelah program berjalan, buka di browser
 - http://localhost:3000/api-docs

Di sana kamu bisa:

- Melihat semua endpoint

- Melihat contoh request & response

- Mencoba API langsung dari browser

---

### 🔐 Keamanan
- Password disimpan dalam bentuk hash Argon2

- Password tidak pernah dikirim kembali ke client

- Email dijamin unik melalui MongoDB index

- Validasi request menggunakan express-validator
---

### 🧠 Catatan Teknis
- API ini menerapkan prinsip RESTful API

- Pagination menggunakan page dan limit

- HATEOAS digunakan untuk navigasi halaman

- Semua response berbentuk JSON
---
### 👨‍💻 Author
## Abdullah Fikri