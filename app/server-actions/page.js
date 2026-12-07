/**
 * app/server-actions/page.js - SERVER ACTIONS, FORM YÖNETİMİ VE VERİTABANI SAYFASI
 * (URL: "/server-actions")
 *
 * BU SAYFADA 3 MODERN NEXT.JS ÖZELLİĞİ BİR ARADA ÇALIŞIYOR:
 * 1. Doğrudan Veritabanı Okuma: Server Component içinde `await gorevleriGetir()`
 *    çağırıyoruz (`fetch` veya `useEffect` yok!).
 * 2. Server Actions + Form Yönetimi: `<ServerActionForm />` ile sunucu doğrulamalı
 *    kayıt ekliyoruz.
 * 3. Sıfır Client JS ile Güncelleme/Silme: Sağdaki listede "Tamamla" ve "Sil"
 *    butonları `.bind(null, gorev.id)` ile doğrudan Server Action çağırıyor!
 */

import { gorevleriGetir } from "@/lib/veritabani";
import {
  gorevDurumDegistirAction,
  gorevSilAction,
} from "@/app/server-actions/actions";
import ServerActionForm from "@/components/ServerActionForm";

// Veritabanı her değiştiğinde taze veri okumak için dinamik render
export const dynamic = "force-dynamic";

export const metadata = {
  title: "Server Actions & Veritabanı | Next.js Öğren",
  description:
    "Next.js Server Actions, useActionState form yönetimi ve kalıcı veritabanı örneği.",
};

export default async function ServerActionsSayfasi() {
  // 1. Veriyi doğrudan sunucudaki veritabanı katmanından okuyoruz!
  const gorevler = await gorevleriGetir();
  const tamamlananSayisi = gorevler.filter((g) => g.tamamlandi).length;

  return (
    <div>
      <span className="etiket etiket-yesil">
        Server Actions + useActionState + Kalıcı DB
      </span>
      <h1 style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>
        Server Actions, Form Yönetimi ve Veritabanı
      </h1>
      <p style={{ color: "var(--metin-soluk)", marginBottom: "1.5rem" }}>
        Bu sayfada hiç <code className="satir-ici-kod">/api/...</code> rotası
        veya <code className="satir-ici-kod">fetch()</code> kullanmadık! Form
        verileri doğrudan{" "}
        <code className="satir-ici-kod">app/server-actions/actions.js</code>{" "}
        içindeki sunucu fonksiyonlarına gider ve{" "}
        <code className="satir-ici-kod">data/gorevler.json</code> dosyasına
        kalıcı olarak yazılır.
      </p>

      {/* SOLDA FORM, SAĞDA KALICI VERİTABANI LİSTESİ */}
      <div className="iki-sutun" style={{ marginBottom: "2rem" }}>
        {/* Sol Sütun: Client Component Form (useActionState) */}
        <ServerActionForm />

        {/* Sağ Sütun: Sunucuda Doğrudan Veritabanından Okunan Liste */}
        <div className="kart" style={{ borderColor: "rgba(52, 211, 153, 0.45)" }}>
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
            <span className="etiket etiket-yesil" style={{ marginBottom: 0 }}>
              Kalıcı Veritabanı: data/gorevler.json
            </span>
            <span style={{ fontSize: "0.85rem", color: "var(--metin-soluk)" }}>
              Tamamlanan:{" "}
              <strong style={{ color: "var(--yesil)" }}>
                {tamamlananSayisi} / {gorevler.length}
              </strong>
            </span>
          </div>

          <h3 style={{ marginBottom: "0.85rem" }}>Öğrenme Görevlerim</h3>

          {gorevler.length === 0 ? (
            <p style={{ color: "var(--metin-soluk)" }}>
              Veritabanında hiç görev kalmadı. Soldan yeni bir görev ekleyin!
            </p>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
              {gorevler.map((gorev) => {
                // Server Action'lara ekstra parametre (id) bağlamanın en temiz yolu: .bind()
                const durumDegistir = gorevDurumDegistirAction.bind(
                  null,
                  gorev.id
                );
                const goreviSil = gorevSilAction.bind(null, gorev.id);

                return (
                  <div key={gorev.id} className="not-satiri">
                    <div style={{ flex: 1 }}>
                      <div
                        style={{
                          fontWeight: 500,
                          textDecoration: gorev.tamamlandi
                            ? "line-through"
                            : "none",
                          color: gorev.tamamlandi
                            ? "var(--metin-soluk)"
                            : "var(--metin)",
                        }}
                      >
                        {gorev.baslik}
                      </div>
                      <div
                        style={{
                          fontSize: "0.78rem",
                          color: "var(--metin-soluk)",
                          marginTop: "0.2rem",
                        }}
                      >
                        #{gorev.id} • {gorev.kategori} • {gorev.tarih}
                      </div>
                    </div>

                    <div style={{ display: "flex", gap: "0.4rem" }}>
                      {/* DİKKAT: Bu butonlar Client Component OLMADAN çalışıyor! */}
                      <form action={durumDegistir}>
                        <button
                          type="submit"
                          className="buton buton-ikincil"
                          style={{ padding: "0.35rem 0.65rem", fontSize: "0.82rem" }}
                        >
                          {gorev.tamamlandi ? "Geri Al" : "Tamamla"}
                        </button>
                      </form>

                      <form action={goreviSil}>
                        <button type="submit" className="buton buton-tehlike">
                          Sil
                        </button>
                      </form>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* KARŞILAŞTIRMA: API ROUTE vs SERVER ACTIONS */}
      <div className="kart" style={{ marginBottom: "1.5rem" }}>
        <h2 style={{ marginBottom: "0.75rem" }}>
          API Route (/api) vs Server Actions (&quot;use server&quot;) Farkı Nedir?
        </h2>
        <div className="iki-sutun">
          <div>
            <h3 style={{ color: "var(--vurgu)" }}>
              Server Actions Kullan (Önerilen):
            </h3>
            <ul className="madde-listesi">
              <li>Form gönderme, ekleme, güncelleme ve silme işlemlerinde</li>
              <li>
                Tek istekte hem veriyi kaydedip hem{" "}
                <code className="satir-ici-kod">revalidatePath</code> ile ekranı
                güncellemek istediğinde
              </li>
              <li>
                Daha az kod yazmak istediğinde (ekstra API dosyası ve{" "}
                <code className="satir-ici-kod">fetch</code> yok)
              </li>
            </ul>
          </div>

          <div>
            <h3 style={{ color: "var(--turuncu)" }}>
              API Route (route.js) Kullan:
            </h3>
            <ul className="madde-listesi">
              <li>Mobil uygulama (Flutter, React Native) veya başka siteler senin API&apos;ni çağıracaksa</li>
              <li>Ödeme sistemlerinden (Stripe, İyzico) Webhook alacaksan</li>
              <li>Dış dünyaya açık standart bir REST JSON servisi sunacaksan</li>
            </ul>
          </div>
        </div>
      </div>

      {/* GERÇEK VERİTABANINA (PRISMA / POSTGRESQL) GEÇİŞ ÖRNEĞİ */}
      <div className="kart">
        <span className="etiket etiket-mor">Gerçek Proje İpucu</span>
        <h2 style={{ marginBottom: "0.5rem" }}>
          PostgreSQL / Prisma&apos;ya Nasıl Geçilir?
        </h2>
        <p style={{ color: "var(--metin-soluk)", marginBottom: "0.75rem" }}>
          Veritabanı kodlarını{" "}
          <code className="satir-ici-kod">lib/veritabani.js</code> dosyasında
          topladığımız için, gerçek bir veritabanına geçerken sayfalarına hiç
          dokunmadan sadece o dosyadaki fonksiyonları değiştirmen yeterlidir:
        </p>
        <pre className="kod-blogu">{`// Dosya: lib/veritabani.js (Gerçek projede Prisma + PostgreSQL hali)
import { prisma } from "@/lib/prisma";

export async function gorevleriGetir() {
  return await prisma.gorev.findMany({ orderBy: { id: "desc" } });
}

export async function gorevEkle({ baslik, kategori }) {
  return await prisma.gorev.create({
    data: { baslik, kategori, tamamlandi: false },
  });
}`}</pre>
      </div>
    </div>
  );
}
