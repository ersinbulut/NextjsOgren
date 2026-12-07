<!--
  vue-ornekler/08-VueRouterVePinia.vue - Vue Router ve Pinia (Global State)

  Büyük Vue uygulamalarında iki resmi yardımcı kütüphane neredeyse her projede kullanılır:

  1. Vue Router (Sayfalar arası geçiş):
     - <RouterLink to="/dersler">  -> Next.js'teki <Link href="/dersler"> karşılığı
     - <RouterView />              -> Next.js'teki {children} karşılığı
     - useRoute()                  -> URL parametrelerini okur (örn: route.params.slug)

  2. Pinia (Tüm uygulamada ortak veri / Store):
     - Kullanıcı oturumu, alışveriş sepeti, tema gibi verileri her sayfadan
       prop taşımadan doğrudan okumanı sağlar.

  Bonus Bilgi: Vue'nun Next.js karşılığı olan Full-Stack framework'ün adı NUXT.js'tir!
-->

<script setup>
// Örnek Pinia Store tanımı (normalde stores/sepet.js dosyasında olur):
// import { defineStore } from "pinia";
// import { ref, computed } from "vue";
//
// export const useSepetStore = defineStore("sepet", () => {
//   const urunler = ref([]);
//   const toplamAdet = computed(() => urunler.value.length);
//   function ekle(urun) { urunler.value.push(urun); }
//   return { urunler, toplamAdet, ekle };
// });

import { RouterLink, RouterView } from "vue-router";
// import { useSepetStore } from "@/stores/sepet";
// const sepet = useSepetStore();
</script>

<template>
  <header class="menu">
    <!-- Sayfayı yenilemeden hızlı geçiş -->
    <RouterLink to="/">Ana Sayfa</RouterLink>
    <RouterLink to="/dersler">Dersler</RouterLink>
    <RouterLink to="/profil">Profil</RouterLink>
  </header>

  <main>
    <!-- Aktif sayfanın bileşeni otomatik olarak buraya yerleşir -->
    <RouterView />
  </main>
</template>
