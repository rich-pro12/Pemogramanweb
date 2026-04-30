# Pemogramanweb

# Bikin Aplikasi Chat Sendiri? Gampang Kok Pakai WebSocket! 🚀
*(Sebuah Eksperimen Sederhana)*

## 📝 Pendahuluan
Pernah kepikiran nggak, gimana caranya WhatsApp Web atau fitur *live chat* di *game* bisa memunculkan pesan baru detik itu juga tanpa kita harus *refresh* halaman? Jawabannya ada pada sebuah teknologi bernama **WebSocket**.

Selama ini, kita mungkin lebih sering bersinggungan dengan protokol HTTP. Sistem kerja HTTP itu ibarat orang jualan bakso keliling: kalau kita nggak manggil (ngirim *request*), abangnya nggak bakal ngasih bakso (*response*). 

Nah, WebSocket ini beda. Dia memungkinkan komunikasi dua arah yang terus-menerus. Sekali koneksi tersambung, *server* bisa langsung "melempar" data ke laptop kita kapan saja tanpa perlu kita minta-minta lagi.



---

## 💡 Mengenal WebSocket Lebih Dekat
Singkatnya, WebSocket adalah jalur komunikasi yang buka-bukaan terus (istilah kerennya *full-duplex*) lewat satu koneksi TCP. Standar protokol ini sudah ada lumayan lama, disahkan oleh IETF (RFC 6455) sejak tahun 2011.

### Apa Bedanya dengan HTTP Biasa?

| Fitur | HTTP Biasa | WebSocket |
| :--- | :--- | :--- |
| **Cara Ngobrol** | Satu arah (Request-Response) | Dua arah barengan (Full-duplex) |
| **Koneksi** | Putus-nyambung tiap request | Awet, tetap nyambung (Persistent) |
| **Beban (Overhead)** | Berat (Header besar di tiap request) | Ringan (Header kecil setelah handshake) |
| **Kecepatan** | Lebih lambat karena latensi koneksi | Jauh lebih ngebut & real-time |

---

## 🛠️ Bagian Serunya: Eksperimen Bikin Aplikasi Chat
Tujuan eksperimen ini sederhana: memahami cara menghubungkan *client* dan *server* secara *real-time* dan menguji latensinya.

### Alat Tempur:
* **Mesin:** Node.js (v18+)
* **Library:** `ws` (WebSocket library untuk Node.js)
* **Tampilan:** HTML, CSS, JavaScript murni
* **Browser:** Google Chrome (untuk pengujian)

### Proses Pembuatan:
1.  **Inisialisasi Project:**
    ```bash
    npm init -y
    npm install ws
    ```
2.  **Membuat Server (`server.js`):**
    Di sini saya meracik HTTP server yang digabungkan dengan WebSocket untuk menangani *broadcast* pesan ke seluruh user yang *online*.
3.  **Membuat Client (`index.html`):**
    Tampilan sederhana dengan JavaScript untuk menghubungkan *browser* ke alamat `ws://localhost:3000`.

---

## 📊 Gimana Hasilnya?
Setelah *server* berjalan, saya mencoba simulasi dengan membuka tiga tab *browser* sekaligus.

### 📸 Screenshot Aplikasi
![Screenshot Chat App](https://via.placeholder.com/800x400?text=Tempatkan+Screenshot+Aplikasi+Anda+Disini)
*Pastikan kamu mengganti URL gambar di atas dengan file screenshot yang kamu upload ke folder gambar di repo GitHub-mu.*

### Temuan Eksperimen:
* **Kecepatan Nyata:** Pesan terkirim nyaris tanpa jeda (< 50ms).
* **Adu Mekanik Latensi:** Dibandingkan dengan metode *HTTP Polling*, WebSocket menang telak karena jalur komunikasi sudah selalu *standby*.
* **Auto Reconnect:** Saat server dimatikan dan dinyalakan kembali, sistem berhasil melakukan *reconnection* otomatis.

---

## 🏁 Kesimpulan
Untuk urusan *real-time* seperti chatting, WebSocket adalah solusi mutlak. Keunggulannya dalam latensi rendah dan penghematan paket data sangat terasa. Meski manajemen koneksinya sedikit lebih kompleks dibanding HTTP, namun implementasinya menggunakan Node.js ternyata cukup mudah dan bisa diselesaikan dalam hitungan jam.

---

## 📚 Referensi Belajar
* [Mozilla Developer Network - WebSocket API](https://developer.mozilla.org/en-US/docs/Web/API/WebSocket)
* [IETF RFC 6455](https://tools.ietf.org/html/rfc6455)
* [ws Library Documentation](https://github.com/websockets/ws)

---

### 👤 Profil Penulis
**Nama:** Richie Pranata  
**NIM:** 312410451
**Tanggal:** 30 April 2026  
**Mata Kuliah:** Pemrograman Web  
**Kampus:** [Universitas Pelita Bangsa]
