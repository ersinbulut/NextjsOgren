/**
 * app/vue/dersler/[slug]/page.js - DİNAMİK VUE.JS DERS DETAY SAYFASI
 *
 * URL Örnekleri:
 * - /vue/dersler/vue-tek-dosya-bileseni-sfc
 * - /vue/dersler/reaktivite-ref-ve-reactive
 * - /vue/dersler/v-model-ile-form-yonetimi
 *
 * `generateStaticParams()` sayesinde 8 Vue.js dersinin tamamı derleme anında
 * statik HTML olarak üretilir ve `vue-ornekler/*.vue` dosyalarının gerçek kodu
 * `<AcilirKodKarti />` içine gömülür!
 */

import Link from "next/link";
import { notFound } from "next/navigation";
import { vueDersler } from "@/data/vueDersler";
import { projeDosyalariniOku } from "@/lib/dosyaOku";
import AcilirKodKarti from "@/components/AcilirKodKarti";

// Tüm Vue ders sayfalarını derleme anında statik üretir (SSG)
export function generateStaticParams() {
  return vueDersler.map((ders) => ({
    slug: ders.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const ders = vueDersler.find((d) => d.slug === slug);

  if (!ders) {
    return { title: "Vue Dersi Bulunamadı | Vue.js Öğren" };
  }

  return {
    title: `Vue Ders ${ders.numara}: ${ders.baslik} | Next.js & Vue Öğren`,
    description: ders.kisaAciklama,
  };
}

export default async function VueDersDetaySayfasi({ params }) {
  const { slug } = await params;
  const dersIndex = vueDersler.findIndex((d) => d.slug === slug);
  const ders = vueDersler[dersIndex];

  if (!ders) {
    notFound();
  }

  // Bu derse ait gerçek `.vue` dosyasını derleme anında okuyup açılır karta veriyoruz
  const dosyaIcerikleri = await projeDosyalariniOku(ders.ilgiliDosyalar);

  const oncekiDers = dersIndex > 0 ? vueDersler[dersIndex - 1] : null;
  const sonrakiDers =
    dersIndex < vueDersler.length - 1 ? vueDersler[dersIndex + 1] : null;

  return (
    <div>
      {/* Geri dönüş bağlantısı */}
      <div style={{ marginBottom: "1rem" }}>
        <Link
          href="/vue"
          style={{ color: "#42b883", fontSize: "0.92rem", fontWeight: 600 }}
        >
          ← Tüm Vue.js Derslerine Dön
        </Link>
      </div>

      {/* Ders Başlığı ve Açılır Gerçek .vue Kod Kartı */}
      <div className="kart" style={{ marginBottom: "1.5rem" }}>
        <div
          style={{
            display: "flex",
            gap: "0.5rem",
            flexWrap: "wrap",
            marginBottom: "0.75rem",
          }}
        >
          <span className="etiket etiket-yesil" style={{ marginBottom: 0 }}>
            Vue.js Ders {ders.numara} / {vueDersler.length}
          </span>
          <span className="etiket" style={{ marginBottom: 0 }}>
            {ders.zorluk} • {ders.sure}
          </span>
          <span className="etiket etiket-mor" style={{ marginBottom: 0 }}>
            Dinamik Rota: /vue/dersler/{slug}
          </span>
        </div>

        <h1 style={{ fontSize: "1.95rem", marginBottom: "0.7rem" }}>
          {ders.baslik}
        </h1>
        <p style={{ fontSize: "1.03rem", color: "var(--metin)" }}>{ders.ozet}</p>

        {/* Açılır Kart: Gerçek .vue dosyasını Türkçe yorumlarıyla gösterir */}
        <AcilirKodKarti
          ilgiliDosyaMetni={ders.ilgiliDosya}
          dosyalar={dosyaIcerikleri}
        />
      </div>

      {/* Next.js / React ile Karşılaştırma Kutusu */}
      <div
        className="kart"
        style={{
          marginBottom: "1.5rem",
          borderColor: "rgba(167, 139, 250, 0.45)",
        }}
      >
        <span className="etiket etiket-mor">React / Next.js ile Farkı</span>
        <p style={{ color: "var(--metin)", fontSize: "0.98rem" }}>
          {ders.reactKarsiligi}
        </p>
      </div>

      {/* Temel Maddeler */}
      <div className="kart" style={{ marginBottom: "1.5rem" }}>
        <h2>Bilmen Gereken Temel Noktalar</h2>
        <ul className="madde-listesi">
          {ders.maddeler.map((madde, index) => (
            <li key={index}>{madde}</li>
          ))}
        </ul>
      </div>

      {/* Kısa Kod Örneği ve Pratik İpucu */}
      <div className="kart" style={{ marginBottom: "1.5rem" }}>
        <h2>En Basit Kod Örneği</h2>
        <pre className="kod-blogu">{ders.kodOrnegi}</pre>

        <div className="ipucu-kutusu" style={{ marginBottom: 0 }}>
          <strong>Pratik İpucu:</strong> {ders.ipucu}
        </div>
      </div>

      {/* Önceki / Sonraki Vue Dersi */}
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
            href={`/vue/dersler/${oncekiDers.slug}`}
            className="buton buton-ikincil"
          >
            ← Vue Ders {oncekiDers.numara}: {oncekiDers.baslik}
          </Link>
        ) : (
          <span />
        )}

        {sonrakiDers ? (
          <Link
            href={`/vue/dersler/${sonrakiDers.slug}`}
            className="buton buton-vue"
          >
            Vue Ders {sonrakiDers.numara}: {sonrakiDers.baslik} →
          </Link>
        ) : (
          <Link href="/vue#vue-quiz" className="buton buton-vue">
            Vue.js Mini Quiz&apos;ini Çöz →
          </Link>
        )}
      </div>
    </div>
  );
}
