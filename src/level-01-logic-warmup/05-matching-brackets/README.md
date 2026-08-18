# 🎯 Tantangan 05: Matching Brackets (Validasi Tanda Kurung)

## 📌 Deskripsi
Buatlah fungsi `isBalancedBrackets(str: string): boolean` yang memeriksa apakah semua tanda kurung (`()`, `[]`, `{}`) dalam string berpasangan secara seimbang dan ditutup dengan urutan yang benar.

### 💡 Contoh
* Input: `"()"` ➡️ `true`
* Input: `"()[]{}"` ➡️ `true`
* Input: `"{[()]}"` ➡️ `true`
* Input: `"(]"` ➡️ `false`
* Input: `"([)]"` ➡️ `false` (salah urutan penutupan)
* Input: `"("` ➡️ `false`

### 💡 Konsep Penting
Tantangan ini adalah gerbang pembuka ke konsep struktur data **Stack (LIFO - Last In, First Out)**!

---

## 🧪 Cara Menjalankan Tes
```bash
npm run test:05
```
