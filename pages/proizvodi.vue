<template>
  <div class="text-white pagetitle py-12 elevation-1" style="background-color: #10161d">
    <h1 class="text-h4 secondary--text text-center">Proizvodi</h1>
  </div>
  <v-container>
    <v-breadcrumbs
        class="pt-0 pl-0"
        :items="breadcrumbItems">
    </v-breadcrumbs>
    <v-row>
      <template v-for="product in products">
        <v-col cols="12" md="3" style="aspect-ratio: 0.85">
          <v-card
              :to="product.to"
              data-aos="flip-up"
              class="fill-height product-card rounded-lg"
              rounded="large"
              style="overflow: visible;position: relative">
            <v-img
                v-if="product.img"
                :alt="product.title"
                position="top"
                aspect-ratio="0.8"
                class="rounded-lg"
                cover
                :src="product.img"
                style="position: relative">
            </v-img>
            <div class="product-title py-2 rounded-lg">
              <h1 style="line-height: 1.1;" class="text-center text-h6">{{ product.title }}</h1>
            </div>
          </v-card>
        </v-col>
      </template>
    </v-row>
  </v-container>
</template>

<script setup>
import data from '~/api/menu.js';
import {mdiPrinter, mdiRotate3d, mdiTruckFastOutline, mdiArtboard, mdiBillboard, mdiLibraryShelves  } from '@mdi/js'

const products = ref(data[0].children);
const breadcrumbItems = computed(() => {
  let items = [
    {
      title: 'Printing Center',
      disabled: false,
      to: {name: 'index'},
    },
    {
      title: 'Proizvodi',
      disabled: true,
    }
  ];
  return items;
})
</script>