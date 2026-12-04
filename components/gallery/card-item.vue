<template>
  <v-overlay
      v-model="overlay"
      theme="light"
      style="background-color: rgba(0,0,0,.7)">
    <gallery-overlay-item
        v-if="currentClient"
        :description="currentClient.description ? [currentClient.client, currentClient.description].join(' - ') : currentClient.client"
        :images="currentClient.images"
        @close="overlay = false;">
    </gallery-overlay-item>
  </v-overlay>
  <v-card
      data-aos="flip-up"
      class="fill-height product-card rounded-lg"
      rounded="large"
      @click="setOverlay(item)"
      style="overflow: visible;position: relative">
    <v-img
        :alt="item.description ? [item.client, item.description].join(' - ') : item.client"
        position="top"
        aspect-ratio="0.8"
        class="rounded-lg"
        v-if="activeImage"
        cover
        :src="activeImage.src"
        style="position: relative">
    </v-img>
    <div class="product-title py-2 rounded-lg">
      <h1 style="line-height: 1.1;" class="text-center text-h6">{{ item.client }}</h1>
    </div>
  </v-card>
</template>

<script setup>
import GalleryOverlayItem from '~/components/gallery/overlay-item'
import {onMounted} from "vue";

const props = defineProps({
  item: {
    type: Object,
    required: true
  }
})

const currentClient = ref(null);
const overlay = ref(false);
const activeIndex = ref(0);
const setOverlay = item => {
  overlay.value = true;
  currentClient.value = item;
}
const interval = ref();

onMounted(() => {
  interval.value = setInterval(() => {
    console.log('interval', props.item.images.length)
    if (activeIndex.value >= props.item.images.length - 1) {
      activeIndex.value = 0;
    } else {
      activeIndex.value = activeIndex.value + 1;
    }
  }, 2000)
})

const activeImage = computed(() => {
  return props.item.images[activeIndex.value]
})
</script>