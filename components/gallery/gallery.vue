<template>
  <div class="text-white pagetitle py-12 elevation-1" style="background-color: #10161d">
    <h1 class="text-h4 secondary--text text-center">{{ title }}</h1>
    <!--    <v-container class="pb-1">-->
    <!--      <v-breadcrumbs class="pt-0 pb-0 pl-0" :items="['Printing Center', 'Proizvodi', title]"></v-breadcrumbs>-->
    <!--    </v-container>-->
  </div>
  <v-container>
    <v-breadcrumbs
        class="pt-0 pl-0"
        :items="breadcrumbItems">
    </v-breadcrumbs>
    <v-row>
      <v-col cols="12" md="3" style="aspect-ratio: 0.85" v-for="(item, i) in items" :key="i">
        <gallery-card-item :item="item"></gallery-card-item>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import GalleryCardItem from './card-item'

const props = defineProps({
  items: {
    type: Array,
    required: true
  },
  title: {
    type: String,
    required: false,
    default: ''
  },
  category: {
    type: Object,
    required: false,
    default: null
  }
})

const breadcrumbItems = computed(() => {
  let items = [
    {
      title: 'Printing Center',
      disabled: false,
      to: {name: 'index'},
    },
    {
      title: 'Proizvodi',
      disabled: false,
      to: {name: 'proizvodi'},
    },
    props.title
  ];
  if(props.category) items.splice(2, 0, props.category)
  return items;
})
</script>

<style>
.product-title {
  position: absolute;
  bottom: -10px;
  left: 10%;
  width: 80%;
  z-index: 4444444;
  box-shadow: 0px 10px 18px 0px rgba(22, 22, 22, 0.66);
  background-color: #2196F3;
}

.product-card {
  box-shadow: 0px 10px 18px 0px rgba(44, 44, 44, 0.66);
}
</style>