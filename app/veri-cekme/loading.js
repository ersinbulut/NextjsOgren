/**
 * app/veri-cekme/loading.js - BU SAYFAYA ÖZEL YÜKLENİYOR EKRANI
 *
 * Next.js'te `loading.js` dosyasını hangi klasöre koyarsanız, o klasördeki
 * `page.js` sunucuda veri beklerken otomatik olarak bu dosya gösterilir!
 *
 * `app/veri-cekme/page.js` içinde 1.2 saniyelik bir bekleme (gecikme) koyduk.
 * Bu sayede `/veri-cekme` sayfasına tıkladığınızda bu ekranın otomatik olarak
 * nasıl devreye girip sonra kaybolduğunu kendi gözünüzle göreceksiniz!
 */

export default function VeriCekmeYukleniyor() {
  return (
    <div className="yukleniyor-kutu">
      <div className="doner-daire" />
      <h2>Sunucudan veriler çekiliyor...</h2>
      <p style={{ color: "var(--metin-soluk)", marginTop: "0.5rem", maxWidth: "520px" }}>
        Şu an ekranda gördüğünüz bu tasarım{" "}
        <code className="satir-ici-kod">app/veri-cekme/loading.js</code>{" "}
        dosyasından geliyor. Hiç <code className="satir-ici-kod">useState</code>{" "}
        yazmadık; Next.js bunu otomatik gösterdi!
      </p>
    </div>
  );
}
