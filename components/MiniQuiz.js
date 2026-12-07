"use client";

/**
 * components/MiniQuiz.js - Etkileşimli Next.js Mini Testi
 *
 * Bu bileşen de kullanıcı tıklamalarını ve puanı takip ettiği için
 * bir Client Component'tir ("use client").
 *
 * Dikkat: Quiz soruları `data/dersler.js` dosyasından alınır,
 * ama bu bileşen bir Server Component (app/page.js) içine rahatlıkla
 * yerleştirilebilir!
 */

import { useState } from "react";
import { quizSorulari } from "@/data/dersler";

export default function MiniQuiz({
  sorular = quizSorulari,
  konuAdi = "Next.js",
}) {
  // Hangi soruda olduğumuzu tutar (0'dan başlar)
  const [soruIndex, setSoruIndex] = useState(0);
  // Kullanıcının seçtiği şıkkı tutar (henüz seçmediyse null)
  const [secilenIndex, setSecilenIndex] = useState(null);
  // Doğru cevap sayısı
  const [puan, setPuan] = useState(0);
  // Quiz bitti mi?
  const [bittiMi, setBittiMi] = useState(false);

  const mevcutSoru = sorular[soruIndex];

  // Kullanıcı bir şıkka tıkladığında çalışır
  function secenekSec(index) {
    // Zaten cevap verdiyse tekrar seçemesin
    if (secilenIndex !== null) return;

    setSecilenIndex(index);
    if (index === mevcutSoru.dogruIndex) {
      setPuan((eskiPuan) => eskiPuan + 1);
    }
  }

  // Sonraki soruya geçer veya testi bitirir
  function sonrakiSoru() {
    if (soruIndex + 1 < sorular.length) {
      setSoruIndex((i) => i + 1);
      setSecilenIndex(null);
    } else {
      setBittiMi(true);
    }
  }

  // Testi en baştan başlatır
  function yenidenBasla() {
    setSoruIndex(0);
    setSecilenIndex(null);
    setPuan(0);
    setBittiMi(false);
  }

  // Test bittiyse sonuç ekranını göster
  if (bittiMi) {
    return (
      <div className="kart" style={{ textAlign: "center", padding: "2rem" }}>
        <span className="etiket etiket-yesil">Quiz Tamamlandı!</span>
        <h3 style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>
          Skorunuz: {puan} / {sorular.length}
        </h3>
        <p style={{ marginBottom: "1.25rem" }}>
          {puan === sorular.length
            ? `Harikasınız! ${konuAdi} temel kavramlarını tamamen kaptınız!`
            : "Çok iyi gidiyorsunuz! Derslere göz atıp tekrar deneyebilirsiniz."}
        </p>
        <button
          type="button"
          className="buton buton-ana"
          onClick={yenidenBasla}
        >
          Testi Tekrar Çöz
        </button>
      </div>
    );
  }

  return (
    <div className="kart">
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "0.75rem",
          flexWrap: "wrap",
          gap: "0.5rem",
        }}
      >
        <span className="etiket">
          Soru {soruIndex + 1} / {sorular.length}
        </span>
        <span style={{ color: "var(--metin-soluk)", fontSize: "0.9rem" }}>
          Doğru: <strong style={{ color: "var(--yesil)" }}>{puan}</strong>
        </span>
      </div>

      <h3 style={{ marginBottom: "1rem", fontSize: "1.15rem" }}>
        {mevcutSoru.soru}
      </h3>

      {/* Şıklar */}
      <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
        {mevcutSoru.secenekler.map((secenek, index) => {
          let sinif = "quiz-secenek";

          // Cevap verildiyse doğru ve yanlış şıkları renklendir
          if (secilenIndex !== null) {
            if (index === mevcutSoru.dogruIndex) {
              sinif += " quiz-dogru";
            } else if (index === secilenIndex) {
              sinif += " quiz-yanlis";
            }
          }

          return (
            <button
              key={index}
              type="button"
              className={sinif}
              disabled={secilenIndex !== null}
              onClick={() => secenekSec(index)}
            >
              <strong>{String.fromCharCode(65 + index)})</strong> {secenek}
            </button>
          );
        })}
      </div>

      {/* Cevap açıklaması ve Sonraki Soru butonu */}
      {secilenIndex !== null && (
        <div style={{ marginTop: "1rem" }}>
          <div className="ipucu-kutusu" style={{ margin: "0 0 1rem 0" }}>
            <strong>
              {secilenIndex === mevcutSoru.dogruIndex
                ? "Doğru cevap! "
                : "Yanlış cevap. "}
            </strong>
            {mevcutSoru.aciklama}
          </div>
          <button
            type="button"
            className="buton buton-ana"
            onClick={sonrakiSoru}
          >
            {soruIndex + 1 < sorular.length
              ? "Sonraki Soru →"
              : "Sonucu Gör"}
          </button>
        </div>
      )}
    </div>
  );
}
