<!--
  vue-ornekler/03-Direktifler.vue - Vue Direktifleri (v-if, v-for, :bind, @click)

  Vue'nun en sevilen özelliği: HTML etiketlerine `v-` ile başlayan özel
  nitelikler (direktifler) ekleyerek koşul ve döngü yazmaktır.

  - v-if / v-else : Koşula göre elementi ekrana ekler veya tamamen kaldırır
  - v-show        : Elementi CSS `display: none` ile gizler (sık açılıp kapananlar için hızlı)
  - v-for         : Bir diziyi döngüye sokar (React'taki .map() karşılığı)
  - :class / :src : `v-bind:` kısaltması, HTML niteliğine JS değişkeni bağlar
  - @click        : `v-on:click` kısaltması, olay (event) dinler
-->

<script setup>
import { ref } from "vue";

const girisYapildiMi = ref(true);
const detayAcikMi = ref(false);

const konular = ref([
  { id: 1, ad: "Template Sözdizimi", tamam: true },
  { id: 2, ad: "Reaktivite (ref)", tamam: true },
  { id: 3, ad: "Direktifler (v-if, v-for)", tamam: false },
]);
</script>

<template>
  <div>
    <!-- v-if ve v-else ile koşullu gösterim -->
    <p v-if="girisYapildiMi">Hoş geldin! Derslere devam edebilirsin.</p>
    <p v-else>Lütfen önce giriş yapın.</p>

    <!-- v-for ile liste oluşturma (:key zorunludur!) -->
    <ul>
      <li
        v-for="konu in konular"
        :key="konu.id"
        :class="{ tamamlandi: konu.tamam }"
      >
        {{ konu.ad }} — {{ konu.tamam ? "Bitti" : "Devam ediyor" }}
      </li>
    </ul>

    <!-- v-show ile hızlı gizle/göster -->
    <button @click="detayAcikMi = !detayAcikMi">
      İpucunu {{ detayAcikMi ? "Gizle" : "Göster" }}
    </button>
    <p v-show="detayAcikMi">
      İpucu: v-for kullanırken her öğeye benzersiz bir :key vermeyi unutma!
    </p>
  </div>
</template>

<style scoped>
.tamamlandi {
  color: #34d399;
  text-decoration: line-through;
}
</style>
