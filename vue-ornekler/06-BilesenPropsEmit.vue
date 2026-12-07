<!--
  vue-ornekler/06-BilesenPropsEmit.vue - Bileşenler Arası İletişim (Props & Emit)

  Vue'da üst (Parent) bileşenden alt (Child) bileşene veri indirirken `defineProps`,
  alt bileşenden üst bileşene olay/haber gönderirken `defineEmits` kullanılır.

  ALTIN KURAL (Tek Yönlü Veri Akışı):
  - Veri YUKARIDAN AŞAĞIYA props ile iner.
  - Değişiklik isteği AŞAĞIDAN YUKARIYA emit ile bildirilir.
  - Alt bileşen kendisine gelen prop'u asla doğrudan değiştirmemelidir!

  Üst bileşende kullanımı:
    <DersKarti
      baslik="Vue 3 Öğren"
      :puan="100"
      @tamamlandi="(baslik) => console.log(baslik)"
    />
-->

<script setup>
// 1. Üst bileşenden gelecek verileri tanımlıyoruz (import gerekmez, makro!)
const props = defineProps({
  baslik: {
    type: String,
    required: true,
  },
  puan: {
    type: Number,
    default: 10,
  },
});

// 2. Üst bileşene fırlatacağımız özel olayları tanımlıyoruz
const emit = defineEmits(["tamamlandi", "sil"]);

function bitirButonunaBasildi() {
  // Üst bileşene "tamamlandi" olayını ve ders başlığını gönderiyoruz
  emit("tamamlandi", props.baslik);
}
</script>

<template>
  <article class="ders-karti">
    <h3>{{ props.baslik }}</h3>
    <p>Kazanılacak Puan: {{ props.puan }}</p>

    <button @click="bitirButonunaBasildi">Dersi Tamamla</button>
    <button @click="emit('sil', props.baslik)">Listeden Kaldır</button>
  </article>
</template>
