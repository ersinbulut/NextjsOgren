/**
 * app/layout.js - KÖK DÜZEN (Root Layout)
 *
 * Bu dosya Next.js App Router'ın zorunlu ve en önemli dosyasıdır.
 * Uygulamadaki TÜM sayfalar bu bileşenin içindeki `{children}` alanına yerleşir.
 *
 * Neden çok kullanışlıdır?
 * - Üst menü (Navigasyon) ve alt bilgi (footer) buraya 1 kez yazılır.
 * - Kullanıcı sayfalar arasında gezerken üst menü yeniden yüklenmez!
 * - `globals.css` buraya eklenir, böylece stiller tüm projede çalışır.
 * - `metadata` nesnesi ile Google / SEO başlık ve açıklamaları kolayca ayarlanır.
 */

import "./globals.css";
import Navigasyon from "@/components/Navigasyon";

// Next.js bu 'metadata' nesnesini otomatik olarak <head> etiketlerine dönüştürür
export const metadata = {
  title: "Next.js & Vue.js Öğren | Türkçe Etkileşimli Rehber",
  description:
    "Next.js App Router ve Vue.js 3 kavramlarını en basit şekilde, Türkçe açıklamalar ve canlı örneklerle öğrenin.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <body>
        <div className="sayfa-kapsayici">
          {/* Her sayfada sabit kalacak üst menü */}
          <Navigasyon />

          {/*
            {children}: Kullanıcının o an açtığı sayfanın (page.js) içeriği
            otomatik olarak buraya yerleştirilir.
          */}
          <main className="ana-icerik">{children}</main>

          {/* Her sayfada sabit kalacak alt bilgi */}
          <footer className="alt-bilgi">
            <p>
              <strong>Next.js Öğrenme Rehberi</strong> — Her dosyanın içinde
              Türkçe açıklamalar bulunur. Kodu açıp okuyarak en hızlı şekilde
              öğrenebilirsiniz!
            </p>
          </footer>
        </div>
      </body>
    </html>
  );
}
