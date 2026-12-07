"use client";

/**
 * components/Navigasyon.js - Üst Menü (Navbar) Bileşeni
 *
 * NEDEN "use client" YAZDIK?
 * Çünkü kullanıcının şu an hangi sayfada olduğunu anlamak için
 * Next.js'in `usePathname()` hook'unu kullanıyoruz.
 * Hook'lar (useState, useEffect, usePathname vb.) sadece tarayıcıda
 * çalışan Client Component'lerde kullanılabilir!
 *
 * ÖNEMLİ NEXT.JS KAVRAMI: <Link>
 * Normal HTML'deki <a href="..."> etiketi tüm sayfayı sıfırdan yeniler.
 * Next.js'in <Link href="..."> bileşeni ise sayfayı yenilemeden,
 * anında geçiş yapar (SPA hızı) ve bağlantıları arka planda önceden yükler.
 */

import Link from "next/link";
import { usePathname } from "next/navigation";

// Menüde görünecek sayfaların listesi
const menuOgeleri = [
  { href: "/", etiket: "Ana Sayfa" },
  { href: "/dersler", etiket: "Dersler" },
  { href: "/bilesenler", etiket: "Server vs Client" },
  { href: "/veri-cekme", etiket: "Veri Çekme" },
  { href: "/api-ornegi", etiket: "API Örneği" },
  { href: "/server-actions", etiket: "Server Actions & DB" },
];

export default function Navigasyon() {
  // Şu an tarayıcıda açık olan URL yolunu verir (örn: "/dersler")
  const mevcutYol = usePathname();

  return (
    <header className="ust-menu">
      <div className="ust-menu-ic">
        {/* Site Logosu - Tıklayınca ana sayfaya ("/") gider */}
        <Link href="/" className="logo">
          <span className="logo-rozet">NEXT</span>
          <span>Next.js Öğren</span>
        </Link>

        {/* Sayfa Bağlantıları */}
        <nav className="menu-linkler" aria-label="Ana Gezinme">
          {menuOgeleri.map((oge) => {
            // Ana sayfa için tam eşleşme, diğerleri için başlangıç eşleşmesi kontrolü
            // (Örn: /dersler/dinamik-rotalar sayfasındayken de "Dersler" aktif görünür)
            const aktifMi =
              oge.href === "/"
                ? mevcutYol === "/"
                : mevcutYol.startsWith(oge.href);

            return (
              <Link
                key={oge.href}
                href={oge.href}
                className={
                  aktifMi ? "menu-link menu-link-aktif" : "menu-link"
                }
              >
                {oge.etiket}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
