"use server";

/**
 * app/server-actions/actions.js - SERVER ACTIONS (Sunucu Fonksiyonları)
 *
 * EN ÜSTTEKİ `"use server";` SATIRINA DİKKAT!
 * Bu tek satır, bu dosyadaki TÜM fonksiyonların SADECE SUNUCUDA çalışmasını sağlar.
 *
 * NEDEN ÇOK GÜZEL?
 * 1. API route (`app/api/.../route.js`) yazmana ve `fetch()` atmana GEREK YOK!
 * 2. Formun `action={...}` özelliğine doğrudan bir sunucu fonksiyonu bağlarsın.
 * 3. Veritabanı kodları (`lib/veritabani.js`) tarayıcıya hiç gönderilmeden
 *    güvenle sunucuda çalışır.
 * 4. `revalidatePath("/server-actions")` çağırdığında Next.js, sayfayı sunucuda
 *    yeniden oluşturup güncel listeyi TEK İSTEKTE tarayıcıya gönderir!
 */

import { revalidatePath } from "next/cache";
import {
  gorevEkle,
  gorevDurumDegistir,
  gorevSil,
} from "@/lib/veritabani";

const GECERLI_KATEGORILER = ["Temel", "Orta", "Pratik"];

/**
 * 1. FORM İLE GÖREV EKLEME (useActionState ile uyumlu)
 *
 * `useActionState` ile kullanıldığında ilk parametre `oncekiDurum`,
 * ikinci parametre ise formdan otomatik gelen `formData` olur.
 */
export async function gorevEkleAction(oncekiDurum, formData) {
  // Form input'larının `name="..."` değerlerinden verileri okuyoruz
  const baslik = String(formData.get("baslik") || "").trim();
  const kategori = String(formData.get("kategori") || "Temel").trim();

  // SUNUCU TARAFI FORM DOĞRULAMA (Server-Side Validation)
  // Tarayıcıdaki HTML kuralları aşılabilir; bu yüzden sunucuda mutlaka kontrol edilir!
  if (baslik.length < 3) {
    return {
      basarili: false,
      hata: "Görev başlığı en az 3 karakter olmalıdır.",
      mesaj: "",
    };
  }

  if (baslik.length > 80) {
    return {
      basarili: false,
      hata: "Görev başlığı en fazla 80 karakter olabilir.",
      mesaj: "",
    };
  }

  if (!GECERLI_KATEGORILER.includes(kategori)) {
    return {
      basarili: false,
      hata: "Geçersiz bir kategori seçildi.",
      mesaj: "",
    };
  }

  // Geçerli veriyi kalıcı veritabanına (data/gorevler.json) kaydediyoruz
  const eklenen = await gorevEkle({ baslik, kategori });

  // Next.js'e "/server-actions" sayfasının verisinin değiştiğini bildiriyoruz.
  // Next.js sayfayı sunucuda yeniden çizip güncel listeyi ekrana anında yansıtır!
  revalidatePath("/server-actions");

  return {
    basarili: true,
    hata: "",
    mesaj: `#${eklenen.id} numaralı görev veritabanına (data/gorevler.json) kaydedildi!`,
  };
}

/**
 * 2. GÖREV DURUMUNU DEĞİŞTİRME (Tamamlandı <-> Bekliyor)
 *
 * Dikkat: Bu fonksiyon `.bind(null, gorev.id)` ile doğrudan bir Server Component
 * içindeki `<form action={...}>` butonundan çağrılır — Client Component bile gerekmez!
 */
export async function gorevDurumDegistirAction(id) {
  await gorevDurumDegistir(id);
  revalidatePath("/server-actions");
}

/**
 * 3. GÖREV SİLME
 */
export async function gorevSilAction(id) {
  await gorevSil(id);
  revalidatePath("/server-actions");
}
