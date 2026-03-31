# Real Life RPG

Cross-platform mobil uygulama (React Native + Expo) iskeleti.

## Proje Yapisi

- `mobile/`: Expo TypeScript uygulamasi
- `WORKFLOW.md`: ekip gelistirme akisi
- `AI_COLLAB_RULES.md`: AI ile ortak calisma kurallari
- `PR_TEMPLATE.md`: PR aciklama sablonu
- `DAILY_CHECKLIST.md`: gunluk kontrol listesi

## Hizli Baslangic

```bash
cd mobile
npm install
npm run web
```

Mobil cihaz/simulator icin:

```bash
cd mobile
npm run android
# veya
npm run ios
```

## Firebase Ortam Degiskenleri

1. `mobile/.env.example` dosyasini kopyalayip `.env` olustur.
2. Firebase bilgilerini `EXPO_PUBLIC_*` degiskenlerine yaz.
3. Uygulama icinde ayarlar `mobile/src/services/firebase/firebase.ts` dosyasindan okunur.

## Ekip Notu

Klasor bazli sahiplik ve ortak alan kurallari `WORKFLOW.md` icinde yer alir.
