"use client";

/**
 * components/VueCanliDemo.js - Etkileşimli Vue.js 3 Kavram Laboratuvarı
 *
 * Bu bileşen `/vue` sayfasında Vue 3'ün en önemli 3 kavramını
 * (ref + computed, v-model, v-if + v-for) sol tarafta canlı olarak denemenizi,
 * sağ tarafta ise tam karşılığı olan Vue 3 `<script setup>` kodunu anlık
 * görmenizi sağlar!
 */

import { useState } from "react";

export default function VueCanliDemo() {
  const [sekme, setSekme] = useState("ref");

  // 1. Sekme: ref() & computed()
  const [sayi, setSayi] = useState(3);
  const ikiKati = sayi * 2;

  // 2. Sekme: v-model form
  const [ad, setAd] = useState("Ersin");
  const [seviye, setSeviye] = useState("Başlangıç");
  const karakterSayisi = ad.trim().length;

  // 3. Sekme: v-if & v-for liste
  const [yeniKonu, setYeniKonu] = useState("");
  const [sadeceBekleyenler, setSadeceBekleyenler] = useState(false);
  const [konular, setKonular] = useState([
    { id: 1, ad: "ref() ile reaktif sayaç", tamam: true },
    { id: 2, ad: "v-model ile form bağlama", tamam: false },
    { id: 3, ad: "v-for ile liste döngüsü", tamam: false },
  ]);

  const gosterilenKonular = sadeceBekleyenler
    ? konular.filter((k) => !k.tamam)
    : konular;

  function konuEkle(e) {
    e.preventDefault();
    if (!yeniKonu.trim()) return;
    setKonular((eski) => [
      { id: Date.now(), ad: yeniKonu.trim(), tamam: false },
      ...eski,
    ]);
    setYeniKonu("");
  }

  function konuDegistir(id) {
    setKonular((eski) =>
      eski.map((k) => (k.id === id ? { ...k, tamam: !k.tamam } : k))
    );
  }

  return (
    <div className="kart" style={{ borderColor: "rgba(66, 184, 131, 0.45)" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "0.75rem",
          flexWrap: "wrap",
          marginBottom: "1rem",
        }}
      >
        <span className="etiket etiket-yesil" style={{ marginBottom: 0 }}>
          Canlı Vue 3 Laboratuvarı
        </span>

        {/* Demo Sekmeleri */}
        <div className="kod-sekmeler">
          <button
            type="button"
            className={
              sekme === "ref" ? "kod-sekme kod-sekme-aktif" : "kod-sekme"
            }
            onClick={() => setSekme("ref")}
          >
            1. ref() &amp; computed()
          </button>
          <button
            type="button"
            className={
              sekme === "vmodel" ? "kod-sekme kod-sekme-aktif" : "kod-sekme"
            }
            onClick={() => setSekme("vmodel")}
          >
            2. v-model Form
          </button>
          <button
            type="button"
            className={
              sekme === "vfor" ? "kod-sekme kod-sekme-aktif" : "kod-sekme"
            }
            onClick={() => setSekme("vfor")}
          >
            3. v-if &amp; v-for
          </button>
        </div>
      </div>

      {/* SEKME 1: ref() & computed() */}
      {sekme === "ref" && (
        <div className="iki-sutun">
          <div>
            <h3>Canlı Önizleme</h3>
            <p style={{ marginBottom: "0.9rem" }}>
              Butonlara tıkladıkça hem <code className="satir-ici-kod">sayi</code>{" "}
              hem de ona bağlı hesaplanan{" "}
              <code className="satir-ici-kod">ikiKati</code> otomatik güncellenir:
            </p>

            <div
              style={{
                background: "var(--bg-kod)",
                border: "1px solid var(--kenarlik)",
                borderRadius: "12px",
                padding: "1rem",
                textAlign: "center",
                marginBottom: "0.9rem",
              }}
            >
              <div style={{ fontSize: "2.1rem", fontWeight: 800, color: "#42b883" }}>
                sayi = {sayi}
              </div>
              <div style={{ color: "var(--metin-soluk)", marginTop: "0.25rem" }}>
                computed (ikiKati) ={" "}
                <strong style={{ color: "var(--vurgu)" }}>{ikiKati}</strong>
              </div>
            </div>

            <div className="buton-grubu" style={{ justifyContent: "center" }}>
              <button
                type="button"
                className="buton buton-ikincil"
                onClick={() => setSayi((s) => s - 1)}
              >
                -1 Azalt
              </button>
              <button
                type="button"
                className="buton buton-vue"
                onClick={() => setSayi((s) => s + 1)}
              >
                +1 Artır
              </button>
              <button
                type="button"
                className="buton buton-ikincil"
                onClick={() => setSayi(0)}
              >
                Sıfırla
              </button>
            </div>
          </div>

          <div>
            <h3>Eşdeğer Vue 3 Kodu</h3>
            <pre className="kod-blogu" style={{ marginTop: "0.5rem" }}>{`<script setup>
import { ref, computed } from "vue";

const sayi = ref(${sayi});
const ikiKati = computed(() => sayi.value * 2); // -> ${ikiKati}
</script>

<template>
  <p>Sayı: {{ sayi }} | 2 Katı: {{ ikiKati }}</p>
  <button @click="sayi++">+1 Artır</button>
</template>`}</pre>
          </div>
        </div>
      )}

      {/* SEKME 2: v-model */}
      {sekme === "vmodel" && (
        <div className="iki-sutun">
          <div>
            <h3>Canlı Önizleme (Çift Yönlü Bağlama)</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginTop: "0.75rem" }}>
              <input
                type="text"
                className="girdi"
                value={ad}
                onChange={(e) => setAd(e.target.value)}
                placeholder="Adınızı yazın..."
              />
              <select
                className="girdi"
                value={seviye}
                onChange={(e) => setSeviye(e.target.value)}
              >
                <option value="Başlangıç">Başlangıç</option>
                <option value="Orta">Orta</option>
                <option value="İleri">İleri</option>
              </select>

              <div className="ipucu-kutusu" style={{ margin: 0 }}>
                <div>
                  <strong>Merhaba {ad.trim() || "Ziyaretçi"}!</strong> ({seviye})
                </div>
                <div style={{ fontSize: "0.86rem", color: "var(--metin-soluk)", marginTop: "0.2rem" }}>
                  computed karakter sayısı: <strong>{karakterSayisi}</strong>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3>Eşdeğer Vue 3 Kodu</h3>
            <pre className="kod-blogu" style={{ marginTop: "0.5rem" }}>{`<script setup>
import { ref, computed } from "vue";

const ad = ref("${ad.replace(/"/g, '\\"')}");
const seviye = ref("${seviye}");
const karakterSayisi = computed(() => ad.value.trim().length);
</script>

<template>
  <!-- Tek kelimeyle çift yönlü bağlama! -->
  <input v-model.trim="ad" />
  <select v-model="seviye">...</select>
  <p>Merhaba {{ ad }}! ({{ karakterSayisi }} harf)</p>
</template>`}</pre>
          </div>
        </div>
      )}

      {/* SEKME 3: v-if & v-for */}
      {sekme === "vfor" && (
        <div className="iki-sutun">
          <div>
            <h3>Canlı Önizleme (v-if + v-for)</h3>
            <form
              onSubmit={konuEkle}
              style={{ display: "flex", gap: "0.5rem", margin: "0.75rem 0" }}
            >
              <input
                type="text"
                className="girdi"
                placeholder="Yeni Vue konusu ekle..."
                value={yeniKonu}
                onChange={(e) => setYeniKonu(e.target.value)}
              />
              <button type="submit" className="buton buton-vue">
                Ekle
              </button>
            </form>

            <label
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.45rem",
                fontSize: "0.88rem",
                color: "var(--metin-soluk)",
                marginBottom: "0.75rem",
                cursor: "pointer",
              }}
            >
              <input
                type="checkbox"
                checked={sadeceBekleyenler}
                onChange={(e) => setSadeceBekleyenler(e.target.checked)}
              />
              Sadece tamamlanmayanları göster (computed filtre)
            </label>

            {gosterilenKonular.length === 0 ? (
              <p style={{ color: "#42b883" }}>
                v-if devreye girdi: Tüm konular tamamlandı!
              </p>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                {gosterilenKonular.map((k) => (
                  <div key={k.id} className="not-satiri">
                    <span
                      style={{
                        textDecoration: k.tamam ? "line-through" : "none",
                        color: k.tamam ? "var(--metin-soluk)" : "var(--metin)",
                      }}
                    >
                      {k.ad}
                    </span>
                    <button
                      type="button"
                      className="buton buton-ikincil"
                      style={{ padding: "0.3rem 0.65rem", fontSize: "0.8rem" }}
                      onClick={() => konuDegistir(k.id)}
                    >
                      {k.tamam ? "Geri Al" : "Tamamla"}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <h3>Eşdeğer Vue 3 Kodu</h3>
            <pre className="kod-blogu" style={{ marginTop: "0.5rem" }}>{`<template>
  <!-- Koşullu gösterim -->
  <p v-if="gosterilenKonular.length === 0">
    Tüm konular tamamlandı!
  </p>

  <!-- Liste döngüsü (:key zorunlu!) -->
  <ul v-else>
    <li v-for="k in gosterilenKonular" :key="k.id">
      {{ k.ad }}
      <button @click="k.tamam = !k.tamam">
        {{ k.tamam ? "Geri Al" : "Tamamla" }}
      </button>
    </li>
  </ul>
</template>`}</pre>
          </div>
        </div>
      )}
    </div>
  );
}
