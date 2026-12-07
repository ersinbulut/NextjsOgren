/**
 * app/not-found.js - Özel 404 (Sayfa Bulunamadı) Sayfası
 *
 * Next.js'in özel dosya isimlerinden biridir!
 * İki durumda otomatik olarak devreye girer:
 * 1. Kullanıcı projede olmayan bir adrese giderse (örn: /olmayan-sayfa)
 * 2. Bir sayfa kodunda Next.js'in `notFound()` fonksiyonu çağrılırsa
 *    (örneğin app/dersler/[slug]/page.js içinde geçersiz bir ders adresi girilince).
 */

import Link from "next/link";

export default function SayfaBulunamadi() {
  return (
    <div
      className="kart"
      style={{ textAlign: "center", padding: "3rem 1.5rem", marginTop: "1rem" }}
    >
      <span className="etiket etiket-turuncu">404 - Özel Not Found Sayfası</span>
      <h1 style={{ fontSize: "2.2rem", marginBottom: "0.75rem" }}>
        Aradığınız sayfa bulunamadı
      </h1>
      <p
        style={{
          color: "var(--metin-soluk)",
          maxWidth: "560px",
          margin: "0 auto 1.5rem",
        }}
      >
        Tebrikler! Next.js&apos;in özel{" "}
        <code className="satir-ici-kod">app/not-found.js</code> dosyasını
        tetiklediniz. Projede olmayan bir URL&apos;e gidildiğinde Next.js
        otomatik olarak bu bileşeni gösterir.
      </p>
      <div className="buton-grubu" style={{ justifyContent: "center" }}>
        <Link href="/" className="buton buton-ana">
          Ana Sayfaya Dön
        </Link>
        <Link href="/dersler" className="buton buton-ikincil">
          Derslere Göz At
        </Link>
      </div>
    </div>
  );
}
