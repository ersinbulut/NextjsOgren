"use client";

/**
 * components/SayacOrnegi.js - Etkileşimli Client Component Örneği
 *
 * EN ÜSTTEKİ `"use client";` SATIRINA DİKKAT!
 * Bu tek satır, Next.js'e şunu söyler:
 * "Bu bileşende tıklama (onClick) ve durum yönetimi (useState) var.
 *  O yüzden bunu kullanıcının tarayıcısında çalıştır!"
 *
 * Eğer `"use client";` satırını silerseniz Next.js hemen hata verir,
 * çünkü `useState` sadece Client Component'lerde çalışabilir.
 */

import { useState } from "react";

export default function SayacOrnegi() {
  // React state (durum) tanımlıyoruz: sayı değiştikçe ekran otomatik güncellenir
  const [sayi, setSayi] = useState(0);
  const [mesaj, setMesaj] = useState("Bir butona tıklayıp tarayıcı etkileşimini test edin!");

  function artir() {
    const yeniSayi = sayi + 1;
    setSayi(yeniSayi);
    setMesaj(`Tarayıcı (Client) anında güncellendi! Yeni değer: ${yeniSayi}`);
  }

  function azalt() {
    const yeniSayi = sayi - 1;
    setSayi(yeniSayi);
    setMesaj(`Sayaç azaltıldı! Yeni değer: ${yeniSayi}`);
  }

  function sifirla() {
    setSayi(0);
    setMesaj("Sayaç sıfırlandı.");
  }

  return (
    <div className="kart" style={{ borderColor: "rgba(167, 139, 250, 0.45)" }}>
      <span className="etiket etiket-mor">Client Component (&quot;use client&quot;)</span>
      <h3>Tarayıcıda Çalışan Etkileşimli Sayaç</h3>
      <p style={{ marginBottom: "1rem" }}>
        Bu kutu <code className="satir-ici-kod">components/SayacOrnegi.js</code>{" "}
        dosyasıdır. <code className="satir-ici-kod">useState</code> ve{" "}
        <code className="satir-ici-kod">onClick</code> kullandığı için Client
        Component olarak işaretlenmiştir.
      </p>

      {/* Güncel sayaç değeri */}
      <div
        style={{
          fontSize: "2.4rem",
          fontWeight: 800,
          color: "var(--mor)",
          textAlign: "center",
          padding: "0.75rem",
          background: "var(--bg-kod)",
          borderRadius: "10px",
          marginBottom: "0.85rem",
        }}
      >
        {sayi}
      </div>

      {/* Etkileşimli butonlar */}
      <div className="buton-grubu" style={{ justifyContent: "center" }}>
        <button type="button" className="buton buton-ikincil" onClick={azalt}>
          -1 Azalt
        </button>
        <button type="button" className="buton buton-ana" onClick={artir}>
          +1 Artır
        </button>
        <button type="button" className="buton buton-ikincil" onClick={sifirla}>
          Sıfırla
        </button>
      </div>

      <p
        style={{
          marginTop: "0.9rem",
          fontSize: "0.88rem",
          color: "var(--yesil)",
          textAlign: "center",
        }}
      >
        {mesaj}
      </p>
    </div>
  );
}
