/**
 * app/page.js - ANA SAYFA (URL: "/")
 *
 * Next.js App Router'da `app/page.js` dosyası sitenin ana sayfasını ("/") oluşturur.
 *
 * DİKKAT: Bu dosyanın en üstünde `"use client"` YOK!
 * Yani bu sayfa varsayılan olarak bir SERVER COMPONENT (Sunucu Bileşeni)'dir.
 * Sunucuda HTML'e dönüştürülür ve tarayıcıya hazır gönderilir -> Çok hızlı ve SEO dostu!
 *
 * Buna rağmen içine `<MiniQuiz />` gibi bir Client Component yerleştirebiliriz.
 * Next.js'in en güzel özelliği budur: Sayfa sunucuda kalır, sadece etkileşimli parça tarayıcıda çalışır.
 */

import Link from "next/link";
import { dersler } from "@/data/dersler";
import MiniQuiz from "@/components/MiniQuiz";

export default function AnaSayfa() {
  return (
    <div>
      {/* 1. KARŞILAMA (HERO) ALANI */}
      <section className="hero">
        <span className="etiket">Türkçe • Adım Adım • Canlı Örnekli</span>
        <h1>Next.js&apos;i En Basit Haliyle, Kurcalayarak Öğrenin</h1>
        <p>
          Bu uygulama bizzat <strong>Next.js App Router</strong> ile yazıldı.
          Her sayfa bir Next.js özelliğini hem ekranda canlı gösterir hem de
          kaynak kodunun içinde satır satır Türkçe açıklamalarla anlatır.
        </p>

        <div className="buton-grubu">
          {/* <Link> bileşeni ile sayfa yenilenmeden anında geçiş yapılır */}
          <Link href="/dersler" className="buton buton-ana">
            Next.js Dersleri (8 Ders) →
          </Link>
          <Link href="/vue" className="buton buton-vue">
            Vue.js 3 Öğren (8 Ders) →
          </Link>
          <Link href="/server-actions" className="buton buton-ikincil">
            Server Actions &amp; Veritabanı
          </Link>
          <Link href="/bilesenler" className="buton buton-ikincil">
            Server vs Client Demo
          </Link>
        </div>
      </section>

      {/* 2. BU PROJENİN KLASÖR YAPISI (EN ÖNEMLİ KISIM!) */}
      <section className="bolum">
        <h2 className="bolum-baslik">1 Dakikada Next.js Klasör Haritası</h2>
        <p className="bolum-alt-baslik">
          Next.js öğrenmenin en kolay yolu <code className="satir-ici-kod">app/</code>{" "}
          klasörünün nasıl URL&apos;e dönüştüğünü görmektir. Şu an kullandığınız bu projenin
          dosya yapısı aynen şöyledir:
        </p>

        <pre className="klasor-agaci">
{`nextjs/
├── app/
│   ├── layout.js                 `}
          <span className="klasor-aciklama"># Ortak iskelet (Navbar + Footer tüm sayfalarda sabit)</span>
{`
│   ├── page.js                   `}
          <span className="klasor-aciklama"># Ana Sayfa ( / )  ← Şu an buradasınız!</span>
{`
│   ├── loading.js                `}
          <span className="klasor-aciklama"># Sayfa yüklenirken otomatik çıkan ekran</span>
{`
│   ├── not-found.js              `}
          <span className="klasor-aciklama"># Olmayan bir URL'e gidilince çıkan 404 sayfası</span>
{`
│   ├── dersler/
│   │   ├── page.js               `}
          <span className="klasor-aciklama"># Tüm dersler listesi ( /dersler )</span>
{`
│   │   └── [slug]/page.js        `}
          <span className="klasor-aciklama"># Dinamik ders sayfası ( /dersler/dinamik-rotalar )</span>
{`
│   ├── bilesenler/page.js        `}
          <span className="klasor-aciklama"># Server vs Client Component farkı ( /bilesenler )</span>
{`
│   ├── veri-cekme/
│   │   ├── page.js               `}
          <span className="klasor-aciklama"># Sunucuda async/await veri çekme ( /veri-cekme )</span>
{`
│   │   └── loading.js            `}
          <span className="klasor-aciklama"># Sadece /veri-cekme için özel yükleniyor ekranı</span>
{`
│   ├── api-ornegi/page.js        `}
          <span className="klasor-aciklama"># API'yi test eden arayüz sayfası ( /api-ornegi )</span>
{`
│   ├── api/notlar/route.js       `}
          <span className="klasor-aciklama"># Gerçek Backend API (GET, POST, DELETE /api/notlar)</span>
{`
│   ├── server-actions/
│   │   ├── page.js               `}
          <span className="klasor-aciklama"># Server Actions, Form &amp; Kalıcı DB ( /server-actions )</span>
{`
│   │   └── actions.js            `}
          <span className="klasor-aciklama"># "use server" sunucu fonksiyonları + form doğrulama</span>
{`
│   └── vue/
│       ├── page.js               `}
          <span className="klasor-aciklama"># Vue.js 3 Öğrenme Merkezi + Canlı Lab + Quiz ( /vue )</span>
{`
│       └── dersler/[slug]/page.js`}
          <span className="klasor-aciklama"># 8 Vue.js dersi + gerçek .vue kaynak kodları</span>
{`
├── vue-ornekler/*.vue            `}
          <span className="klasor-aciklama"># Türkçe açıklamalı 8 gerçek Vue 3 (.vue SFC) dosyası</span>
{`
├── lib/veritabani.js             `}
          <span className="klasor-aciklama"># Kalıcı JSON veritabanı katmanı (data/gorevler.json)</span>
{`
└── components/                   `}
          <span className="klasor-aciklama"># Tekrar kullanılabilir bileşenler (Navigasyon, Form, Sayaç, Quiz)</span>
        </pre>
      </section>

      {/* 3. DERS KARTLARI ÖZETİ */}
      <section className="bolum">
        <h2 className="bolum-baslik">Adım Adım Dersler</h2>
        <p className="bolum-alt-baslik">
          Herhangi bir derse tıklayın — her ders{" "}
          <code className="satir-ici-kod">app/dersler/[slug]/page.js</code>{" "}
          dinamik rotası ile açılır.
        </p>

        <div className="kart-izgara">
          {dersler.map((ders) => (
            <Link
              key={ders.slug}
              href={`/dersler/${ders.slug}`}
              className="kart kart-tiklanabilir"
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "0.6rem",
                }}
              >
                <span className="etiket" style={{ marginBottom: 0 }}>
                  Ders {ders.numara}
                </span>
                <span style={{ fontSize: "0.82rem", color: "var(--metin-soluk)" }}>
                  {ders.zorluk} • {ders.sure}
                </span>
              </div>
              <h3>{ders.baslik}</h3>
              <p>{ders.kisaAciklama}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* VUE.JS BÖLÜMÜNE HIZLI GEÇİŞ KARTI */}
      <section className="bolum">
        <div
          className="kart kart-vue"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "1rem",
            flexWrap: "wrap",
          }}
        >
          <div>
            <span className="etiket etiket-yesil">Yeni • Vue.js 3 Rehberi</span>
            <h2 style={{ fontSize: "1.35rem", marginBottom: "0.3rem" }}>
              Vue.js 3&apos;ü de Aynı Kolaylıkla Öğren!
            </h2>
            <p style={{ color: "var(--metin-soluk)", maxWidth: "620px" }}>
              8 Türkçe ders, açılır gerçek <code className="satir-ici-kod">.vue</code>{" "}
              dosyaları, canlı <code className="satir-ici-kod">ref / v-model / v-for</code>{" "}
              laboratuvarı, Next.js ↔ Vue karşılaştırma tablosu ve 7 soruluk quiz.
            </p>
          </div>
          <Link href="/vue" className="buton buton-vue">
            Vue.js Rehberine Git →
          </Link>
        </div>
      </section>

      {/* 4. ÖZEL 404 SAYFASINI TEST ETME KUTUSU */}
      <section className="bolum">
        <div className="bilgi-kutusu">
          <strong>404 Sayfasını Denemek İster misiniz?</strong> Next.js&apos;te
          olmayan bir adrese gittiğinizde <code className="satir-ici-kod">app/not-found.js</code>{" "}
          otomatik açılır.{" "}
          <Link
            href="/boyle-bir-sayfa-yok"
            style={{ color: "var(--vurgu)", textDecoration: "underline", fontWeight: 600 }}
          >
            /boyle-bir-sayfa-yok adresine tıklayıp görün →
          </Link>
        </div>
      </section>

      {/* 5. ETKİLEŞİMLİ MİNİ QUIZ (CLIENT COMPONENT) */}
      <section className="bolum">
        <h2 className="bolum-baslik">Kendini Test Et: 7 Soruluk Mini Quiz</h2>
        <p className="bolum-alt-baslik">
          Dersleri okuduktan sonra (veya şimdi!) Next.js temel bilginizi hemen
          sınayın.
        </p>
        <MiniQuiz />
      </section>
    </div>
  );
}
