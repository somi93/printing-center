<template>
  <swiper
      :autoplay="{
            delay: 2000,
            disableOnInteraction: false,
          }"
      :slidesPerView="!mobile ? 4 : 2"
      :spaceBetween="30"
      :modules="modules"
      class="mySwiper"
  >
    <template v-for="(client, index) in photos">
      <swiper-slide>
        <img :alt="client.name + ' logo'" style="max-width: 100%" :src="client.image"/>
      </swiper-slide>
    </template>
  </swiper>
</template>

<script setup>
import {Swiper, SwiperSlide} from 'swiper/vue';
// Import Swiper styles
import 'swiper/css';

import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import {EffectCoverflow, Pagination, Navigation, Autoplay} from 'swiper/modules';

import {useDisplay} from 'vuetify'

const {mobile} = useDisplay();
const modules = [EffectCoverflow, Autoplay, Pagination, Navigation]

const props = defineProps({
  photos: {
    type: Array,
    required: true
  }
});
</script>