/**
 * app/api/notlar/route.js - BACKEND API ROTASI (Route Handler)
 * URL: /api/notlar
 *
 * Next.js sadece arayüz (Frontend) değil, aynı zamanda Backend de yazmanızı sağlar!
 * `page.js` HTML/UI sayfası döndürürken, `route.js` JSON verisi döndüren bir
 * Backend API endpoint'i oluşturur.
 *
 * Desteklediğimiz HTTP metotları:
 * - GET    /api/notlar         -> Tüm notları JSON olarak döndürür
 * - POST   /api/notlar         -> Yeni bir not ekler
 * - DELETE /api/notlar?id=1    -> Belirtilen id'deki notu siler
 *
 * NOT: Verileri şimdilik sunucu belleğinde (RAM) bir dizi içinde tutuyoruz.
 * Gerçek projelerde burada Prisma/Drizzle ile PostgreSQL veya MongoDB kullanılır.
 */

import { NextResponse } from "next/server";

// Başlangıç için 2 örnek not (sunucu yeniden başlayınca varsayılana döner)
let notlar = [
  {
    id: 1,
    metin: "app/ klasöründeki her klasör yeni bir URL rotası oluşturur.",
    saat: "Başlangıç notu",
  },
  {
    id: 2,
    metin: "Etkileşim gereken bileşenlerin en üstüne 'use client' yazılır.",
    saat: "Başlangıç notu",
  },
];

let sonrakiId = 3;

/**
 * GET İsteği: Tarayıcı veya başka bir uygulama `/api/notlar` adresini
 * çağırdığında tüm notları döndürür.
 */
export async function GET() {
  return NextResponse.json(
    {
      mesaj: "Notlar Next.js Backend API'den başarıyla getirildi!",
      toplam: notlar.length,
      notlar,
    },
    { status: 200 }
  );
}

/**
 * POST İsteği: İstemciden gelen JSON verisini (`{ metin: "..." }`) okur,
 * doğrulama yapar ve yeni notu listeye ekler.
 */
export async function POST(request) {
  try {
    // İstek gövdesindeki (body) JSON verisini okuyoruz
    const govde = await request.json();
    const metin = govde?.metin?.trim();

    // Basit doğrulama (validation)
    if (!metin) {
      return NextResponse.json(
        { hata: "Not metni boş olamaz!" },
        { status: 400 }
      );
    }

    const yeniNot = {
      id: sonrakiId++,
      metin,
      saat: new Date().toLocaleTimeString("tr-TR"),
    };

    // Yeni notu listenin en başına ekliyoruz
    notlar = [yeniNot, ...notlar];

    return NextResponse.json(
      {
        mesaj: "Yeni not başarıyla eklendi!",
        eklenen: yeniNot,
        notlar,
      },
      { status: 201 } // 201 = Created (Oluşturuldu)
    );
  } catch {
    return NextResponse.json(
      { hata: "Geçersiz JSON formatı gönderildi." },
      { status: 400 }
    );
  }
}

/**
 * DELETE İsteği: URL'deki `?id=2` parametresini okur ve o notu siler.
 */
export async function DELETE(request) {
  // URL sorgu parametresini (query param) okuyoruz
  const { searchParams } = new URL(request.url);
  const id = Number(searchParams.get("id"));

  if (!id) {
    return NextResponse.json(
      { hata: "Silmek için geçerli bir id parametresi gerekli (?id=1)." },
      { status: 400 }
    );
  }

  const oncekiUzunluk = notlar.length;
  notlar = notlar.filter((not) => not.id !== id);

  if (notlar.length === oncekiUzunluk) {
    return NextResponse.json(
      { hata: `#${id} numaralı not bulunamadı.` },
      { status: 404 }
    );
  }

  return NextResponse.json(
    {
      mesaj: `#${id} numaralı not silindi.`,
      notlar,
    },
    { status: 200 }
  );
}
