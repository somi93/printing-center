<template>
  <v-row no-gutters :justify="justify"
         data-aos="zoom-in">
    <h2 class="text-center text-h4 printing-title" :class="`printing-title-${justify}`">
      <slot></slot>
    </h2>
  </v-row>
</template>

<script setup>
const props = defineProps({
  justify: {
    type: String,
    required: false,
    default: 'center'
  }
})
</script>

<style>
.printing-title {
  position: relative;
}

.printing-title:after {
  content: '';
  height: 4px;
  width: 400px;
  max-width: 90%;
  background: rgb(110, 193, 228);
  background: linear-gradient(90deg, #7F27FF 0%, #7F27FF 33%, rgba(222, 40, 133, 1) 100%);
  display: block;
  left: 0;
  bottom: -16px;
}
.printing-title-start:after{
  position: absolute;
}
.printing-title-center:after{
  margin: 8px auto;
}
</style>