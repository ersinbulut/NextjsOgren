/**
 * app/api-ornegi/page.js - BACKEND API TEST SAYFASI (URL: "/api-ornegi")
 *
 * Bu sayfa bir Server Component'tir ve içine etkileşimli `<ApiTestKutusu />`
 * Client Component'ini yerleştirir.
 *
 * Kullanıcı formdan yeni not eklediğinde istek doğrudan bu projenin içindeki
 * `app/api/notlar/route.js` dosyasına gider!
 */

import ApiTestKutusu from "@/components/ApiTestKutusu";

export const metadata = {
  title: "API Rotaları (Backend) | Next.js Öğren",
  description: "Next.js Route Handlers (GET, POST, DELETE) canlı örneği.",
};

export default function ApiOrnegiSayfasi() {
  return (
    <div>
      <span className="etiket etiket-turuncu">Full-Stack Next.js: Route Handlers</span>
      <h1 style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>
        Kendi Backend API&apos;niz (/api/notlar)
      </h1>
      <p style={{ color: "var(--metin-soluk)", marginBottom: "1.5rem" }}>
        Next.js&apos;te ayrı bir Express.js sunucusu kurmanıza gerek kalmadan{" "}
        <code className="satir-ici-kod">app/api/notlar/route.js</code> dosyası
        ile gerçek bir REST API oluşturabilirsiniz. Aşağıdan not ekleyip silerek{" "}
        <strong>GET, POST ve DELETE</strong> isteklerini canlı test edin!
      </p>

      {/* Canlı API Test Bileşeni (Client Component) */}
      <ApiTestKutusu />

      <div className="bilgi-kutusu" style={{ marginTop: "1.5rem" }}>
        <strong>Tarayıcıdan Doğrudan Açın:</strong>{" "}
        <a
          href="/api/notlar"
          target="_blank"
          rel="noreferrer"
          style={{ color: "var(--vurgu)", textDecoration: "underline", fontWeight: 600 }}
        >
          /api/notlar adresine yeni sekmede tıklayın →
        </a>{" "}
        Ham JSON çıktısını doğrudan görebilirsiniz!
      </div>
    </div>
  );
}
