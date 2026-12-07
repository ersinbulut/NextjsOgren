/**
 * data/dersler.js - Uygulamanın Ders ve Quiz Verileri
 *
 * Bu dosya, Next.js'i adım adım öğreten ders içeriklerini ve mini quiz
 * sorularını tek bir yerde tutar.
 *
 * Gerçek bir projede bu veriler bir veritabanından (PostgreSQL, MongoDB vb.)
 * veya harici bir API'den gelebilir. Öğrenmeyi kolaylaştırmak için burada
 * düz bir JavaScript dizisi (array) olarak sakladık.
 */

export const dersler = [
  {
    slug: "klasor-tabanli-yonlendirme",
    numara: 1,
    baslik: "Klasör Tabanlı Yönlendirme (Routing)",
    kisaAciklama:
      "Ekstra kütüphane kurmadan sadece klasör ve page.js oluşturarak yeni sayfalar açın.",
    zorluk: "Başlangıç",
    sure: "3 dk",
    ilgiliDosya: "app/page.js ve app/dersler/page.js",
    ilgiliDosyalar: ["app/page.js", "app/dersler/page.js"],
    ozet:
      "React'ta sayfalar arası geçiş için React Router kurmanız gerekir. Next.js'te buna gerek yoktur! app/ klasörünün içine açtığınız her klasör bir URL adresine dönüşür.",
    maddeler: [
      "app/page.js dosyası ana sayfa ( / ) olur.",
      "app/dersler/page.js dosyası /dersler sayfası olur.",
      "app/bilesenler/page.js dosyası /bilesenler sayfası olur.",
      "Bir klasörün URL olarak görünmesi için içinde mutlaka page.js dosyası bulunmalıdır.",
      "Sayfalar arası geçişte <a> yerine Next.js'in <Link> bileşeni kullanılır; böylece sayfa komple yenilenmez ve çok hızlı açılır.",
    ],
    kodOrnegi: `// Dosya: app/hakkimda/page.js
// Bu dosyayı oluşturduğunuz anda "/hakkimda" sayfası hazır olur!

import Link from "next/link";

export default function HakkimdaSayfasi() {
  return (
    <main>
      <h1>Hakkımda</h1>
      <p>Sadece klasör açarak yeni sayfa oluşturdum!</p>
      <Link href="/">Ana Sayfaya Dön</Link>
    </main>
  );
}`,
    ipucu:
      "Kendi denemeniz için app/merhaba/page.js dosyasını oluşturup tarayıcıda /merhaba adresine gitmeyi deneyebilirsiniz!",
  },
  {
    slug: "layout-ve-ortak-duzen",
    numara: 2,
    baslik: "Layout (Ortak Sayfa Düzeni)",
    kisaAciklama:
      "Navbar ve Footer gibi her sayfada aynı kalan kısımları tek bir dosyada tanımlayın.",
    zorluk: "Başlangıç",
    sure: "3 dk",
    ilgiliDosya: "app/layout.js ve components/Navigasyon.js",
    ilgiliDosyalar: ["app/layout.js", "components/Navigasyon.js"],
    ozet:
      "Bir web sitesinde üst menü (Navbar) ve alt bilgi (Footer) neredeyse tüm sayfalarda aynıdır. Bunları her sayfada tek tek kopyalamak yerine layout.js içine bir kez yazarız.",
    maddeler: [
      "app/layout.js dosyası tüm uygulamayı saran Kök Düzen (Root Layout) dosyasıdır.",
      "{children} prop'u, kullanıcının o an ziyaret ettiği page.js içeriğini temsil eder.",
      "Sayfalar arası geçiş yaparken Layout yeniden çizilmez; sadece {children} kısmı değişir.",
      "SEO bilgileri (sayfa başlığı ve açıklama) layout.js veya page.js içinde 'metadata' nesnesi ile kolayca tanımlanır.",
    ],
    kodOrnegi: `// Dosya: app/layout.js

export const metadata = {
  title: "Benim Next.js Sitem",
  description: "Next.js öğreniyorum!",
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <body>
        <header>Her sayfada görünen üst menü</header>
        {/* Aktif sayfanın içeriği buraya gelir */}
        <main>{children}</main>
        <footer>Her sayfada görünen alt bilgi</footer>
      </body>
    </html>
  );
}`,
    ipucu:
      "Bu uygulamadaki üst menü de app/layout.js içindedir. Farklı sayfalara tıklarken üst menünün sabit kaldığına dikkat edin!",
  },
  {
    slug: "server-ve-client-bilesenler",
    numara: 3,
    baslik: "Server vs Client Component",
    kisaAciklama:
      "Next.js'in en önemli kavramı: Hangi kod sunucuda, hangi kod tarayıcıda çalışır?",
    zorluk: "Temel",
    sure: "5 dk",
    ilgiliDosya: "app/bilesenler/page.js ve components/SayacOrnegi.js",
    ilgiliDosyalar: ["app/bilesenler/page.js", "components/SayacOrnegi.js"],
    ozet:
      "Next.js App Router'da yazdığınız TÜM bileşenler varsayılan olarak Server Component (Sunucu Bileşeni) olarak çalışır. Tıklama, useState gibi kullanıcı etkileşimi gerektiğinde dosyanın en üstüne 'use client' yazarız.",
    maddeler: [
      "Server Component (Varsayılan): Sunucuda çalışır, tarayıcıya daha az JavaScript gönderir, veritabanına doğrudan erişebilir ve SEO için harikadır.",
      "Client Component ('use client'): Tarayıcıda çalışır. useState, useEffect, onClick, onChange gibi etkileşimli özellikler için şarttır.",
      "Altın Kural: Sayfanın tamamını 'use client' yapmayın! Sadece etkileşimli küçük parçayı (örneğin bir buton veya sayaç) ayrı bir Client Component yapıp Server Component içine yerleştirin.",
    ],
    kodOrnegi: `// Dosya: components/Sayac.js
"use client"; // Bu satır bileşeni Client Component yapar!

import { useState } from "react";

export default function Sayac() {
  const [sayi, setSayi] = useState(0);

  return (
    <button onClick={() => setSayi(sayi + 1)}>
      Tıklama Sayısı: {sayi}
    </button>
  );
}`,
    ipucu:
      "Üst menüdeki 'Server vs Client' sayfasına giderek iki bileşen türünün canlı farkını deneyebilirsiniz!",
  },
  {
    slug: "dinamik-rotalar",
    numara: 4,
    baslik: "Dinamik Rotalar ([slug])",
    kisaAciklama:
      "100 tane ürün veya blog yazısı için 100 ayrı dosya yerine tek bir [slug] şablonu kullanın.",
    zorluk: "Temel",
    sure: "4 dk",
    ilgiliDosya: "app/dersler/[slug]/page.js ve app/not-found.js",
    ilgiliDosyalar: ["app/dersler/[slug]/page.js", "app/not-found.js"],
    ozet:
      "Şu an okuduğunuz bu sayfa bile bir Dinamik Rota ile oluşturuldu! Klasör adını köşeli parantez içinde [slug] şeklinde yazarsanız, URL'deki o kısım değişken haline gelir.",
    maddeler: [
      "app/dersler/[slug]/page.js dosyası /dersler/herhangi-bir-sey adreslerini karşılar.",
      "Next.js 15 ve sonrasında 'params' bir Promise olduğu için 'const { slug } = await params;' şeklinde okunur.",
      "Eğer URL'deki slug veritabanında yoksa, Next.js'in notFound() fonksiyonu çağrılarak otomatik 404 sayfası gösterilir.",
      "Blog yazıları (/blog/[slug]), ürün detayları (/urun/[id]) ve kullanıcı profilleri (/profil/[kullaniciAdi]) hep bu yöntemle yapılır.",
    ],
    kodOrnegi: `// Dosya: app/dersler/[slug]/page.js
import { notFound } from "next/navigation";

export default async function DersDetay({ params }) {
  // URL'deki dinamik parametreyi alıyoruz
  const { slug } = await params;

  // Örneğin: /dersler/dinamik-rotalar -> slug = "dinamik-rotalar"
  if (!slug) {
    notFound(); // app/not-found.js sayfasını açar
  }

  return <h1>Açılan Ders: {slug}</h1>;
}`,
    ipucu:
      "Tarayıcınızın adres çubuğuna bakın: /dersler/dinamik-rotalar yazıyor. İşte 'dinamik-rotalar' kısmı [slug] parametresidir!",
  },
  {
    slug: "veri-cekme-ve-loading",
    numara: 5,
    baslik: "Veri Çekme ve loading.js",
    kisaAciklama:
      "useEffect karmaşası olmadan sunucuda async/await ile veri çekin, otomatik yükleme ekranı gösterin.",
    zorluk: "Orta",
    sure: "4 dk",
    ilgiliDosya: "app/veri-cekme/page.js ve app/veri-cekme/loading.js",
    ilgiliDosyalar: ["app/veri-cekme/page.js", "app/veri-cekme/loading.js"],
    ozet:
      "Klasik React'ta veri çekmek için useState + useEffect + isLoading üçlüsünü yazardık. Next.js Server Component'lerde bileşenin kendisini 'async' yapıp doğrudan 'await' ile veri çekebilirsiniz!",
    maddeler: [
      "Server Component fonksiyonunun başına 'async' ekleyerek doğrudan await fetch(...) yazabilirsiniz.",
      "Aynı klasöre bir loading.js dosyası eklerseniz, veri gelene kadar Next.js bu dosyayı otomatik olarak ekranda gösterir.",
      "Veri hazır olduğu anda loading.js kaybolur ve gerçek sayfa görünür — ekstra state yönetimine gerek kalmaz!",
    ],
    kodOrnegi: `// Dosya: app/veri-cekme/page.js

export default async function VeriSayfasi() {
  // Sunucuda doğrudan async/await ile veri çekiyoruz!
  const yanit = await fetch("https://api.ornek.com/yazilar");
  const yazilar = await yanit.json();

  return (
    <ul>
      {yazilar.map((yazi) => (
        <li key={yazi.id}>{yazi.baslik}</li>
      ))}
    </ul>
  );
}`,
    ipucu:
      "Üst menüdeki 'Veri Çekme' linkine tıklayın: 1.5 saniyelik simüle edilmiş gecikme sırasında loading.js ekranının otomatik çıktığını göreceksiniz!",
  },
  {
    slug: "api-rotalari-backend",
    numara: 6,
    baslik: "API Rotaları (Kendi Backend'iniz)",
    kisaAciklama:
      "Ayrı bir Express/Node sunucusu kurmadan Next.js içinde GET, POST, DELETE endpoint'leri yazın.",
    zorluk: "Orta",
    sure: "5 dk",
    ilgiliDosya: "app/api/notlar/route.js ve components/ApiTestKutusu.js",
    ilgiliDosyalar: ["app/api/notlar/route.js", "components/ApiTestKutusu.js"],
    ozet:
      "Next.js tam kapsamlı (Full-Stack) bir framework'tür. app/api/ klasörü içine 'route.js' dosyası koyarak JSON döndüren gerçek backend API'leri oluşturabilirsiniz.",
    maddeler: [
      "Sayfalar için page.js, Backend API'leri için route.js dosya adı kullanılır.",
      "route.js içine GET, POST, PUT, DELETE isimli async fonksiyonlar yazılır.",
      "NextResponse.json(...) ile istemciye kolayca JSON verisi ve HTTP durum kodu (200, 201, 400 vb.) döndürülür.",
      "Gizli API anahtarları ve veritabanı sorguları burada güvenle çalışır; tarayıcıya asla sızmaz.",
    ],
    kodOrnegi: `// Dosya: app/api/merhaba/route.js
import { NextResponse } from "next/server";

// GET /api/merhaba isteğine yanıt verir
export async function GET() {
  return NextResponse.json({
    mesaj: "Merhaba! Bu veri Next.js Backend'inden geldi.",
    tarih: new Date().toLocaleTimeString("tr-TR"),
  });
}`,
    ipucu:
      "Üst menüdeki 'API Örneği' sayfasında canlı not ekleyip silerek /api/notlar endpoint'ini test edebilirsiniz!",
  },
  {
    slug: "server-actions-ve-form-yonetimi",
    numara: 7,
    baslik: "Server Actions ve Form Yönetimi",
    kisaAciklama:
      "fetch() ve ekstra API rotası yazmadan form verilerini doğrudan sunucuda işleyin.",
    zorluk: "Orta",
    sure: "5 dk",
    ilgiliDosya: "app/server-actions/actions.js ve components/ServerActionForm.js",
    ilgiliDosyalar: [
      "app/server-actions/actions.js",
      "components/ServerActionForm.js",
    ],
    ozet:
      "Server Actions ('use server'), form gönderildiğinde doğrudan sunucuda çalışan JavaScript fonksiyonlarıdır. API endpoint'i yazmadan veriyi sunucuda doğrulayıp kaydedebilir ve revalidatePath() ile ekranı anında güncelleyebilirsiniz.",
    maddeler: [
      "Dosyanın en üstüne \"use server\"; yazarak içindeki tüm fonksiyonları sadece sunucuda çalışacak şekilde işaretlersiniz.",
      "Formun <form action={...}> özelliğine doğrudan bu sunucu fonksiyonunu verirsiniz; e.preventDefault() veya fetch() gerekmez.",
      "React 19'un useActionState hook'u ile sunucudan dönen doğrulama hatalarını ve 'Kaydediliyor...' (pending) durumunu tek satırda yönetirsiniz.",
      "İşlem bittikten sonra revalidatePath('/server-actions') çağırarak sayfanın güncel verilerle tek istekte yenilenmesini sağlarsınız.",
    ],
    kodOrnegi: `// Dosya: app/server-actions/actions.js
"use server";

import { revalidatePath } from "next/cache";
import { gorevEkle } from "@/lib/veritabani";

export async function gorevEkleAction(oncekiDurum, formData) {
  const baslik = String(formData.get("baslik") || "").trim();

  if (baslik.length < 3) {
    return { basarili: false, hata: "En az 3 karakter yazın." };
  }

  await gorevEkle({ baslik, kategori: "Temel" });
  revalidatePath("/server-actions"); // Sayfayı taze veriyle güncelle!
  return { basarili: true, mesaj: "Kaydedildi!" };
}`,
    ipucu:
      "Üst menüdeki 'Server Actions & DB' sayfasına gidip önce 2 harfli bir görev göndererek sunucu doğrulamasını, sonra geçerli bir görev ekleyerek anlık yenilenmeyi test edin!",
  },
  {
    slug: "veritabani-baglantisi-ve-kalici-veri",
    numara: 8,
    baslik: "Veritabanı Bağlantısı ve Kalıcı Veri",
    kisaAciklama:
      "Veri erişim katmanı (lib/veritabani.js) ile verileri kalıcı saklayın ve Prisma/PostgreSQL mantığını kavrayın.",
    zorluk: "İleri Başlangıç",
    sure: "5 dk",
    ilgiliDosya: "lib/veritabani.js ve data/gorevler.json",
    ilgiliDosyalar: ["lib/veritabani.js", "data/gorevler.json"],
    ozet:
      "Next.js Server Component'ler ve Server Actions sunucuda çalıştığı için doğrudan veritabanına bağlanabilirler. Temiz bir proje için veritabanı kodlarını ayrı bir lib/veritabani.js (Veri Erişim Katmanı) dosyasında toplarız.",
    maddeler: [
      "Veritabanı kodları ASLA Client Component içine yazılmaz; sadece Server Component, Server Action ve API Route içinde çağrılır.",
      "Bu projede ekstra kurulum gerektirmemesi için lib/veritabani.js verileri diskteki data/gorevler.json dosyasına kalıcı olarak yazar.",
      "Sunucuyu kapatıp açsanız bile eklediğiniz görevler silinmez!",
      "Gerçek bir projede PostgreSQL/MySQL/SQLite (Prisma veya Drizzle) kullanmak istediğinizde sadece lib/veritabani.js dosyasını değiştirmeniz yeterlidir.",
    ],
    kodOrnegi: `// Dosya: app/server-actions/page.js (Server Component)
import { gorevleriGetir } from "@/lib/veritabani";

export default async function Sayfa() {
  // Tarayıcıya tek satır DB kodu gitmeden veriyi doğrudan sunucuda okuyoruz!
  const gorevler = await gorevleriGetir();

  return (
    <ul>
      {gorevler.map((g) => (
        <li key={g.id}>{g.baslik}</li>
      ))}
    </ul>
  );
}`,
    ipucu:
      "Görev ekledikten sonra editörünüzde data/gorevler.json dosyasını açın; eklediğiniz kaydın diske gerçek olarak yazıldığını göreceksiniz!",
  },
];

// Öğrendiklerini pekiştirmek için etkileşimli Mini Quiz soruları
export const quizSorulari = [
  {
    id: 1,
    soru: "Next.js App Router'da '/iletisim' sayfası oluşturmak için hangi dosyayı açmalısınız?",
    secenekler: [
      "app/iletisim.js",
      "app/iletisim/page.js",
      "pages/iletisim/index.html",
      "components/iletisim.js",
    ],
    dogruIndex: 1,
    aciklama:
      "App Router'da her sayfa kendi klasörü içinde mutlaka 'page.js' (veya page.tsx) adıyla oluşturulur.",
  },
  {
    id: 2,
    soru: "Bir bileşende useState veya onClick kullanmak istiyorsanız dosyanın en üstüne ne yazmalısınız?",
    secenekler: [
      '"use server";',
      '"use state";',
      '"use client";',
      "Hiçbir şey yazmaya gerek yoktur",
    ],
    dogruIndex: 2,
    aciklama:
      "Next.js'te bileşenler varsayılan olarak Server Component'tir. Tarayıcı etkileşimi için en üste \"use client\"; eklenir.",
  },
  {
    id: 3,
    soru: "Tüm sayfalarda ortak görünen üst menüyü (Navbar) hangi dosyaya koymak en doğrusudur?",
    secenekler: [
      "app/layout.js",
      "app/loading.js",
      "app/route.js",
      "Her page.js dosyasına tek tek",
    ],
    dogruIndex: 0,
    aciklama:
      "app/layout.js tüm sayfaları sarar. Buraya koyduğunuz Navbar sayfa değiştikçe yeniden yüklenmeden sabit kalır.",
  },
  {
    id: 4,
    soru: "Next.js içinde JSON döndüren bir Backend API endpoint'i oluşturmak için dosya adı ne olmalıdır?",
    secenekler: ["api.js", "server.js", "page.js", "route.js"],
    dogruIndex: 3,
    aciklama:
      "UI sayfaları 'page.js', Backend API uç noktaları (Route Handlers) ise 'route.js' adıyla oluşturulur.",
  },
  {
    id: 5,
    soru: "Dinamik ürün sayfası (/urun/kalem, /urun/defter) yapmak için klasör adı nasıl yazılır?",
    secenekler: [
      "app/urun/:slug/page.js",
      "app/urun/{slug}/page.js",
      "app/urun/[slug]/page.js",
      "app/urun/$slug/page.js",
    ],
    dogruIndex: 2,
    aciklama:
      "Next.js'te dinamik rota parametreleri köşeli parantez içine alınır: [slug] veya [id].",
  },
  {
    id: 6,
    soru: "Bir fonksiyonun sadece sunucuda çalışan bir Server Action olması için dosyanın en üstüne ne yazılır?",
    secenekler: [
      '"use client";',
      '"use server";',
      '"use action";',
      '"use database";',
    ],
    dogruIndex: 1,
    aciklama:
      "Server Actions dosyalarının en üstüne \"use server\"; yazılır. Böylece kod tarayıcıya hiç gönderilmeden sunucuda çalışır.",
  },
  {
    id: 7,
    soru: "Bir Server Action veritabanına yeni kayıt ekledikten sonra sayfadaki listeyi tazelemek için hangi Next.js fonksiyonu çağrılır?",
    secenekler: [
      "window.location.reload()",
      "useEffect()",
      "revalidatePath()",
      "notFound()",
    ],
    dogruIndex: 2,
    aciklama:
      "revalidatePath('/yol') çağrıldığında Next.js ilgili rotayı sunucuda yeniden oluşturup güncel veriyi tek istekte ekrana yansıtır.",
  },
];
