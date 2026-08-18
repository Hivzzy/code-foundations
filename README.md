# 🧠 Code Foundations Lab (The Anti-Vibe Coding Gym)

> **Misi**: Membangun kembali ketajaman logika, intuisi algoritma, dan fondasi *Software Engineering* dari nol (*Level 0*) melalui latihan bertahap berbasis **Test-Driven Development (TDD)**.

---

## 🧭 Roadmap Kurikulum

```mermaid
graph LR
    L1[🟢 Level 1: Logic Warmup] --> L2[🟡 Level 2: Custom Data Structures]
    L2 --> L3[🟠 Level 3: Algorithm Patterns]
    L3 --> L4[🔴 Level 4: Mini Real-World Systems]
```

| Level | Topik Utama | Tujuan Pembelajaran |
| :--- | :--- | :--- |
| **🟢 Level 1** | **Logic & Control Flow Warmup** | Mengasah intuisi loop, array, string manipulation, dan tracking state tanpa bantuan library. |
| **🟡 Level 2** | **Data Structures from Scratch** | Membangun Stack, Queue, Linked List, dan Hash Table dari nol. |
| **🟠 Level 3** | **Algorithmic Patterns** | Menguasai Two Pointers, Sliding Window, Recursion, & Binary Search. |
| **🔴 Level 4** | **Mini Real-World Engines** | Membangun In-Memory LRU Cache, Rate Limiter (Token Bucket), dan Job Queue. |

---

## ⚡ Cara Menjalankan Latihan (Workflow TDD)

Setiap tantangan memiliki **Unit Test** yang sudah disiapkan. Tugas Anda adalah mengedit file `solution.ts` sampai semua tes lulus (**HIJAU / PASS**).

### 1. Jalankan tes untuk tantangan tertentu:
```bash
# Menjalankan tantangan 01 (Reverse String)
npm run test:01

# Atau jalankan mode interaktif (otomatis re-run saat Anda save file):
npm run test:watch
```

### 2. Aturan Emas (The Golden Rule)
* ❌ **Jangan gunakan AI** untuk menuliskan solusinya.
* ❌ **Jangan gunakan shortcut library bawaan yang membypass logika** (misal `.reverse()` pada latihan membalik string).
* ✅ Gunakan kertas / coretan jika perlu untuk men-trace alur variabel per baris.
* ✅ Jalankan tes berulang kali untuk melihat progres Anda.

---

## 📂 Daftar Tantangan Aktif

### 🟢 Level 1: Logic Warmup
1. [x] **`01-reverse-string`** — Membalik string secara manual menggunakan perulangan / two pointers.
2. [ ] **`02-palindrome-check`** — Validasi kata palindrom dengan normalisasi karakter.
3. [ ] **`03-fizzbuzz-custom`** — Pola percabangan dan modulo berulang.
4. [ ] **`04-frequency-counter`** — Menghitung frekuensi kemunculan elemen menggunakan Hash Map / Object.
5. [ ] **`05-matching-brackets`** — Validasi tanda kurung seimbang (fondasi struktur Stack).

