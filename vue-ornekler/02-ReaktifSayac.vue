<!--
  vue-ornekler/02-ReaktifSayac.vue - Reaktivite: ref() ve reactive()

  Vue'da ekrandaki bir verinin değiştiğinde arayüzü otomatik güncellemesi için
  o veriyi `ref()` (sayı, metin, boolean) veya `reactive()` (nesne) ile sararız.

  EN ÖNEMLİ KURAL:
  - <script setup> içinde `ref` değerini okurken/değiştirirken `.value` yazılır:
      sayi.value++
  - <template> içinde ise `.value` YAZILMAZ, Vue bunu otomatik açar:
      {{ sayi }}

  React'taki `const [sayi, setSayi] = useState(0)` karşılığı Vue'da `const sayi = ref(0)`dır!
-->

<script setup>
import { ref, reactive } from "vue";

// Tekil değerler için ref() kullanılır
const sayi = ref(0);

// Nesneler için reactive() kullanılabilir (.value gerekmez)
const kullanici = reactive({
  ad: "Ersin",
  seviye: "Başlangıç",
});

function artir() {
  // Script içinde mutlaka .value kullan!
  sayi.value++;
}

function azalt() {
  sayi.value--;
}

function seviyeAtla() {
  kullanici.seviye = "Orta Seviye";
}
</script>

<template>
  <div class="sayac-kutu">
    <!-- Template içinde .value yazmadan doğrudan {{ sayi }} yazarız -->
    <h2>Sayaç: {{ sayi }}</h2>

    <!-- @click, v-on:click ifadesinin kısaltmasıdır (React'taki onClick gibi) -->
    <button @click="azalt">-1 Azalt</button>
    <button @click="artir">+1 Artır</button>

    <hr />
    <p>{{ kullanici.ad }} — Seviye: {{ kullanici.seviye }}</p>
    <button @click="seviyeAtla">Seviye Atla</button>
  </div>
</template>

<style scoped>
.sayac-kutu {
  padding: 1.25rem;
  border-radius: 12px;
  border: 1px solid #334155;
}
</style>
