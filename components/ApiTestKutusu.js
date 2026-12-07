"use client";

/**
 * components/ApiTestKutusu.js - Kendi Next.js API'mizi Kullanan Canlı Not Defteri
 *
 * Bu bileşen tarayıcıda (Client) çalışır ve aynı proje içindeki
 * Backend API'mize (`app/api/notlar/route.js`) HTTP istekleri atar:
 * - Sayfa açılınca: GET /api/notlar  -> Notları getirir
 * - Form gönderilince: POST /api/notlar -> Yeni not ekler
 * - Sil butonuna basılınca: DELETE /api/notlar?id=... -> Notu siler
 *
 * İşte Next.js'in Full-Stack gücü: Frontend ve Backend aynı projede!
 */

import { useEffect, useState } from "react";

export default function ApiTestKutusu() {
  const [notlar, setNotlar] = useState([]);
  const [yeniNot, setYeniNot] = useState("");
  const [yukleniyor, setYukleniyor] = useState(true);
  const [gonderiliyor, setGonderiliyor] = useState(false);
  const [sonApiYaniti, setSonApiYaniti] = useState(null);

  // Bileşen ilk açıldığında GET /api/notlar isteği atar
  async function notlariGetir() {
    setYukleniyor(true);
    try {
      const yanit = await fetch("/api/notlar");
      const veri = await yanit.json();
      setNotlar(veri.notlar || []);
      setSonApiYaniti({
        istek: "GET /api/notlar",
        durum: yanit.status,
        veri,
      });
    } finally {
      setYukleniyor(false);
    }
  }

  useEffect(() => {
    notlariGetir();
  }, []);

  // Form gönderildiğinde POST /api/notlar isteği atar
  async function notEkle(e) {
    e.preventDefault();
    if (!yeniNot.trim()) return;

    setGonderiliyor(true);
    try {
      const yanit = await fetch("/api/notlar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ metin: yeniNot.trim() }),
      });

      const veri = await yanit.json();
      setSonApiYaniti({
        istek: "POST /api/notlar",
        durum: yanit.status,
        veri,
      });

      if (yanit.ok) {
        setNotlar(veri.notlar);
        setYeniNot("");
      }
    } finally {
      setGonderiliyor(false);
    }
  }

  // Sil butonuna basıldığında DELETE /api/notlar?id=... isteği atar
  async function notSil(id) {
    const yanit = await fetch(`/api/notlar?id=${id}`, {
      method: "DELETE",
    });
    const veri = await yanit.json();
    setSonApiYaniti({
      istek: `DELETE /api/notlar?id=${id}`,
      durum: yanit.status,
      veri,
    });
    if (yanit.ok) {
      setNotlar(veri.notlar);
    }
  }

  return (
    <div className="iki-sutun">
      {/* Sol Taraf: Etkileşimli Form ve Not Listesi */}
      <div className="kart">
        <span className="etiket etiket-yesil">Canlı API Demo</span>
        <h3 style={{ marginBottom: "0.85rem" }}>Çalışma Notlarım</h3>

        <form
          onSubmit={notEkle}
          style={{ display: "flex", gap: "0.5rem", marginBottom: "1.1rem" }}
        >
          <input
            type="text"
            className="girdi"
            placeholder="Örn: Server Component sunucuda çalışır..."
            value={yeniNot}
            onChange={(e) => setYeniNot(e.target.value)}
            disabled={gonderiliyor}
          />
          <button
            type="submit"
            className="buton buton-ana"
            disabled={gonderiliyor || !yeniNot.trim()}
            style={{ whiteSpace: "nowrap" }}
          >
            {gonderiliyor ? "Ekleniyor..." : "POST Ekle"}
          </button>
        </form>

        {yukleniyor ? (
          <p style={{ color: "var(--metin-soluk)" }}>
            API&apos;den notlar çekiliyor...
          </p>
        ) : notlar.length === 0 ? (
          <p style={{ color: "var(--metin-soluk)" }}>
            Henüz not yok. Yukarıdan ilk notunuzu ekleyin!
          </p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
            {notlar.map((not) => (
              <div key={not.id} className="not-satiri">
                <div>
                  <div style={{ fontWeight: 500 }}>{not.metin}</div>
                  <div style={{ fontSize: "0.78rem", color: "var(--metin-soluk)" }}>
                    #{not.id} • {not.saat}
                  </div>
                </div>
                <button
                  type="button"
                  className="buton buton-tehlike"
                  onClick={() => notSil(not.id)}
                >
                  Sil
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Sağ Taraf: API'den Dönen Ham JSON Yanıtı */}
      <div className="kart">
        <span className="etiket etiket-mor">Sunucudan Dönen Ham JSON</span>
        <h3 style={{ marginBottom: "0.5rem" }}>Son API İsteği</h3>
        <p style={{ marginBottom: "0.75rem" }}>
          Her ekleme veya silme işleminde{" "}
          <code className="satir-ici-kod">app/api/notlar/route.js</code>{" "}
          dosyasının döndürdüğü gerçek JSON yanıtını burada görebilirsiniz:
        </p>

        {sonApiYaniti ? (
          <>
            <div style={{ fontSize: "0.88rem", marginBottom: "0.5rem" }}>
              <strong>İstek:</strong>{" "}
              <code className="satir-ici-kod">{sonApiYaniti.istek}</code> —{" "}
              <strong>HTTP Durum:</strong>{" "}
              <span style={{ color: "var(--yesil)", fontWeight: 700 }}>
                {sonApiYaniti.durum}
              </span>
            </div>
            <pre className="kod-blogu" style={{ maxHeight: "280px" }}>
              {JSON.stringify(sonApiYaniti.veri, null, 2)}
            </pre>
          </>
        ) : (
          <p style={{ color: "var(--metin-soluk)" }}>Henüz istek yapılmadı.</p>
        )}
      </div>
    </div>
  );
}
