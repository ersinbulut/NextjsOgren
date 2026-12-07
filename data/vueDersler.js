/**
 * data/vueDersler.js - Vue.js 3 (Composition API) Dersleri ve Quiz Verileri
 *
 * Bu dosya Vue.js 3'ü modern `<script setup>` sözdizimiyle en basit şekilde
 * öğreten 8 dersi, React/Next.js karşılaştırma tablosunu ve 7 soruluk
 * Vue.js mini quiz'ini barındırır.
 *
 * Her ders `vue-ornekler/` klasöründeki gerçek `.vue` dosyalarına bağlıdır;
 * böylece canlı sitede açılır kod kartıyla gerçek `.vue` kodları incelenebilir!
 */

export const vueDersler = [
  {
    slug: "vue-tek-dosya-bileseni-sfc",
    numara: 1,
    baslik: "Vue 3 ve Tek Dosya Bileşeni (.vue SFC)",
    kisaAciklama:
      "HTML, JavaScript ve CSS'in tek bir .vue dosyasında nasıl temizce ayrıldığını öğrenin.",
    zorluk: "Başlangıç",
    sure: "3 dk",
    ilgiliDosya: "vue-ornekler/01-MerhabaVue.vue",
    ilgiliDosyalar: ["vue-ornekler/01-MerhabaVue.vue"],
    ozet:
      "Vue.js'te her bileşen `.vue` uzantılı Tek Dosya Bileşeni (Single File Component - SFC) olarak yazılır. İçinde 3 düzenli bölüm vardır: <script setup> (JS), <template> (HTML) ve <style scoped> (CSS).",
    maddeler: [
      "<script setup> içine yazdığınız değişken ve fonksiyonlar <template> içinde otomatik olarak kullanılır; return yazmanıza gerek yoktur.",
      "<template> içinde JavaScript değişkenlerini göstermek için çift süslü parantez {{ degisken }} kullanılır.",
      "<style scoped> eklediğinizde yazdığınız CSS kuralları SADECE o bileşeni etkiler, diğer sayfalardaki stilleri bozmaz.",
      "Vue'yu öğrenmek kolaydır çünkü normal HTML bilginizi neredeyse hiç değiştirmeden kullanırsınız.",
    ],
    reactKarsiligi:
      "React/Next.js'te HTML + JS tek JSX dosyasında (`className`, `{degisken}`) birleşir ve CSS ayrı modül dosyasına yazılır. Vue'da ise `<script setup>`, `<template>` (`class`, `{{ degisken }}`) ve `<style scoped>` aynı `.vue` dosyasında 3 temiz blok halinde durur.",
    kodOrnegi: `<script setup>
const mesaj = "Merhaba Vue 3!";
</script>

<template>
  <h1 class="baslik">{{ mesaj }}</h1>
</template>

<style scoped>
.baslik { color: #42b883; }
</style>`,
    ipucu:
      "Yukarıdaki 'Kodu Göster ▼' kartını açıp 01-MerhabaVue.vue dosyasındaki satır satır Türkçe açıklamaları okuyabilirsiniz!",
  },
  {
    slug: "reaktivite-ref-ve-reactive",
    numara: 2,
    baslik: "Reaktivite: ref() ve reactive()",
    kisaAciklama:
      "Değişken değiştiğinde ekranın otomatik güncellenmesini sağlayan Vue reaktivite sistemini kavrayın.",
    zorluk: "Başlangıç",
    sure: "4 dk",
    ilgiliDosya: "vue-ornekler/02-ReaktifSayac.vue",
    ilgiliDosyalar: ["vue-ornekler/02-ReaktifSayac.vue"],
    ozet:
      "Düz bir `let sayi = 0` değişkenini artırsanız ekran güncellenmez. Vue'nun değişikliği takip edip ekranı otomatik yenilemesi için veriyi `ref()` veya `reactive()` ile sarmalarız.",
    maddeler: [
      "ref(0): Sayı, metin, boolean veya dizi gibi her türlü veri için en yaygın ve güvenli yöntemdir.",
      "Altın Kural: <script setup> içinde `.value` kullanılır (`sayi.value++`), ama <template> içinde `.value` YAZILMAZ (`{{ sayi }}`).",
      "reactive({ ad: 'Ali' }): Nesneler için kullanılır, `.value` gerektirmez; ancak nesneyi komple yeniden atamamalısınız.",
      "Yeni başlayanlar için tavsiye: Her şeyde `ref()` kullanmak en basit ve hatasız yoldur!",
    ],
    reactKarsiligi:
      "React'ta `const [sayi, setSayi] = useState(0)` yazıp `setSayi(sayi + 1)` çağırırız. Vue'da ise `const sayi = ref(0)` yazıp doğrudan `sayi.value++` deriz — setter fonksiyonu yazmaya gerek yoktur!",
    kodOrnegi: `<script setup>
import { ref } from "vue";

const sayi = ref(0);
function artir() {
  sayi.value++; // Script içinde .value şart!
}
</script>

<template>
  <!-- Template içinde .value yazılmaz -->
  <button @click="artir">Sayaç: {{ sayi }}</button>
</template>`,
    ipucu:
      "Vue sayfasındaki Canlı Laboratuvar bölümünde ref() sayacını tıklayarak canlı deneyebilirsiniz!",
  },
  {
    slug: "direktifler-vif-vfor-bind",
    numara: 3,
    baslik: "Direktifler (v-if, v-for, :bind, @click)",
    kisaAciklama:
      "HTML etiketlerine v-if, v-for ve @click ekleyerek koşul, döngü ve olay yönetimini öğrenin.",
    zorluk: "Başlangıç",
    sure: "4 dk",
    ilgiliDosya: "vue-ornekler/03-Direktifler.vue",
    ilgiliDosyalar: ["vue-ornekler/03-Direktifler.vue"],
    ozet:
      "Vue'da HTML'i dinamik hale getiren özel niteliklere 'Direktif' denir ve `v-` ön ekiyle başlarlar. Günlük kodlamanın %90'ı sadece 5 direktifle yapılır!",
    maddeler: [
      "v-if / v-else-if / v-else: Koşul doğruysa elementi DOM'a ekler, yanlışsa tamamen kaldırır.",
      "v-show: Elementi DOM'da tutar ama CSS `display: none` yapar (sık açılıp kapanan menülerde daha hızlıdır).",
      "v-for=\"oge in liste\" :key=\"oge.id\": Bir diziyi ekranda listeler. Her zaman benzersiz `:key` eklenmelidir.",
      ":class / :href / :disabled (`v-bind:` kısaltması): HTML niteliklerine dinamik JS değeri bağlar.",
      "@click / @submit (`v-on:` kısaltması): Tıklama ve form olaylarını dinler.",
    ],
    reactKarsiligi:
      "React'taki `{aktif && <p>...</p>}` yerine `v-if=\"aktif\"`, `{liste.map(...)}` yerine `v-for=\"oge in liste\"`, `onClick={...}` yerine `@click=\"...\"` kullanılır.",
    kodOrnegi: `<template>
  <p v-if="dersler.length === 0">Henüz ders yok.</p>

  <ul v-else>
    <li v-for="ders in dersler" :key="ders.id">
      {{ ders.ad }}
    </li>
  </ul>
</template>`,
    ipucu:
      "Aynı HTML etiketi üzerinde hem `v-if` hem `v-for` birlikte kullanmaktan kaçının; bunun yerine filtrelenmiş bir `computed` liste kullanın!",
  },
  {
    slug: "v-model-ile-form-yonetimi",
    numara: 4,
    baslik: "v-model ile Çift Yönlü Form Yönetimi",
    kisaAciklama:
      "Input, select ve checkbox'ları tek bir v-model kelimesiyle reaktif değişkenlere bağlayın.",
    zorluk: "Temel",
    sure: "4 dk",
    ilgiliDosya: "vue-ornekler/04-FormVModel.vue",
    ilgiliDosyalar: ["vue-ornekler/04-FormVModel.vue"],
    ozet:
      "Vue'nun geliştiricileri en çok mutlu eden özelliklerinden biri `v-model`dir. Bir input'a `v-model=\"ad\"` yazdığınızda kullanıcı yazdıkça değişken, değişken değiştikçe input anında güncellenir!",
    maddeler: [
      "`v-model` text input, textarea, checkbox, radio ve select elemanlarının tamamında aynı şekilde çalışır.",
      "`v-model.trim`: Kullanıcının yazdığı metnin başındaki ve sonundaki boşlukları otomatik siler.",
      "`v-model.number`: Input değerini otomatik olarak sayıya (`Number`) çevirir.",
      "`@submit.prevent`: Form gönderildiğinde sayfanın yenilenmesini otomatik durdurur (`e.preventDefault()` yazmanıza gerek kalmaz).",
    ],
    reactKarsiligi:
      "React'ta `<input value={ad} onChange={(e) => setAd(e.target.value)} />` yazarken, Vue'da sadece `<input v-model=\"ad\" />` yazmak yeterlidir!",
    kodOrnegi: `<script setup>
import { ref } from "vue";
const ad = ref("");
</script>

<template>
  <input v-model.trim="ad" placeholder="Adınız..." />
  <p>Merhaba {{ ad || "Ziyaretçi" }}!</p>
</template>`,
    ipucu:
      "Canlı Vue Laboratuvarı sayfasındaki v-model sekmesinde yazı yazarken anlık önizleme ve kelime sayacının nasıl çalıştığını test edin!",
  },
  {
    slug: "computed-ve-watch",
    numara: 5,
    baslik: "computed() ve watch() Kullanımı",
    kisaAciklama:
      "Önbellekli hesaplanan değerler (computed) ve veri değişikliklerini izleme (watch) farkını öğrenin.",
    zorluk: "Temel",
    sure: "5 dk",
    ilgiliDosya: "vue-ornekler/05-ComputedVeWatch.vue",
    ilgiliDosyalar: ["vue-ornekler/05-ComputedVeWatch.vue"],
    ozet:
      "Bir veriden yeni bir değer türetmek (örneğin sepet toplamı veya filtrelenmiş liste) için `computed`, bir veri değiştiğinde API isteği atmak veya log kaydetmek için `watch` kullanılır.",
    maddeler: [
      "`computed(() => ...)`: İçindeki reaktif değişkenleri otomatik takip eder ve sonucu önbelleğe alır (cache). Veri değişmedikçe yeniden hesaplanmaz!",
      "Bağımlılık dizisi (`[arama, liste]`) yazmanıza gerek yoktur; Vue hangi `ref`lerin kullanıldığını kendisi anlar.",
      "`watch(degisken, (yeni, eski) => ...)`: Değişken her değiştiğinde hem yeni hem eski değeri vererek çalışır.",
      "Altın Kural: Bir değer hesaplıyorsan `computed`, dış dünyayla konuşuyorsan (API, localStorage, bildirim) `watch` kullan!",
    ],
    reactKarsiligi:
      "`computed` -> React'taki `useMemo` gibidir (ama bağımlılık dizisi yazmazsın!). `watch` -> React'taki `useEffect` gibidir.",
    kodOrnegi: `<script setup>
import { ref, computed, watch } from "vue";

const fiyat = ref(100);
const adet = ref(2);

// fiyat veya adet değişince otomatik güncellenir:
const toplam = computed(() => fiyat.value * adet.value);

watch(adet, (yeni, eski) => {
  console.log(\`Adet \${eski} -> \${yeni} oldu\`);
});
</script>`,
    ipucu:
      "Çoğu zaman `watch` yerine `computed` kullanmak kodu hem daha kısa hem de daha hatasız yapar!",
  },
  {
    slug: "bilesenler-props-ve-emit",
    numara: 6,
    baslik: "Bileşenler, defineProps ve defineEmits",
    kisaAciklama:
      "Üst bileşenden alt bileşene veri gönderin (props) ve alt bileşenden yukarı olay bildirin (emit).",
    zorluk: "Orta",
    sure: "5 dk",
    ilgiliDosya: "vue-ornekler/06-BilesenPropsEmit.vue",
    ilgiliDosyalar: ["vue-ornekler/06-BilesenPropsEmit.vue"],
    ozet:
      "Büyük uygulamaları küçük, tekrar kullanılabilir bileşenlere böleriz. Üstten alta veri indirirken `defineProps`, alttan üste haber verirken `defineEmits` kullanılır.",
    maddeler: [
      "`defineProps` ve `defineEmits` Vue 3 `<script setup>` içinde yerleşik makrolardır; import etmenize gerek yoktur.",
      "Props salt-okunurdur (read-only): Alt bileşen gelen prop'u doğrudan değiştirmemeli, üst bileşene `emit` ile haber vermelidir.",
      "Üst bileşen alt bileşenden gelen olayı `@olayAdi=\"fonksiyon\"` şeklinde dinler.",
      "Bileşen içine dışarıdan esnek HTML içeriği yerleştirmek için `<slot />` etiketi kullanılır (React'taki `{children}` karşılığı!).",
    ],
    reactKarsiligi:
      "React'ta fonksiyonu prop olarak göndeririz (`onSil={...}`). Vue'da ise standart olarak alt bileşen `emit('sil', id)` fırlatır, üst bileşen `@sil=\"...\"` ile yakalar.",
    kodOrnegi: `<!-- Alt bileşen: DersKarti.vue -->
<script setup>
const props = defineProps({ baslik: String });
const emit = defineEmits(["secildi"]);
</script>

<template>
  <button @click="emit('secildi', props.baslik)">
    {{ props.baslik }}
  </button>
</template>`,
    ipucu:
      "Bir bileşenin içine başka bileşenler koymak istediğinde `<slot />` kullanmayı unutma — Next.js'teki `{children}` ile birebir aynı mantıktadır!",
  },
  {
    slug: "yasam-dongusu-ve-api-cekme",
    numara: 7,
    baslik: "Yaşam Döngüsü (onMounted) ve API Çekme",
    kisaAciklama:
      "Bileşen ekrana geldiğinde onMounted ile API'den veri çekin, ayrılırken onUnmounted ile temizlik yapın.",
    zorluk: "Orta",
    sure: "4 dk",
    ilgiliDosya: "vue-ornekler/07-YasamDongusuApi.vue",
    ilgiliDosyalar: ["vue-ornekler/07-YasamDongusuApi.vue"],
    ozet:
      "Her Vue bileşeninin bir yaşam döngüsü vardır: oluşturulur, ekrana yerleşir (`onMounted`), güncellenir ve ekrandan kaldırılır (`onUnmounted`).",
    maddeler: [
      "`onMounted(() => ...)`: Bileşen DOM'a ilk kez yerleştiğinde 1 kez çalışır. Başlangıç API istekleri genellikle burada yapılır.",
      "`onUnmounted(() => ...)`: Kullanıcı başka sayfaya geçip bileşen kapanırken çalışır; `setInterval` veya event listener temizliği için idealdir.",
      "API çağrılarında `yukleniyor`, `hata` ve `veri` için 3 `ref` tutarak kullanıcıya temiz yüklenme/hata ekranı gösterebilirsiniz.",
    ],
    reactKarsiligi:
      "`onMounted` = `useEffect(() => { ... }, [])` (boş bağımlılık dizili). `onUnmounted` = `useEffect` içindeki `return () => { ... }` temizlik fonksiyonu.",
    kodOrnegi: `<script setup>
import { ref, onMounted } from "vue";

const yazilar = ref([]);
const yukleniyor = ref(true);

onMounted(async () => {
  const res = await fetch("/api/notlar");
  yazilar.value = await res.json();
  yukleniyor.value = false;
});
</script>`,
    ipucu:
      "Sunucu tarafında (SSR) veri çekmek isterseniz Vue'nun Next.js muadili olan **Nuxt.js** içinde `useFetch()` kullanılır!",
  },
  {
    slug: "vue-router-pinia-ve-nuxt",
    numara: 8,
    baslik: "Vue Router, Pinia ve Nuxt.js Ekosistemi",
    kisaAciklama:
      "Çok sayfalı Vue uygulamaları (Vue Router), global state (Pinia) ve Full-Stack Vue (Nuxt.js) haritası.",
    zorluk: "İleri Başlangıç",
    sure: "5 dk",
    ilgiliDosya: "vue-ornekler/08-VueRouterVePinia.vue",
    ilgiliDosyalar: ["vue-ornekler/08-VueRouterVePinia.vue"],
    ozet:
      "Vue ekosisteminin en büyük avantajı resmi araçların tek elden ve çok uyumlu gelmesidir: yönlendirme için **Vue Router**, global state için **Pinia**, Full-Stack/SSR için **Nuxt.js**!",
    maddeler: [
      "**Vue Router**: `<RouterLink to=\"/dersler\">` ile hızlı geçiş, `<RouterView />` ile aktif sayfanın gösterimi sağlanır.",
      "**Pinia**: Vue'nun resmi global state kütüphanesidir. Kullanıcı bilgisi veya sepet gibi verileri tüm sayfalardan paylaşmanızı sağlar.",
      "**Nuxt.js**: React dünyasında Next.js neyse, Vue dünyasında Nuxt.js odur! Klasör tabanlı yönlendirme, SSR, API rotaları ve otomatik import özellikleri sunar.",
      "Yeni bir Vue projesi başlatmak için terminalde tek komut yeterlidir: `npm create vue@latest`",
    ],
    reactKarsiligi:
      "React + Next.js + Zustand/Redux üçlüsünün Vue dünyasındaki resmi karşılığı: **Vue 3 + Nuxt.js + Pinia**dır!",
    kodOrnegi: `// Yeni bir Vue 3 projesi oluşturmak için:
// npm create vue@latest

// Pinia Store örneği (stores/sayac.js):
import { defineStore } from "pinia";
import { ref } from "vue";

export const useSayacStore = defineStore("sayac", () => {
  const sayi = ref(0);
  function artir() { sayi.value++; }
  return { sayi, artir };
});`,
    ipucu:
      "Next.js'i öğrendikten sonra Nuxt.js'e geçerseniz neredeyse tüm mimarinin (klasör tabanlı routing, SSR, API routes) aynı olduğunu görüp çok hızlı adapte olursunuz!",
  },
];

// Next.js (React) <-> Vue.js Hızlı Karşılaştırma Sözlüğü
export const vueNextKarsilastirma = [
  {
    kavram: "Durum (State)",
    nextjs: "const [sayi, setSayi] = useState(0)",
    vue: "const sayi = ref(0)",
  },
  {
    kavram: "Hesaplanan Değer",
    nextjs: "useMemo(() => ..., [bagimlilik])",
    vue: "computed(() => ...)",
  },
  {
    kavram: "Yan Etki / İzleme",
    nextjs: "useEffect(() => ..., [x])",
    vue: "watch(x, ...) / onMounted(...)",
  },
  {
    kavram: "Koşullu Gösterim",
    nextjs: "{acik && <div>...</div>}",
    vue: '<div v-if="acik">...</div>',
  },
  {
    kavram: "Liste Döngüsü",
    nextjs: "{liste.map(x => <li key={x.id}>...)}",
    vue: '<li v-for="x in liste" :key="x.id">...</li>',
  },
  {
    kavram: "Form Input Bağlama",
    nextjs: "value={ad} onChange={(e) => setAd(e.target.value)}",
    vue: 'v-model="ad"',
  },
  {
    kavram: "Tıklama Olayı",
    nextjs: "onClick={artir}",
    vue: '@click="artir"',
  },
  {
    kavram: "İçerik Aktarma",
    nextjs: "{children}",
    vue: "<slot />",
  },
  {
    kavram: "Full-Stack Framework",
    nextjs: "Next.js",
    vue: "Nuxt.js",
  },
];

// 7 Soruluk Etkileşimli Vue.js Mini Quiz
export const vueQuizSorulari = [
  {
    id: 1,
    soru: "Vue 3'te bir `.vue` Tek Dosya Bileşeni (SFC) hangi 3 ana bölümden oluşur?",
    secenekler: [
      "<js>, <html-body>, <css>",
      "<script setup>, <template>, <style scoped>",
      "<component>, <render>, <styles>",
      "<server>, <client>, <layout>",
    ],
    dogruIndex: 1,
    aciklama:
      "Vue SFC dosyaları <script setup> (JS), <template> (HTML) ve <style scoped> (CSS) bloklarından oluşur.",
  },
  {
    id: 2,
    soru: "`const sayi = ref(0)` tanımladığımızda <script setup> içinde sayıyı 1 artırmak için ne yazarız?",
    secenekler: [
      "sayi++",
      "setSayi(sayi + 1)",
      "sayi.value++",
      "ref.sayi++",
    ],
    dogruIndex: 2,
    aciklama:
      "<script setup> içinde ref değerlerine `.value` ile erişilir (`sayi.value++`); <template> içinde ise `.value` yazılmaz.",
  },
  {
    id: 3,
    soru: "Bir input ile reaktif değişken arasında çift yönlü veri bağlama yapmak için hangi Vue direktifi kullanılır?",
    secenekler: ["v-bind", "v-for", "v-model", "v-on"],
    dogruIndex: 2,
    aciklama:
      "`v-model`, kullanıcı yazdıkça değişkeni, değişken değiştikçe input'u otomatik günceller.",
  },
  {
    id: 4,
    soru: "React'taki `liste.map(...)` işleminin Vue şablonundaki (`<template>`) karşılığı hangisidir?",
    secenekler: ["v-loop", "v-each", "v-map", "v-for"],
    dogruIndex: 3,
    aciklama:
      "Vue'da listeleri döngüyle ekrana basmak için `v-for=\"oge in liste\" :key=\"oge.id\"` kullanılır.",
  },
  {
    id: 5,
    soru: "Mevcut reaktif verilerden önbellekli (cache) yeni bir değer hesaplamak için hangisi kullanılır?",
    secenekler: ["computed()", "onMounted()", "defineEmits()", "v-show"],
    dogruIndex: 0,
    aciklama:
      "`computed()`, bağımlı olduğu veriler değişmediği sürece sonucu önbellekten döndürür.",
  },
  {
    id: 6,
    soru: "Alt bileşenden üst bileşene bir olay (haber) göndermek için `<script setup>` içinde hangi makro kullanılır?",
    secenekler: [
      "defineProps()",
      "defineEmits()",
      "useRouter()",
      "createStore()",
    ],
    dogruIndex: 1,
    aciklama:
      "Üstten alta veri `defineProps()` ile iner; alttan üste olay/haber `defineEmits()` ile gönderilir.",
  },
  {
    id: 7,
    soru: "Vue.js ekosisteminde Next.js'in karşılığı olan Full-Stack/SSR framework hangisidir?",
    secenekler: ["Pinia", "Vite", "Nuxt.js", "Angular"],
    dogruIndex: 2,
    aciklama:
      "React dünyasında Next.js neyse, Vue dünyasında klasör tabanlı yönlendirme ve SSR sunan framework Nuxt.js'tir.",
  },
];
