<template>
  <div class="text-white pagetitle py-12 elevation-1" style="background-color: #10161d">
    <h1 class="text-h4 secondary--text text-center">Digitalna štampa</h1>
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

const products = ref(data[0].children[0].children);
const breadcrumbItems = computed(() => {
  let items = [
    {
      title: 'Printing Center',
      disabled: false,
      to: {name: 'index'},
    },
    {
      title: 'Proizvodi',
      to: {name: 'proizvodi'},
      disabled: false,
    },
    {
      title: 'Digitalna štampa',
      disabled: true,
    }
  ];
  return items;
})

useHead({
  title: 'Printing Center - Digitalna štampa',
  link: [
    {
      rel: 'canonical',
      href: 'https://www.printing-center.eu/digitalna-stampa'
    }
  ],
  meta: [
    {
      name: 'robots',
      content: 'index, follow'
    },
    {
      name: "description",
      content: `Printing Center je štamparija specijalizovana za digitalnu štampu.Posedujemo tim školovanih grafičkih dizajnera koji prave kvalitetna grafička rešenja i pripreme za štampu. Garantujemo, spremni smo da opravdamo vaša očekivanja u potpunosti.`,
    },
    {
      hid: 'keywords',
      name: 'keywords',
      content: 'printing center, autografika, LED 3D slova i svetleće reklame, štamparija, digitalna štampa, offset štampa, svetleće reklame, dizajn'
    },
    {
      property: 'og:title',
      content: 'Printing Center - Digitalna štampa',
    },
    {
      property: 'og:description',
      content: `Printing Center je štamparija specijalizovana za digitalnu štampu.Posedujemo tim školovanih grafičkih dizajnera koji prave kvalitetna grafička rešenja i pripreme za štampu. Garantujemo, spremni smo da opravdamo vaša očekivanja u potpunosti.`,
    },
    {
      property: 'og:image',
      content: 'https://printing-center.eu/inspire/media/images/logo-full.png',
    },
    {
      property: 'og:type',
      content: 'website',
    },
    {
      property: 'og:url',
      content: 'https://www.printing-center.eu/digitalna-stampa'
    },
  ]
});
</script>