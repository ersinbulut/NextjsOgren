/**
 * app/vue/page.js - VUE.JS 3 ÖĞRENME MERKEZİ (URL: "/vue")
 *
 * Bu sayfa Vue.js 3 (Composition API & <script setup>) temellerini
 * Next.js bölümüyle birebir aynı sadelikte öğretir:
 * 1. Canlı Vue 3 Laboratuvarı (`<VueCanliDemo />`)
 * 2. 8 Adım Adım Vue.js Dersi (`/vue/dersler/[slug]`) + gerçek `.vue` dosyaları
 * 3. Next.js (React) <-> Vue.js Hızlı Karşılaştırma Tablosu
 * 4. 7 Soruluk Etkileşimli Vue.js Mini Quiz'i
 */

import Link from "next/link";
import {
  vueDersler,
  vueNextKarsilastirma,
  vueQuizSorulari,
} from "@/data/vueDersler";
import VueCanliDemo from "@/components/VueCanliDemo";
import MiniQuiz from "@/components/MiniQuiz";

export const metadata = {
  title: "Vue.js 3 Öğren | Türkçe Etkileşimli Rehber",
  description:
    "Vue.js 3 (Composition API, ref, v-model, v-for, computed, Pinia) temellerini Türkçe açıklamalar ve gerçek .vue dosyalarıyla öğrenin.",
};

export default function VueAnaSayfa() {
  return (
    <div>
      {/* 1. VUE.JS HERO ALANI */}
      <section className="hero hero-vue">
        <span className="etiket etiket-yesil">
          Vue.js 3 • Composition API • &lt;script setup&gt;
        </span>
        <h1>Vue.js&apos;i En Basit Haliyle, Gerçek .vue Dosyalarıyla Öğrenin</h1>
        <p>
          Her derste hem konunun en sade özetini hem{" "}
          <strong>Next.js / React ile karşılaştırmasını</strong> hem de açılır
          kart içinde Türkçe açıklamalı gerçek{" "}
          <code className="satir-ici-kod">.vue</code> bileşen kodlarını
          bulacaksın!
        </p>

        <div className="buton-grubu">
          <Link
            href={`/vue/dersler/${vueDersler[0].slug}`}
            className="buton buton-vue"
          >
            1. Dersten Başla (8 Ders) →
          </Link>
          <a href="#vue-laboratuvar" className="buton buton-ikincil">
            Canlı Laboratuvarı Dene
          </a>
          <a href="#vue-quiz" className="buton buton-ikincil">
            Vue Quiz&apos;ini Çöz
          </a>
        </div>
      </section>

      {/* 2. CANLI VUE.JS LABORATUVARI */}
      <section id="vue-laboratuvar" className="bolum">
        <h2 className="bolum-baslik">Canlı Vue 3 Laboratuvarı</h2>
        <p className="bolum-alt-baslik">
          Sekmeler arasında geçiş yaparak <code className="satir-ici-kod">ref()</code>,{" "}
          <code className="satir-ici-kod">v-model</code> ve{" "}
          <code className="satir-ici-kod">v-for</code> kavramlarını anlık
          kodlarıyla birlikte test et:
        </p>
        <VueCanliDemo />
      </section>

      {/* 3. 8 ADIM ADIM VUE.JS DERSİ */}
      <section className="bolum">
        <h2 className="bolum-baslik">Adım Adım Vue.js 3 Dersleri (8 Ders)</h2>
        <p className="bolum-alt-baslik">
          Her dersin içinde açılır kart ile gerçek{" "}
          <code className="satir-ici-kod">vue-ornekler/*.vue</code> kaynak kodunu
          canlı olarak görüntüleyebilir ve kopyalayabilirsin.
        </p>

        <div className="kart-izgara">
          {vueDersler.map((ders) => (
            <Link
              key={ders.slug}
              href={`/vue/dersler/${ders.slug}`}
              className="kart kart-tiklanabilir kart-vue"
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "0.6rem",
                }}
              >
                <span className="etiket etiket-yesil" style={{ marginBottom: 0 }}>
                  Vue Ders {ders.numara}
                </span>
                <span style={{ fontSize: "0.82rem", color: "var(--metin-soluk)" }}>
                  {ders.zorluk} • {ders.sure}
                </span>
              </div>
              <h3>{ders.baslik}</h3>
              <p style={{ marginBottom: "0.75rem" }}>{ders.kisaAciklama}</p>
              <div style={{ fontSize: "0.8rem", color: "#42b883" }}>
                Dosya: <code className="satir-ici-kod">{ders.ilgiliDosya}</code>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. NEXT.JS (REACT) <-> VUE.JS HIZLI SÖZLÜK TABLOSU */}
      <section className="bolum">
        <h2 className="bolum-baslik">
          Next.js (React) ↔ Vue.js Hızlı Karşılaştırma Sözlüğü
        </h2>
        <p className="bolum-alt-baslik">
          İkisini birlikte öğrenirken kafanın karışmaması için en sık kullanılan
          9 kavramın birebir karşılığı:
        </p>

        <div className="kart" style={{ overflowX: "auto", padding: "0.5rem" }}>
          <table className="karsilastirma-tablo">
            <thead>
              <tr>
                <th>Kavram</th>
                <th style={{ color: "var(--vurgu)" }}>Next.js / React</th>
                <th style={{ color: "#42b883" }}>Vue.js 3</th>
              </tr>
            </thead>
            <tbody>
              {vueNextKarsilastirma.map((satir) => (
                <tr key={satir.kavram}>
                  <td style={{ fontWeight: 600 }}>{satir.kavram}</td>
                  <td>
                    <code className="satir-ici-kod">{satir.nextjs}</code>
                  </td>
                  <td>
                    <code className="satir-ici-kod satir-ici-kod-vue">
                      {satir.vue}
                    </code>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 5. VUE.JS MİNİ QUİZ */}
      <section id="vue-quiz" className="bolum">
        <h2 className="bolum-baslik">Kendini Test Et: 7 Soruluk Vue.js Quiz</h2>
        <p className="bolum-alt-baslik">
          Vue.js 3 temel bilgini hemen ölç!
        </p>
        <MiniQuiz sorular={vueQuizSorulari} konuAdi="Vue.js" />
      </section>
    </div>
  );
}
