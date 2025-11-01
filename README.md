# Chat UI - Room List

Modern bir React TypeScript chat uygulamasının oda listesi bileşeni.

## Özellikler

- ✨ Modern ve şık tasarım
- 🔐 Login ve Register ekranları
- 💬 Örnek oda verileri
- 🔔 Okunmamış mesaj sayacı
- 🟢 Online durum göstergesi
- 📱 Responsive tasarım
- ⚡ TypeScript ile tip güvenliği
- 🛣️ React Router ile sayfa yönlendirme

## Kurulum

```bash
npm install
```

## Çalıştırma

Geliştirme sunucusunu başlatmak için:

```bash
npm run dev
```

Tarayıcınızda `http://localhost:5173` adresine gidin.

## Build

Production build oluşturmak için:

```bash
npm run build
```

## Proje Yapısı

```
chat-ui/
├── src/
│   ├── components/          # React bileşenleri
│   │   ├── RoomCard.tsx     # Oda kartı bileşeni
│   │   ├── RoomList.tsx     # Oda listesi bileşeni
│   │   ├── Login.tsx        # Login sayfası
│   │   ├── Register.tsx     # Register sayfası
│   │   ├── Auth.css         # Auth sayfaları stilleri
│   │   ├── RoomCard.css     # Oda kartı stilleri
│   │   └── RoomList.css     # Oda listesi stilleri
│   ├── pages/               # Sayfa bileşenleri
│   │   ├── Rooms.tsx        # Oda listesi sayfası
│   │   └── Rooms.css        # Rooms sayfası stilleri
│   ├── context/             # Context'ler
│   │   └── AuthContext.tsx  # Auth context
│   ├── data/                # Örnek veriler
│   │   └── sampleRooms.ts
│   ├── types.ts             # TypeScript tipleri
│   ├── App.tsx              # Ana uygulama bileşeni
│   └── main.tsx             # Giriş noktası
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Kullanım

1. Login sayfasında:
   - Kullanıcı adı ve şifre ile giriş yapabilirsiniz
   - Eğer hesabınız yoksa "Kayıt Ol" butonuna tıklayın

2. Register sayfasında:
   - E-posta adresi
   - Kullanıcı adı
   - Şifre (en az 6 karakter)
   - Cinsiyet seçimi
   - Kayıt olduktan sonra otomatik olarak oda listesine yönlendirilirsiniz

3. Oda listesinde:
   - Tüm sohbet odalarını görüntüleyebilirsiniz
   - Online durumu ve okunmamış mesaj sayısını görebilirsiniz

## Teknolojiler

- React 18
- React Router DOM
- TypeScript
- Vite
- CSS3

