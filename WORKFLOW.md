# Real Life RPG - Ekip Workflow

Bu dokuman, iki kisinin farkli yerlerden ayni repo uzerinde duzenli calismasi icin minimum standartlari tanimlar.

## 1) Branch Stratejisi

- `main`: her zaman stabil ve calisir durumda kalir.
- Ozellik veya gorev icin yeni branch acilir:
  - `feature/<kisa-aciklama>`
  - `fix/<kisa-aciklama>`
  - `chore/<kisa-aciklama>`
- Dogrudan `main` uzerine commit atilmaz.

## 2) Gunluk Calisma Akisi

1. Gune baslarken:
   - `git checkout main`
   - `git pull origin main`
2. Yeni gorev branch'i ac:
   - `git checkout -b feature/<gorev-adi>`
3. Geliştirme yap, kucuk ve anlamli commit'ler at.
4. Push oncesi `main` ile hizala:
   - `git pull --rebase origin main`
5. Push et:
   - `git push -u origin <branch-adi>`
6. GitHub'da PR ac ve review al.
7. PR merge olduktan sonra local `main`i guncelle.

## 3) Commit Mesaj Formati

Asagidaki prefix'leri kullan:

- `feat:` yeni ozellik
- `fix:` hata duzeltme
- `refactor:` davranisi degistirmeyen iyilestirme
- `docs:` dokumantasyon
- `chore:` altyapi/yardimci isler
- `test:` test ekleme veya test guncelleme

Ornek:

- `feat: add inventory item filtering`
- `fix: prevent duplicate quest reward`

## 4) PR Kurallari

- PR'ler kucuk tutulsun (tek konuda odakli).
- PR aciklamasinda su 3 baslik olsun:
  - Ne degisti?
  - Neden degisti?
  - Nasil test edildi?
- En az bir kisi review etmeden merge edilmesin.

## 5) Catisma (Conflict) Azaltma Kurallari

- Ayni dosyada paralel calismayi mumkun oldugunca azaltin.
- Buyuk degisikliklere baslamadan once birbirinizi bilgilendirin.
- Uzun sure branch'te kalmayin; sik merge/rebase yapin.

## 6) Klasor Bazli Calisma Alani

Temel uygulama klasoru: `mobile/`

- Atilla odak alani:
  - `mobile/src/features/progression`
  - `mobile/src/features/profile`
- Batu odak alani:
  - `mobile/src/features/tasks`
  - `mobile/src/features/social` (MVP sonrasi)
- Ortak alanlar:
  - `mobile/src/shared`
  - `mobile/src/services/firebase`
  - `mobile/App.tsx`

Ortak alan kurali:

- Ortak alana buyuk degisiklikten once haber verin.
- Ortak alan PR'lerinde diger kisiden review alin.

## 7) Yapilmamasi Gerekenler

- `.env`, API key, sifre gibi gizli veriler repoya atilmaz.
- `main`e force push yapilmaz.
- Kod calismadan ve test edilmeden PR merge edilmez.

## 8) Hizli Komut Ozet

```bash
git checkout main
git pull origin main
git checkout -b feature/<gorev-adi>

# calisma + commit
git add .
git commit -m "feat: kısa aciklama"

git pull --rebase origin main
git push -u origin feature/<gorev-adi>
```

