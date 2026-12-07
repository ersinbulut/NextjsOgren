/**
 * app/loading.js - Genel Yükleniyor Ekranı
 *
 * Next.js'te özel dosya isimlerinden biridir!
 * Bir sayfa (page.js) sunucuda veri beklerken Next.js otomatik olarak
 * bu dosyayı ekranda gösterir. Sayfa hazır olunca kendiliğinden kaybolur.
 *
 * Ekstra useState(isLoading) yazmanıza gerek kalmaz!
 */

export default function Yukleniyor() {
  return (
    <div className="yukleniyor-kutu">
      <div className="doner-daire" />
      <h2>Sayfa yükleniyor...</h2>
      <p style={{ color: "var(--metin-soluk)", marginTop: "0.4rem" }}>
        Bu ekran <code className="satir-ici-kod">app/loading.js</code> dosyası
        sayesinde otomatik gösterildi.
      </p>
    </div>
  );
}
