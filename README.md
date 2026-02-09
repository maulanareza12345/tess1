# 🛍️ Toko Online ShopHub - Responsive E-Commerce

Tampilan toko online modern dengan 3 layout responsif untuk Desktop, Tablet, dan Mobile (HP).

## 📋 Fitur Utama

### ✨ Komponen & Halaman
- **Header/Navigation** - Menu sticky dengan logo dan ikon keranjang
- **Hero Section** - Banner promosi dengan CTA button
- **Filter & Sorting** - Filter kategori dan pengurutan produk
- **Product Grid** - Tampilan grid produk dengan responsive design
- **Product Card** - Kartu produk dengan rating, harga, wishlist
- **Newsletter Section** - Formulir langganan email
- **Footer** - Informasi toko dengan media sosial

### 🎨 Fitur Interaktif
- Toggle Mobile Menu (Hamburger)
- Wishlist Toggle
- Add to Cart dengan counter
- Newsletter Subscription
- Smooth Animations & Hover Effects

## 📱 3 Jenis Layout

### 1. **DESKTOP** (Layar > 1024px)
```
┌─────────────────────────────────────┐
│ Logo    Menu1  Menu2  Menu3  🔍👤🛒│
├─────────────────────────────────────┤
│          HERO SECTION BANNER         │
├─────────────────────────────────────┤
│ Filter: [Kategori▼] [Urutkan▼]     │
├─────────────────────────────────────┤
│ Produk1 │ Produk2 │ Produk3 │ Produk4│
│ --------|---------|---------|--------│
│ Produk5 │ Produk6 │ Produk7 │ Produk8│
└─────────────────────────────────────┘
```
- **Grid**: 4 kolom produk
- **Menu**: Horizontal navbar
- **Filter**: Side by side

### 2. **TABLET** (Layar 768px - 1024px)
```
┌───────────────────────────────────┐
│ Logo    ☰ Menu  🔍👤🛒           │
├───────────────────────────────────┤
│        HERO SECTION               │
├───────────────────────────────────┤
│ Filter: [Kategori▼]              │
│         [Urutkan▼]               │
├───────────────────────────────────┤
│ Produk1 │ Produk2 │ Produk3      │
│ --------|---------|--------       │
│ Produk4 │ Produk5 │ Produk6      │
└───────────────────────────────────┘
```
- **Grid**: 3 kolom produk
- **Menu**: Hamburger menu
- **Filter**: Stacked vertical

### 3. **MOBILE/HP** (Layar < 768px)
```
┌─────────────────┐
│ Logo  ☰  🔍👤🛒│
├─────────────────┤
│  HERO SECTION   │
├─────────────────┤
│ [Kategori▼]     │
│ [Urutkan▼]      │
├─────────────────┤
│ Produk1│Produk2 │
│ -------|--------|
│ Produk3│Produk4 │
│ -------|--------|
│ Produk5│Produk6 │
└─────────────────┘
```
- **Grid**: 2 kolom produk
- **Menu**: Hamburger menu (Collapsed)
- **Filter**: Full width, stacked

## 🎯 Breakpoints Media Query

| Device | Width | Columns | Fitur |
|--------|-------|---------|-------|
| Desktop | > 1024px | 4 | Full Navigation |
| Tablet | 768px - 1024px | 3 | Hamburger Menu |
| Mobile | < 768px | 2 | Optimized for Touch |
| Extra Small | < 320px | 1 | Minimal Layout |

## 📂 Struktur File

```
toko-online/
├── index.html      # HTML utama
├── styles.css      # CSS responsif
├── script.js       # JavaScript interaktif
└── README.md       # Dokumentasi
```

## 🚀 Cara Menggunakan

### 1. Buka File
Cukup buka `index.html` di browser modern (Chrome, Firefox, Safari, Edge)

### 2. Test Responsif
Gunakan Developer Tools untuk test layout:
- **Desktop**: Full size (1200px+)
- **Tablet**: Resize to 768-1024px
- **Mobile**: Resize to < 768px

### 3. Customize
Edit di file:
- **Warna**: Ubah `:root` CSS variables
- **Produk**: Edit HTML product cards
- **Text**: Ubah konten di index.html

## 🎨 Warna Scheme

```css
--primary-color: #FF6B6B      (Merah muda)
--secondary-color: #4ECDC4    (Hijau tosca)
--dark-color: #2C3E50         (Biru gelap)
--light-color: #ECF0F1        (Abu-abu terang)
--gray-color: #95A5A6         (Abu-abu)
--white: #FFFFFF              (Putih)
```

## 💻 Kompatibilitas Browser

- ✅ Chrome (v90+)
- ✅ Firefox (v88+)
- ✅ Safari (v14+)
- ✅ Edge (v90+)
- ✅ Mobile Browsers

## 🔧 Fitur JavaScript

1. **Mobile Menu Toggle** - Buka/tutup menu di mobile
2. **Wishlist** - Toggle hati untuk favorit
3. **Add to Cart** - Tambah produk dengan notifikasi
4. **Newsletter** - Form subscription
5. **Responsive Adjustment** - Otomatis menyesuaikan layout

## 📊 Responsif Testing

### Desktop (1920px)
```
✓ Navbar horizontal penuh
✓ 4 produk per baris
✓ Filter side-by-side
✓ Semua menu visible
```

### Tablet (768px)
```
✓ Menu hamburger aktif
✓ 3 produk per baris
✓ Filter vertical
✓ Padding optimized
```

### Mobile (375px)
```
✓ Menu hamburger (collapsed)
✓ 2 produk per baris
✓ Touch-friendly buttons
✓ Full width content
```

## 🎁 Bonus Features

- 🔥 Discount badges (diskon percentage)
- ⭐ Star ratings (5 bintang)
- 🏷️ Product badges (Hot, New, dll)
- ❤️ Wishlist functionality
- 🛒 Cart counter
- 📧 Newsletter subscription
- 🌐 Social media links

## 📝 Catatan Penting

- Semua gambar menggunakan placeholder (via.placeholder.com)
- Ganti dengan gambar asli sesuai kebutuhan
- JavaScript basic untuk demo interaktif
- Siap untuk diintegrasikan dengan backend

## 🚀 Next Steps (Pengembangan Lanjutan)

1. Integrasi dengan database produk
2. Shopping cart functionality
3. User authentication
4. Payment gateway integration
5. Product search & filter advanced
6. User reviews & ratings
7. Mobile app version
8. Analytics integration

---

**Developer**: ShopHub Team
**Created**: 2026
**License**: MIT

Selamat menggunakan Toko Online ShopHub! 🎉
