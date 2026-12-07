<!--
  vue-ornekler/04-FormVModel.vue - v-model ile Çift Yönlü Veri Bağlama

  React'ta bir input'u yönetmek için hem `value={ad}` hem de
  `onChange={(e) => setAd(e.target.value)}` yazmak gerekir.

  Vue'da ise bunun yerine TEK BİR ÖZELLİK yeterlidir: `v-model="ad"`!
  Kullanıcı input'a yazınca `ad` otomatik güncellenir;
  koddan `ad.value = ""` yapınca input da otomatik temizlenir!

  Modifiye ediciler (Modifiers):
  - v-model.trim   -> Baştaki/sondaki boşlukları otomatik temizler
  - v-model.number -> Metni otomatik sayıya (Number) çevirir
  - @submit.prevent -> Form gönderilince sayfanın yenilenmesini engeller
-->

<script setup>
import { ref } from "vue";

const ad = ref("");
const yas = ref(20);
const seviye = ref("Başlangıç");
const onay = ref(false);
const mesaj = ref("");

function formuGonder() {
  if (!ad.value) {
    mesaj.value = "Lütfen adınızı yazın!";
    return;
  }
  mesaj.value = `Kayıt alındı: ${ad.value} (${yas.value} yaş, ${seviye.value})`;
}
</script>

<template>
  <!-- @submit.prevent = e.preventDefault() yazmaya gerek kalmaz! -->
  <form @submit.prevent="formuGonder">
    <label>
      Adınız:
      <input v-model.trim="ad" placeholder="Adınızı yazın..." />
    </label>

    <label>
      Yaşınız:
      <input v-model.number="yas" type="number" />
    </label>

    <label>
      Seviye:
      <select v-model="seviye">
        <option value="Başlangıç">Başlangıç</option>
        <option value="Orta">Orta</option>
        <option value="İleri">İleri</option>
      </select>
    </label>

    <label>
      <input v-model="onay" type="checkbox" />
      Vue öğrenmeye hazırım!
    </label>

    <button type="submit" :disabled="!onay">Kaydet</button>

    <!-- Yazdıkça anlık önizleme -->
    <p>Canlı Önizleme: Merhaba {{ ad || "Ziyaretçi" }}!</p>
    <p v-if="mesaj">{{ mesaj }}</p>
  </form>
</template>
