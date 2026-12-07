"use client";

/**
 * components/ServerActionForm.js - Modern Next.js Form Yönetimi (`useActionState`)
 *
 * NEDEN `"use client"` YAZDIK?
 * Çünkü sunucudan dönen hata / başarı mesajlarını ve "Kaydediliyor..." durumunu
 * ekranda anlık gösterebilmek için React 19'un `useActionState` hook'unu kullanıyoruz.
 *
 * NE KADAR SADE OLDUĞUNA BAKIN:
 * - `onSubmit`, `e.preventDefault()` YOK!
 * - `fetch("/api/...", { method: "POST" })` YOK!
 * - Manuel `useState(loading)` veya `useState(error)` YOK!
 *
 * `useActionState` bize şu 3 şeyi tek satırda verir:
 * 1. `durum`      -> Server Action'ın döndürdüğü son yanıt ({ basarili, hata, mesaj })
 * 2. `formAction` -> `<form action={formAction}>` içine vereceğimiz fonksiyon
 * 3. `bekliyor`   -> İşlem sunucuda sürerken `true`, bitince `false` olur
 */

import { useActionState, useEffect, useRef } from "react";
import { gorevEkleAction } from "@/app/server-actions/actions";

const BASLANGIC_DURUMU = {
  basarili: false,
  hata: "",
  mesaj: "",
};

export default function ServerActionForm() {
  const [durum, formAction, bekliyor] = useActionState(
    gorevEkleAction,
    BASLANGIC_DURUMU
  );

  // İşlem başarılı olunca form kutularını otomatik temizlemek için ref kullanıyoruz
  const formRef = useRef(null);

  useEffect(() => {
    if (durum.basarili) {
      formRef.current?.reset();
    }
  }, [durum]);

  return (
    <div className="kart" style={{ borderColor: "rgba(56, 189, 248, 0.45)" }}>
      <span className="etiket">useActionState + Server Action</span>
      <h3 style={{ marginBottom: "0.45rem" }}>Yeni Çalışma Görevi Ekle</h3>
      <p style={{ marginBottom: "1rem" }}>
        Bu form <code className="satir-ici-kod">fetch()</code> kullanmadan
        doğrudan <code className="satir-ici-kod">gorevEkleAction</code> sunucu
        fonksiyonunu çalıştırır. Sunucu doğrulamasını görmek için 1-2 harf yazıp
        göndermeyi de deneyin!
      </p>

      {/* action={formAction} ile doğrudan Server Action tetiklenir */}
      <form
        ref={formRef}
        action={formAction}
        style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}
      >
        <div>
          <label
            htmlFor="baslik"
            style={{
              display: "block",
              fontSize: "0.88rem",
              marginBottom: "0.35rem",
              color: "var(--metin-soluk)",
            }}
          >
            Görev Başlığı (en az 3 karakter)
          </label>
          <input
            id="baslik"
            name="baslik"
            type="text"
            className="girdi"
            placeholder="Örn: Prisma ile PostgreSQL bağlantısı dene"
            disabled={bekliyor}
          />
        </div>

        <div>
          <label
            htmlFor="kategori"
            style={{
              display: "block",
              fontSize: "0.88rem",
              marginBottom: "0.35rem",
              color: "var(--metin-soluk)",
            }}
          >
            Kategori
          </label>
          <select
            id="kategori"
            name="kategori"
            className="girdi"
            defaultValue="Temel"
            disabled={bekliyor}
          >
            <option value="Temel">Temel</option>
            <option value="Orta">Orta</option>
            <option value="Pratik">Pratik</option>
          </select>
        </div>

        <button
          type="submit"
          className="buton buton-ana"
          disabled={bekliyor}
        >
          {bekliyor ? "Sunucuya kaydediliyor..." : "Server Action ile Kaydet"}
        </button>

        {/* Sunucu tarafı doğrulama hatası */}
        {durum.hata && (
          <div
            style={{
              padding: "0.75rem 1rem",
              borderRadius: "10px",
              background: "rgba(248, 113, 113, 0.14)",
              border: "1px solid rgba(248, 113, 113, 0.4)",
              color: "#fecaca",
              fontSize: "0.9rem",
            }}
          >
            <strong>Sunucu Doğrulama Hatası:</strong> {durum.hata}
          </div>
        )}

        {/* Başarı mesajı */}
        {durum.mesaj && (
          <div
            style={{
              padding: "0.75rem 1rem",
              borderRadius: "10px",
              background: "rgba(52, 211, 153, 0.14)",
              border: "1px solid rgba(52, 211, 153, 0.4)",
              color: "#a7f3d0",
              fontSize: "0.9rem",
            }}
          >
            <strong>Başarılı:</strong> {durum.mesaj}
          </div>
        )}
      </form>
    </div>
  );
}
