# Angular Shopping Cart Application

[![Angular](https://img.shields.io/badge/Angular-21.2.0-dd0031?style=flat-square&logo=angular)](https://angular.io/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952b3?style=flat-square&logo=bootstrap)](https://getbootstrap.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg?style=flat-square)](LICENSE)

## 📖 English

### Overview
A modern Angular 21 shopping cart application built with standalone components and Angular Signals. This project demonstrates best practices for state management, component communication, and responsive UI design.

### Features
- 🛍️ **Product Display** - Browse available products
- 🛒 **Shopping Cart** - Add/remove items from cart
- 💰 **Real-time Total Calculation** - Automatic sum calculation using Angular computed signals
- 🔄 **Reactive State Management** - Signal-based state with computed values
- 📱 **Responsive Design** - Bootstrap 5 integration
- ⚡ **Standalone Components** - Modern Angular architecture

### Tech Stack
- **Framework**: Angular 21.2
- **Language**: TypeScript 5.9
- **Styling**: CSS + Bootstrap 5.3
- **State Management**: Angular Signals & RxJS
- **Testing**: Vitest
- **Package Manager**: npm 11.6.2

### Project Structure
```
src/
├── app/
│   ├── app.ts                 (Root component - modal/menu control)
│   ├── app.html              (Main template)
│   ├── app.css               (Global styles)
│   ├── app.routes.ts         (Route configuration)
│   ├── app.config.ts         (Application config)
│   └── market/
│       ├── marketservice.ts  (Service - state & business logic)
│       ├── models/
│       │   └── urun.ts       (Product interface)
│       ├── urunler/          (Products component)
│       │   ├── urunler.ts
│       │   ├── urunler.html
│       │   └── urunler.css
│       └── sepet/            (Cart component)
│           ├── sepet.ts
│           ├── sepet.html
│           └── sepet.css
├── main.ts                   (Application bootstrap)
├── index.html                (HTML entry point)
└── styles.css                (Global styles)
```

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/angular-shopping-cart.git
cd angular-shopping-cart
```

2. **Install dependencies**
```bash
npm install
```

### Getting Started

#### Development Server
Start the local development server:
```bash
npm start
# or
ng serve
```
Navigate to `http://localhost:4200/`. The app will automatically reload when you modify source files.

#### Build for Production
```bash
npm run build
# or
ng build
```
Build artifacts are stored in the `dist/` directory for deployment.

#### Run Tests
Execute unit tests with Vitest:
```bash
npm test
# or
ng test
```

### Key Components

#### **Marketservice** (`src/app/market/marketservice.ts`)
Central service managing application state using Angular Signals:
- `urunler`: Signal containing product list
- `sepet`: Signal containing cart items
- `toplam`: Computed signal calculating cart total
- Methods: `sepeteEkle()`, `sepettenUrunCikar()`

#### **Urunler Component** (`src/app/market/urunler/`)
Displays available products and allows adding items to cart.

#### **Sepet Component** (`src/app/market/sepet/`)
Shows shopping cart items and total price with remove functionality.

### Signal-Based State Management
The application uses Angular Signals for reactive state:
```typescript
urunler = signal<Urun[]>([...]);      // Product list
sepet = signal<Urun[]>([]);           // Cart items
toplam = computed(() => {...});       // Auto-calculated total
```

This approach provides excellent performance and automatic change detection optimization.

### Contributing
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### License
This project is licensed under the MIT License - see the LICENSE file for details.

---

## 📖 Türkçe

### Genel Bakış
Angular 21 ile geliştirilmiş modern bir alışveriş sepeti uygulaması. Standalone bileşenler ve Angular Signals kullanarak durum yönetimi, bileşen iletişimi ve duyarlı kullanıcı arayüzü tasarım en iyi uygulamalarını göstermektedir.

### Özellikler
- 🛍️ **Ürün Gösterimi** - Mevcut ürünleri listeleyin
- 🛒 **Alışveriş Sepeti** - Sepete ürün ekleyin/çıkarın
- 💰 **Gerçek Zamanlı Toplam Hesaplama** - Angular computed signals ile otomatik toplam
- 🔄 **Reaktif Durum Yönetimi** - Signal tabanlı durum ve computed değerler
- 📱 **Duyarlı Tasarım** - Bootstrap 5 entegrasyonu
- ⚡ **Standalone Bileşenler** - Modern Angular mimarisi

### Teknoloji Stack'i
- **Framework**: Angular 21.2
- **Language**: TypeScript 5.9
- **Styling**: CSS + Bootstrap 5.3
- **Durum Yönetimi**: Angular Signals & RxJS
- **Testing**: Vitest
- **Paket Yöneticisi**: npm 11.6.2

### Proje Yapısı
```
src/
├── app/
│   ├── app.ts                 (Kök bileşen - modal/menü kontrolü)
│   ├── app.html              (Ana şablon)
│   ├── app.css               (Global stiller)
│   ├── app.routes.ts         (Rota konfigürasyonu)
│   ├── app.config.ts         (Uygulama ayarları)
│   └── market/
│       ├── marketservice.ts  (Servis - durum & iş mantığı)
│       ├── models/
│       │   └── urun.ts       (Ürün arayüzü)
│       ├── urunler/          (Ürünler bileşeni)
│       │   ├── urunler.ts
│       │   ├── urunler.html
│       │   └── urunler.css
│       └── sepet/            (Sepet bileşeni)
│           ├── sepet.ts
│           ├── sepet.html
│           └── sepet.css
├── main.ts                   (Uygulama başlatma)
├── index.html                (HTML giriş noktası)
└── styles.css                (Global stiller)
```

### Kurulum

1. **Repository'yi klonlayın**
```bash
git clone https://github.com/yourusername/angular-shopping-cart.git
cd angular-shopping-cart
```

2. **Bağımlılıkları yükleyin**
```bash
npm install
```

### Başlangıç

#### Geliştirme Sunucusu
Yerel geliştirme sunucusunu başlatın:
```bash
npm start
# veya
ng serve
```
`http://localhost:4200/` adresine gidin. Kaynak dosyaları değiştirdiğinizde uygulama otomatik olarak yeniden yüklenir.

#### Üretim için Derleme
```bash
npm run build
# veya
ng build
```
Derleme dosyaları `dist/` dizinine kaydedilir ve dağıtıma hazırdır.

#### Testleri Çalıştırın
Vitest ile unit testleri çalıştırın:
```bash
npm test
# veya
ng test
```

### Ana Bileşenler

#### **Marketservice** (`src/app/market/marketservice.ts`)
Angular Signals kullanarak uygulama durumunu yöneten merkezi servis:
- `urunler`: Ürün listesini içeren Signal
- `sepet`: Sepet öğelerini içeren Signal
- `toplam`: Sepet toplamını hesaplayan Computed signal
- Metodlar: `sepeteEkle()`, `sepettenUrunCikar()`

#### **Urunler Bileşeni** (`src/app/market/urunler/`)
Mevcut ürünleri gösterir ve sepete ürün eklemeyi sağlar.

#### **Sepet Bileşeni** (`src/app/market/sepet/`)
Alışveriş sepeti öğelerini ve toplam fiyatı silme işlevi ile gösterir.

### Signal Tabanlı Durum Yönetimi
Uygulama reaktif durum için Angular Signals kullanır:
```typescript
urunler = signal<Urun[]>([...]);      // Ürün listesi
sepet = signal<Urun[]>([]);           // Sepet öğeleri
toplam = computed(() => {...});       // Otomatik hesaplanan toplam
```

Bu yaklaşım mükemmel performans ve otomatik değişiklik algılama optimizasyonu sağlar.

### Katkıda Bulunma
1. Repository'yi fork edin
2. Özellik dalı oluşturun (`git checkout -b feature/amazing-feature`)
3. Değişiklikleri commit edin (`git commit -m 'Harika özellik ekle'`)
4. Branch'e push yapın (`git push origin feature/amazing-feature`)
5. Pull Request açın

### Lisans
Bu proje MIT Lisansı altında lisanslanmıştır - ayrıntılar için LICENSE dosyasına bakın.
