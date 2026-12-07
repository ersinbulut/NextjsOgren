<!--
  vue-ornekler/07-YasamDongusuApi.vue - Yaşam Döngüsü (onMounted) ve Veri Çekme

  Bir Vue bileşeni ekrana ilk kez çizildiğinde `onMounted()` çalışır.
  API'den başlangıç verilerini çekmek, zamanlayıcı başlatmak veya DOM'a
  erişmek için en doğru yer burasıdır.

  Bileşen ekrandan kalkarken (örneğin başka sayfaya gidince) temizlik yapmak
  için ise `onUnmounted()` kullanılır (bellek sızıntısını önler).

  React karşılığı:
  - onMounted()   <-> useEffect(() => { ... }, [])
  - onUnmounted() <-> useEffect'in return () => { ... } temizlik fonksiyonu
-->

<script setup>
import { ref, onMounted, onUnmounted } from "vue";

const kullanicilar = ref([]);
const yukleniyor = ref(true);
const hata = ref("");

// Sayfa ekrana yerleştiği anda 1 kez çalışır
onMounted(async () => {
  try {
    const yanit = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!yanit.ok) throw new Error("Sunucu hatası!");
    kullanicilar.value = await yanit.json();
  } catch (err) {
    hata.value = "Veriler yüklenemedi: " + err.message;
  } finally {
    yukleniyor.value = false;
  }
});

// Bileşen ekrandan ayrılırken çalışır
onUnmounted(() => {
  console.log("Bileşen kapatıldı, gerekiyorsa timer/abonelikler temizlenir.");
});
</script>

<template>
  <div>
    <h2>Kullanıcı Listesi</h2>

    <p v-if="yukleniyor">Veriler yükleniyor...</p>
    <p v-else-if="hata" style="color: #f87171">{{ hata }}</p>

    <ul v-else>
      <li v-for="k in kullanicilar" :key="k.id">
        {{ k.name }} ({{ k.email }})
      </li>
    </ul>
  </div>
</template>
