<!--
  vue-ornekler/05-ComputedVeWatch.vue - computed() ve watch()

  1. computed() (Hesaplanmış Değer):
     Mevcut reaktif verilerden yeni bir değer türetmek için kullanılır.
     Sonucu ÖNBELLEKLER (cache)! Bağımlı olduğu veri değişmedikçe
     tekrar hesaplanmaz -> Performans dostudur!
     (React'taki `useMemo` karşılığı ama bağımlılık dizisi yazmana gerek yoktur!)

  2. watch() (Gözlemci):
     Bir veri değiştiğinde "yan etki" (API isteği atmak, localStorage'a yazmak,
     log basmak) çalıştırmak için kullanılır.
     (React'taki `useEffect` karşılığıdır!)
-->

<script setup>
import { ref, computed, watch } from "vue";

const arama = ref("");
const dersler = ref([
  "Vue 3 Temelleri",
  "Reaktivite (ref ve reactive)",
  "v-model Form Yönetimi",
  "Vue Router ile Sayfalar",
  "Pinia State Yönetimi",
]);

// `arama` değiştikçe otomatik yeniden hesaplanır, değişmezse önbellekten gelir!
const filtrelenmisDersler = computed(() => {
  const metin = arama.value.toLowerCase();
  return dersler.value.filter((d) => d.toLowerCase().includes(metin));
});

const sonucSayisi = computed(() => filtrelenmisDersler.value.length);

// `arama` her değiştiğinde çalışır (yeni ve eski değeri verir!)
watch(arama, (yeniDeger, eskiDeger) => {
  console.log(`Arama değişti: "${eskiDeger}" -> "${yeniDeger}"`);
});
</script>

<template>
  <div>
    <input v-model="arama" placeholder="Ders ara (örn: Router)..." />
    <p>Bulunan ders sayısı: {{ sonucSayisi }}</p>

    <ul>
      <li v-for="ders in filtrelenmisDersler" :key="ders">
        {{ ders }}
      </li>
    </ul>
  </div>
</template>
