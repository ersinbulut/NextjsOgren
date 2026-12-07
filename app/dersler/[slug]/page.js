/**
 * app/dersler/[slug]/page.js - DİNAMİK ROTA SAYFASI
 *
 * URL Örnekleri:
 * - /dersler/klasor-tabanli-yonlendirme  -> slug = "klasor-tabanli-yonlendirme"
 * - /dersler/dinamik-rotalar             -> slug = "dinamik-rotalar"
 * - /dersler/api-rotalari-backend        -> slug = "api-rotalari-backend"
 *
 * Klasör adının `[slug]` şeklinde köşeli parantezle yazılması,
 * Next.js'e "buraya hangi metin gelirse gelsin bu dosyayı aç ve o metni
 * bana `params` içinde ver" demektir!
 *
 * ÖNEMLİ NOT (Next.js 15+):
 * `params` artık bir Promise'dir. Bu yüzden bileşeni `async` yapıp
 * `const { slug } = await params;` şeklinde okuyoruz.
 */

import Link from "next/link";
import { notFound } from "next/navigation";
import { dersler } from "@/data/dersler";
import { projeDosyalariniOku } from "@/lib/dosyaOku";
import AcilirKodKarti from "@/components/AcilirKodKarti";

/**
 * generateStaticParams: Tüm ders sayfalarını derleme anında (build time)
 * önceden statik olarak üretir (SSG - Static Site Generation).
 * Böylece hem sayfalar ışık hızında açılır hem de proje kaynak dosyaları
 * Vercel'de canlı yayında sorunsuzca okunup sayfaya gömülür!
 */
export function generateStaticParams() {
  return dersler.map((ders) => ({
    slug: ders.slug,
  }));
}

/**
 * generateMetadata: Dinamik sayfalar için SEO başlığını (sekme adını)
 * o an açılan derse göre dinamik olarak ayarlar!
 */
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const ders = dersler.find((d) => d.slug === slug);

  if (!ders) {
    return { title: "Ders Bulunamadı | Next.js Öğren" };
  }

  return {
    title: `Ders ${ders.numara}: ${ders.baslik} | Next.js Öğren`,
    description: ders.kisaAciklama,
  };
}

export default async function DersDetaySayfasi({ params }) {
  // 1. URL'deki dinamik [slug] değerini alıyoruz
  const { slug } = await params;

  // 2. Bu slug'a karşılık gelen dersi buluyoruz
  const dersIndex = dersler.findIndex((d) => d.slug === slug);
  const ders = dersler[dersIndex];

  // 3. Eğer böyle bir ders yoksa Next.js'in notFound() fonksiyonunu çağırıyoruz
  //    Bu işlem otomatik olarak app/not-found.js (404) sayfasını gösterir!
  if (!ders) {
    notFound();
  }

  // 4. Bu derse ait gerçek proje dosyalarını sunucuda/derlemede okuyoruz
  const dosyaIcerikleri = await projeDosyalariniOku(ders.ilgiliDosyalar);

  // Önceki ve sonraki dersleri hesaplıyoruz (kolay gezinme için)
  const oncekiDers = dersIndex > 0 ? dersler[dersIndex - 1] : null;
  const sonrakiDers =
    dersIndex < dersler.length - 1 ? dersler[dersIndex + 1] : null;

  return (
    <div>
      {/* Geri dönüş bağlantısı */}
      <div style={{ marginBottom: "1rem" }}>
        <Link
          href="/dersler"
          style={{ color: "var(--vurgu)", fontSize: "0.92rem", fontWeight: 600 }}
        >
          ← Tüm Derslere Dön
        </Link>
      </div>

      {/* Ders Başlığı ve Meta Bilgileri */}
      <div className="kart" style={{ marginBottom: "1.5rem" }}>
        <div
          style={{
            display: "flex",
            gap: "0.5rem",
            flexWrap: "wrap",
            marginBottom: "0.75rem",
          }}
        >
          <span className="etiket" style={{ marginBottom: 0 }}>
            Ders {ders.numara} / {dersler.length}
          </span>
          <span className="etiket etiket-yesil" style={{ marginBottom: 0 }}>
            {ders.zorluk}
          </span>
          <span className="etiket etiket-mor" style={{ marginBottom: 0 }}>
            Dinamik Parametre: slug = &quot;{slug}&quot;
          </span>
        </div>

        <h1 style={{ fontSize: "1.95rem", marginBottom: "0.7rem" }}>
          {ders.baslik}
        </h1>
        <p style={{ fontSize: "1.03rem", color: "var(--metin)" }}>{ders.ozet}</p>

        {/* Açılır Kart: Canlı sitede gerçek proje dosyalarının kodlarını gösterir */}
        <AcilirKodKarti
          ilgiliDosyaMetni={ders.ilgiliDosya}
          dosyalar={dosyaIcerikleri}
        />
      </div>

      {/* Önemli Maddeler */}
      <div className="kart" style={{ marginBottom: "1.5rem" }}>
        <h2>Bilmen Gereken Temel Noktalar</h2>
        <ul className="madde-listesi">
          {ders.maddeler.map((madde, index) => (
            <li key={index}>{madde}</li>
          ))}
        </ul>
      </div>

      {/* Kod Örneği */}
      <div className="kart" style={{ marginBottom: "1.5rem" }}>
        <h2>En Basit Kod Örneği</h2>
        <pre className="kod-blogu">{ders.kodOrnegi}</pre>

        <div className="ipucu-kutusu" style={{ marginBottom: 0 }}>
          <strong>Pratik İpucu:</strong> {ders.ipucu}
        </div>
      </div>

      {/* Önceki / Sonraki Ders Geçiş Butonları */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          gap: "1rem",
          flexWrap: "wrap",
        }}
      >
        {oncekiDers ? (
          <Link
            href={`/dersler/${oncekiDers.slug}`}
            className="buton buton-ikincil"
          >
            ← Ders {oncekiDers.numara}: {oncekiDers.baslik}
          </Link>
        ) : (
          <span />
        )}

        {sonrakiDers ? (
          <Link
            href={`/dersler/${sonrakiDers.slug}`}
            className="buton buton-ana"
          >
            Ders {sonrakiDers.numara}: {sonrakiDers.baslik} →
          </Link>
        ) : (
          <Link href="/" className="buton buton-ana">
            Ana Sayfadaki Mini Quiz&apos;i Çöz →
          </Link>
        )}
      </div>
    </div>
  );
}
