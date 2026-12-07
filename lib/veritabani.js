/**
 * lib/veritabani.js - Kalıcı Mini Veritabanı Katmanı (Data Access Layer)
 *
 * NEDEN BU DOSYA VAR?
 * Bu dosya SADECE SUNUCUDA (Node.js) çalışır! Tarayıcıya asla gönderilmez.
 *
 * Öğrenirken Docker, PostgreSQL veya ekstra sürücü kurmakla uğraşmaman için
 * verileri proje içindeki `data/gorevler.json` dosyasına kalıcı olarak yazar.
 * Yani sunucuyu kapatıp açsan bile eklediğin görevler SİLİNMEZ!
 *
 * GERÇEK PROJEYE GEÇERKEN NE DEĞİŞİR?
 * Gerçek bir projede (PostgreSQL, MySQL, MongoDB, SQLite) sadece bu dosyanın
 * içindeki `fs.readFile / fs.writeFile` satırlarını Prisma veya Drizzle sorgularıyla
 * değiştirirsin:
 *
 *   Örn (Prisma ile):
 *   export async function gorevleriGetir() {
 *     return await prisma.gorev.findMany({ orderBy: { id: "desc" } });
 *   }
 *
 * Sayfaların (`page.js`) ve Server Actions (`actions.js`) kodların HİÇ DEĞİŞMEZ!
 * İşte temiz mimarinin (Veri Erişim Katmanı) gücü budur.
 */

import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";

// Vercel gibi sunucusuz (serverless) ortamlarda proje klasörü salt-okunurdur (read-only);
// sadece geçici `/tmp` klasörüne yazma izni vardır.
// Yerel bilgisayarda `data/gorevler.json`, Vercel'de ise `os.tmpdir()` kullanılır.
// (Gerçek canlı projelerde kalıcı depolama için Vercel Postgres / Neon / Supabase kullanılır.)
const VERITABANI_YOLU = process.env.VERCEL
  ? path.join(os.tmpdir(), "nextjs-ogren-gorevler.json")
  : path.join(process.cwd(), "data", "gorevler.json");

// Dosya henüz yoksa başlangıçta oluşturulacak örnek kayıtlar
const VARSAYILAN_GOREVLER = [
  {
    id: 1,
    baslik: "app/ klasör yapısını ve page.js mantığını incele",
    kategori: "Temel",
    tamamlandi: true,
    tarih: "Başlangıç görevi",
  },
  {
    id: 2,
    baslik: "Server Actions ile form gönderip data/gorevler.json dosyasını kontrol et",
    kategori: "Pratik",
    tamamlandi: false,
    tarih: "Başlangıç görevi",
  },
  {
    id: 3,
    baslik: "Sunucuyu kapatıp aç ve verilerin kalıcı olduğunu gör",
    kategori: "Orta",
    tamamlandi: false,
    tarih: "Başlangıç görevi",
  },
];

// Veritabanı dosyasının var olduğundan emin olur, yoksa oluşturur
async function dosyayiHazirla() {
  try {
    await fs.access(VERITABANI_YOLU);
  } catch {
    await fs.mkdir(path.dirname(VERITABANI_YOLU), { recursive: true });
    await fs.writeFile(
      VERITABANI_YOLU,
      JSON.stringify(VARSAYILAN_GOREVLER, null, 2),
      "utf-8"
    );
  }
}

/**
 * READ (Okuma): Tüm görevleri diskteki JSON veritabanından okur.
 */
export async function gorevleriGetir() {
  await dosyayiHazirla();
  const hamMetin = await fs.readFile(VERITABANI_YOLU, "utf-8");
  return JSON.parse(hamMetin);
}

/**
 * CREATE (Ekleme): Yeni görevi veritabanına kaydeder ve eklenen kaydı döndürür.
 */
export async function gorevEkle({ baslik, kategori }) {
  const gorevler = await gorevleriGetir();

  // En büyük ID'yi bulup 1 artırıyoruz (veritabanındaki AUTO_INCREMENT mantığı)
  const enBuyukId = gorevler.reduce((maks, g) => Math.max(maks, g.id), 0);

  const yeniGorev = {
    id: enBuyukId + 1,
    baslik,
    kategori,
    tamamlandi: false,
    tarih: new Date().toLocaleTimeString("tr-TR"),
  };

  const guncelListe = [yeniGorev, ...gorevler];
  await fs.writeFile(
    VERITABANI_YOLU,
    JSON.stringify(guncelListe, null, 2),
    "utf-8"
  );

  return yeniGorev;
}

/**
 * UPDATE (Güncelleme): Verilen ID'deki görevin tamamlandı durumunu tersine çevirir.
 */
export async function gorevDurumDegistir(id) {
  const gorevler = await gorevleriGetir();
  const guncelListe = gorevler.map((gorev) =>
    gorev.id === id ? { ...gorev, tamamlandi: !gorev.tamamlandi } : gorev
  );

  await fs.writeFile(
    VERITABANI_YOLU,
    JSON.stringify(guncelListe, null, 2),
    "utf-8"
  );
}

/**
 * DELETE (Silme): Verilen ID'deki görevi veritabanından kalıcı olarak siler.
 */
export async function gorevSil(id) {
  const gorevler = await gorevleriGetir();
  const guncelListe = gorevler.filter((gorev) => gorev.id !== id);

  await fs.writeFile(
    VERITABANI_YOLU,
    JSON.stringify(guncelListe, null, 2),
    "utf-8"
  );
}
