<template>
  <div ref="item" class="overlay-item">
    <v-btn
        position="absolute"
        variant="plain"
        rounded="circle"
        size="40px"
        :style="$vuetify.display.xlAndUp ? 'right: 24px' : 'right: 8px'"
        style="top: 4px;z-index: 4444444444444"
        @click="$emit('close')">
      <v-icon size="32px" color="#fff" :icon="mdiClose"></v-icon>
    </v-btn>
    <v-row
        :class="$vuetify.display.xlAndUp ? 'pr-6' : 'px-4'"
        no-gutters
        style="height: 100vh;width: 100vw;flex-wrap: nowrap"
        justify="space-between"
        align="center">
      <v-col cols="12" lg="12">
        <v-row
            no-gutters
            v-if="currentImage"
            justify="center"
            align="center"
            style="height: 96vh">
          <v-col cols="12" lg="12" class="fill-height">
            <swiper
                :pagination="{
                  type: 'fraction',
                }"
                class="mySwiper fill-height"
                :navigation="true"
                :modules="modules">
              <template v-for="image in images">
                <swiper-slide>
                  <img
                      style="max-width: 100%;max-height: 100%;"
                      :alt="description"
                      :src="image.src"/>
                </swiper-slide>
              </template>
            </swiper>
          </v-col>
        </v-row>
        <p class="mt-2 text-white text-center">{{ description }}</p>
      </v-col>
    </v-row>
  </div>
</template>

<script setup>
import {mdiChevronLeft, mdiChevronRight, mdiClose} from '@mdi/js'
import {ref, computed, onMounted} from 'vue';
import {Swiper, SwiperSlide} from 'swiper/vue';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

// import required modules
import {Pagination, Navigation} from 'swiper/modules';

const modules = [Pagination, Navigation];

const props = defineProps({
  images: {
    type: Array,
    required: true
  },
  description: {
    type: String,
    required: true
  },
})

const currentIndex = ref(0);
const item = ref(null);
const elWidth = ref(0);
const elHeight = ref(0);

onMounted(() => {
  const bounding = item.value.getBoundingClientRect();
  elWidth.value = bounding.width;
  elHeight.value = bounding.height;
  item.value.addEventListener('swipe', () => {
    console.log('swipe left')
  })
})

const previousImage = () => {
  if (!currentIndex.value) {
    currentIndex.value = props.images.length - 1;
  } else {
    currentIndex.value--;
  }
}
const nextImage = () => {
  if (currentIndex.value === props.images.length - 1) {
    currentIndex.value = 0;
  } else {
    currentIndex.value++;
  }
}

const currentImage = computed(() => {
  return props.images[currentIndex.value];
})

const dimensions = computed(() => {
  return props.image.params.dimensions;
})
const height = computed(() => {
  return dimensions.value.height;
});
const width = computed(() => {
  return dimensions.value.width;
})
const maxWidth = computed(() => {
  return Math.floor(Math.min(elWidth.value, width.value))
})
const maxHeight = computed(() => {
  return Math.floor(Math.min(elHeight.value, height.value))
})
const aspectRatio = computed(() => {
  return height.value / width.value;
})
const aspectRatio2 = computed(() => {
  return 0.62;
})
</script>

<style>
.overlay-item .swiper-slide {
  display: flex;
  justify-content: center;
}

.overlay-item .mySwiper {
  /*position: inherit;*/
}

.overlay-item .swiper-pagination {
  left: 8px;
  top: 8px;
  height: 48px;
  text-align: left;
  color: white !important;
}

.overlay-item .swiper-button-next {
  right: 32px;
}

@media screen and (max-width: 600px) {
  .overlay-item .swiper-button-next {
    right: 8px;
  }
}

.swiper-wrapper {
  align-items: center;
}

.my-swipper {
  height: 100%;
}
</style>