"use client";

/**
 * components/AcilirKodKarti.js - Açılır / Kapanır Canlı Kaynak Kod Kartı
 *
 * NEDEN `"use client"` YAZDIK?
 * Çünkü kullanıcının kartı açıp kapatması (`acikMi`), birden fazla dosya varsa
 * sekmeler arasında geçiş yapması (`aktifIndex`) ve "Kopyala" butonuna basması
 * tarayıcı etkileşimi (`useState`) gerektirir.
 *
 * DİKKAT: Dosyaların içeriği tarayıcıda okunmaz!
 * Sunucudaki Server Component (`app/dersler/[slug]/page.js`) dosyaları
 * `lib/dosyaOku.js` ile okuyup bu bileşene `dosyalar` prop'u olarak gönderir.
 */

import { useState } from "react";

const GITHUB_REPO_URL = "https://github.com/ersinbulut/NextjsOgren/blob/main";

export default function AcilirKodKarti({ ilgiliDosyaMetni, dosyalar = [] }) {
  const [acikMi, setAcikMi] = useState(false);
  const [aktifIndex, setAktifIndex] = useState(0);
  const [kopyalandiMi, setKopyalandiMi] = useState(false);

  const aktifDosya = dosyalar[aktifIndex] || null;

  async function koduKopyala() {
    if (!aktifDosya) return;
    try {
      await navigator.clipboard.writeText(aktifDosya.icerik);
      setKopyalandiMi(true);
      setTimeout(() => setKopyalandiMi(false), 1800);
    } catch {
      // Tarayıcı pano izni vermezse sessizce geç
    }
  }

  return (
    <div className="acilir-kod-karti">
      {/* Üst Başlık: Tıklanınca açılır/kapanır */}
      <button
        type="button"
        className="acilir-kod-baslik"
        onClick={() => setAcikMi((onceki) => !onceki)}
        aria-expanded={acikMi}
      >
        <div className="acilir-kod-ozet">
          <div style={{ fontWeight: 700, color: "var(--metin)" }}>
            Bu projede hangi dosyaya bakmalısın?
          </div>
          <div style={{ fontSize: "0.9rem", color: "var(--metin-soluk)", marginTop: "0.2rem" }}>
            <code className="satir-ici-kod">{ilgiliDosyaMetni}</code> — Gerçek proje kodunu
            buradan açıp Türkçe yorum satırlarıyla inceleyebilirsin.
          </div>
        </div>

        <span className="acilir-kod-tetik">
          {acikMi ? "Kodu Gizle ▲" : "Kodu Göster ▼"}
        </span>
      </button>

      {/* Açılır İçerik Alanı */}
      {acikMi && aktifDosya && (
        <div className="acilir-kod-govde">
          {/* Birden fazla dosya varsa sekme çubuğu */}
          <div className="kod-sekme-cubugu">
            <div className="kod-sekmeler">
              {dosyalar.map((dosya, index) => (
                <button
                  key={dosya.yol}
                  type="button"
                  className={
                    index === aktifIndex
                      ? "kod-sekme kod-sekme-aktif"
                      : "kod-sekme"
                  }
                  onClick={() => {
                    setAktifIndex(index);
                    setKopyalandiMi(false);
                  }}
                >
                  {dosya.yol}
                </button>
              ))}
            </div>

            <div className="kod-araclar">
              <span style={{ fontSize: "0.8rem", color: "var(--metin-soluk)" }}>
                {aktifDosya.satirSayisi} satır
              </span>
              <button
                type="button"
                className="kod-mini-buton"
                onClick={koduKopyala}
              >
                {kopyalandiMi ? "Kopyalandı ✓" : "Kopyala"}
              </button>
              <a
                href={`${GITHUB_REPO_URL}/${aktifDosya.yol}`}
                target="_blank"
                rel="noreferrer"
                className="kod-mini-buton"
              >
                GitHub ↗
              </a>
            </div>
          </div>

          {/* Gerçek Kaynak Kod Bloğu */}
          <pre className="kod-blogu acilir-kod-pre">{aktifDosya.icerik}</pre>
        </div>
      )}
    </div>
  );
}
