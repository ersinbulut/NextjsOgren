/**
 * lib/dosyaOku.js - Proje Kaynak Dosyalarını Sunucuda Okuyan Yardımcı
 *
 * Bu dosya SADECE SUNUCUDA (ve `next build` derleme aşamasında) çalışır.
 * Canlı sitede (Vercel) ziyaretçilerin VS Code açmadan gerçek proje kodlarını
 * görebilmesi için ilgili dosyaların içeriğini diskten okur.
 *
 * NEDEN `generateStaticParams` İLE ÇOK UYUMLU?
 * Ders detay sayfaları (`app/dersler/[slug]/page.js`) `generateStaticParams()`
 * ile derleme anında (build time) statik olarak oluşturulduğu için,
 * bu fonksiyon tüm kaynak dosyaları derleme sırasında güvenle okuyup
 * sayfanın içine gömer. Böylece canlıda hem anında açılır hem de dosya
 * bulunamadı hatası yaşanmaz!
 */

import fs from "node:fs/promises";
import path from "node:path";

export async function projeDosyalariniOku(dosyaYollari = []) {
  const projeKok = process.cwd();

  const sonuclar = await Promise.all(
    dosyaYollari.map(async (goreliYol) => {
      // Güvenlik: proje klasörü dışına çıkılmasını engelliyoruz
      // /*turbopackIgnore: true*/ -> Tüm projenin sunucu paketine gereksiz kopyalanmasını önler
      // (Ders sayfaları derleme anında generateStaticParams ile statik üretilir)
      const tamYol = path.resolve(/*turbopackIgnore: true*/ projeKok, goreliYol);
      if (!tamYol.startsWith(projeKok)) {
        return {
          yol: goreliYol,
          satirSayisi: 0,
          icerik: "// Geçersiz dosya yolu.",
        };
      }

      try {
        const icerik = await fs.readFile(tamYol, "utf-8");
        const satirSayisi = icerik.split(/\r?\n/).length;
        return {
          yol: goreliYol,
          satirSayisi,
          icerik,
        };
      } catch {
        return {
          yol: goreliYol,
          satirSayisi: 1,
          icerik: `// "${goreliYol}" dosyası okunamadı.`,
        };
      }
    })
  );

  return sonuclar;
}
