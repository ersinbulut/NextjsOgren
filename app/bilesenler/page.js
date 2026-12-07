/**
 * app/bilesenler/page.js - SERVER COMPONENT vs CLIENT COMPONENT KARŞILAŞTIRMASI
 * (URL: "/bilesenler")
 *
 * BU SAYFA BİR SERVER COMPONENT'TİR! (Üstünde "use client" yoktur.)
 *
 * Bakın neler yapabiliyoruz:
 * 1. `process.version` gibi SADECE Node.js sunucusunda var olan bilgilere
 *    doğrudan erişebiliyoruz! (Tarayıcıda `process.version` diye bir şey yoktur.)
 * 2. Sayfanın sunucuda oluşturulduğu anı kaydediyoruz.
 * 3. Sayfanın sağ tarafına ise bir Client Component olan `<SayacOrnegi />`
 *    bileşenini yerleştiriyoruz!
 *
 * İşte Next.js'in altın kuralı:
 * "Sayfanın kendisi Server Component kalsın, sadece etkileşim gereken küçük
 *  parçaları Client Component yap!"
 */

import SayacOrnegi from "@/components/SayacOrnegi";

// Her sayfa yenilemesinde sunucu saatini taze üretmek için dinamik mod açıyoruz
export const dynamic = "force-dynamic";

export const metadata = {
  title: "Server vs Client Component | Next.js Öğren",
  description: "Server Component ve Client Component farkını canlı görün.",
};

export default function BilesenlerSayfasi() {
  // Bu kod SADECE SUNUCUDA çalışır!
  // Tarayıcının Console'una değil, VS Code / PowerShell terminaline yazdırılır.
  const sunucuSaati = new Date().toLocaleTimeString("tr-TR");
  const nodeSurumu = process.version;
  const isletimSistemi = process.platform;

  return (
    <div>
      <span className="etiket">Next.js&apos;in En Önemli Kavramı</span>
      <h1 style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>
        Server Component vs Client Component
      </h1>
      <p style={{ color: "var(--metin-soluk)", marginBottom: "1.75rem" }}>
        Aşağıdaki iki kutu aynı sayfanın içinde yan yana duruyor ama{" "}
        <strong>farklı yerlerde</strong> çalışıyorlar! Sol kutu sunucuda, sağ
        kutu ise sizin tarayıcınızda çalışıyor.
      </p>

      {/* İKİ BİLEŞEN YAN YANA CANLI KARŞILAŞTIRMA */}
      <div className="iki-sutun" style={{ marginBottom: "2rem" }}>
        {/* SOL KUTU: SERVER COMPONENT */}
        <div className="kart" style={{ borderColor: "rgba(52, 211, 153, 0.45)" }}>
          <span className="etiket etiket-yesil">
            Server Component (Varsayılan)
          </span>
          <h3>Sunucuda Oluşturulan Alan</h3>
          <p style={{ marginBottom: "1rem" }}>
            Bu kutu doğrudan{" "}
            <code className="satir-ici-kod">app/bilesenler/page.js</code> içinde
            yazıldı. Üstünde <code className="satir-ici-kod">&quot;use client&quot;</code>{" "}
            olmadığı için <strong>sunucuda</strong> çalıştı ve tarayıcıya sadece
            saf HTML olarak geldi!
          </p>

          <div className="kod-blogu" style={{ marginBottom: "0.9rem" }}>
            <div>
              <strong>Sunucu Saati:</strong> {sunucuSaati}
            </div>
            <div>
              <strong>Sunucu Node.js Sürümü:</strong> {nodeSurumu}
            </div>
            <div>
              <strong>Sunucu İşletim Sistemi:</strong> {isletimSistemi}
            </div>
          </div>

          <p style={{ fontSize: "0.86rem", color: "var(--yesil)" }}>
            Sayfayı (F5) yenilerseniz sunucu saatinin güncellendiğini
            göreceksiniz. Sağdaki sayaca bastığınızda ise bu saat DEĞİŞMEZ!
          </p>
        </div>

        {/* SAĞ KUTU: CLIENT COMPONENT */}
        <SayacOrnegi />
      </div>

      {/* KARŞILAŞTIRMA TABLOSU / ÖZETİ */}
      <div className="kart">
        <h2 style={{ marginBottom: "0.75rem" }}>
          Ne Zaman Hangisini Kullanmalıyım?
        </h2>
        <div className="iki-sutun">
          <div>
            <h3 style={{ color: "var(--yesil)" }}>
              Server Component Kullan (Varsayılan):
            </h3>
            <ul className="madde-listesi">
              <li>Veritabanından veya API&apos;den veri çekerken</li>
              <li>Gizli anahtarları (API key, DB şifresi) kullanırken</li>
              <li>Blog yazısı, ürün bilgisi gibi statik/okunabilir içeriklerde</li>
              <li>SEO&apos;nun ve sayfa hızının önemli olduğu her yerde</li>
            </ul>
          </div>

          <div>
            <h3 style={{ color: "var(--mor)" }}>
              Client Component Kullan (&quot;use client&quot;):
            </h3>
            <ul className="madde-listesi">
              <li>
                <code className="satir-ici-kod">onClick</code>,{" "}
                <code className="satir-ici-kod">onChange</code> gibi kullanıcı
                tıklamaları ve form girişlerinde
              </li>
              <li>
                <code className="satir-ici-kod">useState</code>,{" "}
                <code className="satir-ici-kod">useEffect</code> gibi React
                hook&apos;ları gerektiğinde
              </li>
              <li>
                <code className="satir-ici-kod">localStorage</code>,{" "}
                <code className="satir-ici-kod">window</code> gibi tarayıcı
                API&apos;lerine erişirken
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
