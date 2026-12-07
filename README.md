# Next.js Öğrenme Rehberi (Türkçe & Etkileşimli)

Bu proje, **Next.js (App Router)** temel kavramlarını en basit şekilde öğrenmeniz için hazırlanmış, her dosyasında detaylı **Türkçe açıklama satırları** bulunan etkileşimli bir uygulamadır.

## Nasıl Çalıştırılır?

Proje klasöründe terminali açın ve şu komutu çalıştırın:

```powershell
npm.cmd run dev
```

*(PowerShell script izniniz açıksa `npm run dev` de çalışır.)*

Ardından tarayıcınızda şu adresi açın:
👉 **http://localhost:3000**

---

## Hangi Dosyayı Hangi Sırayla Okumalısınız?

Kodu incelerken şu sırayı takip ederseniz Next.js'in mantığı zihninizde tamamen oturacaktır:

1. **`app/layout.js`** → Tüm sayfaları saran ortak iskelet (Navbar, Footer, SEO `metadata`).
2. **`components/Navigasyon.js`** → `<Link>` ile hızlı sayfa geçişi ve `usePathname()` kullanımı (`"use client"`).
3. **`app/page.js`** → Ana sayfa (`/`), varsayılan **Server Component** yapısı ve içine Client Component gömme.
4. **`app/dersler/page.js`** → Klasör tabanlı yönlendirme (`/dersler`).
5. **`app/dersler/[slug]/page.js`** → Dinamik rotalar (`/dersler/dinamik-rotalar`), `await params`, `generateMetadata` ve `notFound()`.
6. **`app/bilesenler/page.js` ve `components/SayacOrnegi.js`** → **Server Component** vs **Client Component (`"use client"`)** canlı farkı.
7. **`app/veri-cekme/page.js` ve `app/veri-cekme/loading.js`** → `async` Server Component ile veri çekme ve otomatik yükleniyor ekranı.
8. **`app/api/notlar/route.js` ve `components/ApiTestKutusu.js`** → Next.js içinde gerçek Backend API (`GET`, `POST`, `DELETE`).
9. **`lib/veritabani.js` ve `data/gorevler.json`** → Kalıcı veri erişim katmanı (sunucu kapansa bile silinmeyen veriler, Prisma/PostgreSQL mantığı).
10. **`app/server-actions/actions.js`, `components/ServerActionForm.js` ve `app/server-actions/page.js`** → `"use server"` Server Actions, `useActionState` ile sunucu doğrulamalı form yönetimi ve `revalidatePath()`.
11. **`app/vue/page.js`, `app/vue/dersler/[slug]/page.js` ve `vue-ornekler/*.vue`** → 8 derslik Vue.js 3 (Composition API) rehberi, canlı Vue 3 laboratuvarı, açılır gerçek `.vue` kod kartları ve Next.js ↔ Vue karşılaştırması.
12. **`app/not-found.js`** → Özel 404 sayfası.

---

## Kendiniz Denemek İçin Mini Görevler

Uygulamayı çalıştırdıktan sonra şunları deneyerek pratiğinizi pekiştirebilirsiniz:

- **Görev 1:** `app/hakkimda/page.js` dosyasını oluşturun, içine kendi adınızı yazın ve tarayıcıda `/hakkimda` adresine gidin.
- **Görev 2:** `components/Navigasyon.js` içindeki `menuOgeleri` dizisine yeni açtığınız `/hakkimda` sayfasını ekleyin.
- **Görev 3:** `data/dersler.js` dosyasına 7. bir ders ekleyin ve `/dersler` sayfasında otomatik göründüğünü inceleyin!
