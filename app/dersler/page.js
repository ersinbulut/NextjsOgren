/**
 * app/dersler/page.js - DERSLER LİSTESİ SAYFASI (URL: "/dersler")
 *
 * `app/dersler/page.js` oluşturduğumuz anda "/dersler" rotası hazır olur.
 * Bu sayfa bir Server Component'tir ve `data/dersler.js` içindeki dersleri
 * listeleyerek her birini dinamik rota sayfasına (`/dersler/[slug]`) bağlar.
 */

import Link from "next/link";
import { dersler } from "@/data/dersler";

// Her sayfa kendi SEO başlığını (title) bu şekilde özelleştirebilir!
export const metadata = {
  title: "Dersler | Next.js Öğren",
  description: "Adım adım Next.js App Router Türkçe ders listesi.",
};

export default function DerslerSayfasi() {
  return (
    <div>
      <span className="etiket">Klasör Tabanlı Rota: /dersler</span>
      <h1 style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>
        Next.js Temel Dersleri
      </h1>
      <p style={{ color: "var(--metin-soluk)", marginBottom: "1.75rem" }}>
        Bu sayfa <code className="satir-ici-kod">app/dersler/page.js</code>{" "}
        dosyası tarafından oluşturulur. Aşağıdaki kartlardan birine tıkladığınızda
        tek bir şablon dosya olan{" "}
        <code className="satir-ici-kod">app/dersler/[slug]/page.js</code>{" "}
        devreye girer.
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
                marginBottom: "0.7rem",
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
            <p style={{ marginBottom: "0.9rem" }}>{ders.kisaAciklama}</p>

            <div style={{ fontSize: "0.82rem", color: "var(--vurgu)" }}>
              İncelenecek dosya: <code className="satir-ici-kod">{ders.ilgiliDosya}</code>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
