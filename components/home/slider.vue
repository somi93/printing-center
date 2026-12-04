<template>
  <div
      class="responsive-video-box"
      id="videoBox">
    <video class="responsive-video" autoplay muted ref="video" loop>
      <source src="/inspire/media/videos/intro.mp4" type="video/mp4">
      Your browser does not support the video tag.
    </video>
  </div>
</template>

<script setup>
import {useDisplay} from 'vuetify'

const {mobile} = ref(useDisplay());
</script>

<style>
.responsive-video-box {
  position: relative;
  height: calc(100vh - 64px);
  width: 100vw;
  z-index: 6;
}

.responsive-video-box-mobile .responsive-video {
  object-position: left;
}
@media screen and (max-width: 600px) {
  .responsive-video-box {
    height: auto !important;
    aspect-ratio: 1;
  }
  .responsive-video-box .responsive-video-overlay{
    height: auto !important;
    aspect-ratio: 1;
  }
}

.responsive-video, .responsive-video-overlay {
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  left: 0;
}

.responsive-video {
  object-fit: cover;
  z-index: 1;
}

</style>