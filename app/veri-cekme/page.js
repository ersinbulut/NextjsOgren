/**
 * app/veri-cekme/page.js - SUNUCUDA ASYNC/AWAIT İLE VERİ ÇEKME (URL: "/veri-cekme")
 *
 * Klasik React'ta bir API'den veya veritabanından veri çekmek için:
 *   useState(data) + useState(loading) + useEffect(fetch...)
 * yazmamız gerekirdi.
 *
 * Next.js Server Component'lerde ise bileşenin başına sadece `async` yazıp
 * doğrudan `await` ile veri çekebiliriz!
 *
 * Veri gelene kadar Next.js otomatik olarak aynı klasördeki
 * `app/veri-cekme/loading.js` dosyasını ekranda gösterir.
 */

// Her ziyarette verinin sunucuda yeniden çekilmesini sağlar (önbelleği kapatır)
export const dynamic = "force-dynamic";

export const metadata = {
  title: "Sunucuda Veri Çekme | Next.js Öğren",
  description: "Next.js async Server Component ve loading.js örneği.",
};

// Veritabanı veya harici bir API isteğini taklit eden yardımcı fonksiyon
async function sunucudanOrnekVeriGetir() {
  // loading.js ekranını net görebilmeniz için 1.2 saniye yapay bekleme ekledik
  await new Promise((coz) => setTimeout(coz, 1200));

  const cekilmeSaati = new Date().toLocaleTimeString("tr-TR");

  return {
    cekilmeSaati,
    ipuclari: [
      {
        id: 1,
        baslik: "useEffect Gerekmez",
        detay:
          "Server Component fonksiyonunu 'async' yaparak doğrudan 'await fetch(...)' yazabilirsiniz.",
      },
      {
        id: 2,
        baslik: "Otomatik loading.js Desteği",
        detay:
          "Aynı klasörde loading.js varsa, await bitene kadar kullanıcıya otomatik yükleniyor ekranı gösterilir.",
      },
      {
        id: 3,
        baslik: "Daha Hızlı ve Güvenli",
        detay:
          "API anahtarları ve veritabanı bağlantıları sunucuda kalır; tarayıcıya sadece hazır HTML gönderilir.",
      },
    ],
  };
}

// DİKKAT: React bileşenimiz doğrudan `async function`!
export default async function VeriCekmeSayfasi() {
  // Sunucuda verinin gelmesini bekliyoruz (beklerken loading.js görünür)
  const veri = await sunucudanOrnekVeriGetir();

  return (
    <div>
      <span className="etiket etiket-yesil">
        Async Server Component + loading.js
      </span>
      <h1 style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>
        Sunucuda Veri Çekme (Data Fetching)
      </h1>
      <p style={{ color: "var(--metin-soluk)", marginBottom: "1.5rem" }}>
        Az önce kısa bir <strong>&quot;Sunucudan veriler çekiliyor...&quot;</strong>{" "}
        ekranı gördünüz! İşte o ekran{" "}
        <code className="satir-ici-kod">app/veri-cekme/loading.js</code>{" "}
        dosyasıydı. Veri hazır olunca Next.js otomatik olarak bu sayfayı gösterdi.
      </p>

      <div className="bilgi-kutusu">
        <strong>Verinin Sunucuda Hazırlandığı Saat:</strong>{" "}
        <code className="satir-ici-kod">{veri.cekilmeSaati}</code> — Sayfayı
        yenilerseniz (F5) tekrar sunucudan taze veri çekilir.
      </div>

      {/* Sunucudan gelen verileri listeliyoruz */}
      <div className="kart-izgara" style={{ marginBottom: "1.75rem" }}>
        {veri.ipuclari.map((ipucu) => (
          <div key={ipucu.id} className="kart">
            <span className="etiket">Avantaj #{ipucu.id}</span>
            <h3>{ipucu.baslik}</h3>
            <p>{ipucu.detay}</p>
          </div>
        ))}
      </div>

      {/* Bu sayfanın arkasındaki basit kod mantığı */}
      <div className="kart">
        <h2>Bu Sayfa Nasıl Çalışıyor?</h2>
        <pre className="kod-blogu">{`// Dosya: app/veri-cekme/page.js

export default async function VeriCekmeSayfasi() {
  // 1. Bileşen 'async' olduğu için doğrudan 'await' kullanabiliriz!
  const veri = await sunucudanOrnekVeriGetir();

  // 2. Veri hazır olunca doğrudan ekrana basarız (useState / useEffect yok!)
  return <div>Çekilme Saati: {veri.cekilmeSaati}</div>;
}`}</pre>
      </div>
    </div>
  );
}
