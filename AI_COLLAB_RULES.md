# AI Collaboration Rules (Shared)

Bu dosya, iki gelistiricinin kendi AI asistanlarina ayni sekilde verecegi ortak calisma kurallarini tanimlar.

## 1) Genel Prensip

- Kod yazmadan once mevcut yapini oku, sonra degisiklik yap.
- Tek bir iste odaklan; gereksiz dosyalara dokunma.
- Degisiklikleri minimum kapsamla yap; "small diff" tercih et.
- Eger net degilsen once varsayimlari listele.

## 2) Git Kurallari

- AI, `main` branch'e dogrudan commit atmasin.
- AI, sadece aktif gorev branch'inde calissin.
- Push/merge gibi islemler explicit istek olmadan yapilmasin.
- Destructive komutlar (`reset --hard`, `push --force`) yasak.

## 3) Kodlama Standardi

- Mevcut proje stiline uy (isimlendirme, klasor yapisi, pattern'ler).
- Buyuk refactor istek disinda yapilmasin.
- Teknik borc olusturabilecek "gecici cozum" eklerse not dusulsun.
- Gereksiz yorum satiri eklenmesin; sadece zor kisimlara kisa aciklama.

## 4) Dosya Dokunma Politikasi

- Gorevle ilgisiz dosyalari degistirme.
- Ayni dosyada baska kisinin aktif calisma riski varsa uyar.
- Auto-generated dosyalar sadece gerekli ise guncellensin.

Klasor sahiplik referansi:

- Atilla: `mobile/src/features/progression`, `mobile/src/features/profile`
- Batu: `mobile/src/features/tasks`, `mobile/src/features/social` (MVP sonrasi)
- Ortak: `mobile/src/shared`, `mobile/src/services/firebase`, `mobile/App.tsx`

Not:

- Sahibi oldugun alan disina cikman gerekirse once nedenini yaz.
- Ortak alana genis capli degisiklikte review zorunlu.

## 5) Test ve Dogrulama

- Mümkunse degisiklikten sonra ilgili testleri calistir.
- Test yoksa manuel dogrulama adimlari yaz.
- Lint veya type hatasi olusturuyorsa duzeltmeden birakma.

## 6) Cikti Formati (AI Cevabi)

AI her gorev sonunda su formati kullansin:

1. Ne degisti? (kisa)
2. Hangi dosyalar etkilendi?
3. Nasil test edildi?
4. Acik risk veya takip isi var mi?

## 7) Ortak Prompt Sablonu

Asagidaki metni AI'ye gorev verirken kullan:

```text
Bu projede sadece verdigim gorev kapsaminda degisiklik yap.
Mevcut mimariyi koru, gereksiz refactor yapma.
Main branch'e dokunma, destructive git komutu kullanma.
Degisiklik sonunda:
- degisen dosyalari,
- test/dogrulama adimlarini,
- olasi riskleri
madde madde yaz.
```

