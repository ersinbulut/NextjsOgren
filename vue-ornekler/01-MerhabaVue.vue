<!--
  vue-ornekler/01-MerhabaVue.vue - Vue 3 Tek Dosya Bileşeni (SFC)

  Vue.js'te bir bileşen tek bir `.vue` dosyasında 3 net bölümden oluşur:
  1. <script setup>  -> JavaScript mantığı (değişkenler, fonksiyonlar)
  2. <template>      -> Ekranda görünecek HTML şablonu
  3. <style scoped>  -> SADECE bu bileşene özel CSS (başka bileşenleri bozmaz!)

  React/Next.js'te HTML + JS tek JSX içinde yazılırken,
  Vue.js'te HTML, JS ve CSS düzenli şekilde 3 ayrı blokta durur.
-->

<script setup>
// <script setup> içinde tanımlanan her değişken <template> içinde
// otomatik olarak kullanılabilir — return yazmaya gerek yoktur!
const baslik = "Merhaba Vue 3!";
const aciklama = "Tek dosya bileşeni (SFC) ile HTML, JS ve CSS düzenli durur.";
const ogrenciSayisi = 1250;
</script>

<template>
  <section class="kutu">
    <!-- Çift süslü parantez {{ ... }} ile JavaScript değerini ekrana basarız -->
    <h1>{{ baslik }}</h1>
    <p>{{ aciklama }}</p>
    <p class="rozet">Toplam Öğrenci: {{ ogrenciSayisi }}</p>
  </section>
</template>

<!-- 'scoped' kelimesi bu CSS'in sadece bu bileşeni etkilemesini sağlar -->
<style scoped>
.kutu {
  padding: 1.5rem;
  border-radius: 12px;
  border: 1px solid #42b883;
}

.rozet {
  color: #42b883;
  font-weight: bold;
}
</style>
