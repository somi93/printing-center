<template>
  <div class="bg-surface py-15">
    <v-container>
      <v-row justify="center">
        <v-col cols="12" md="10" lg="10" xl="6">
          <printing-title
              class="mb-12">
            Dizajn i priprema za štampu
          </printing-title>
          <p class="mb-4 text-center">
            Posedujemo tim školovanih grafičkih dizajnera, koji prave kvalitetna grafička rešenja i pripreme za štampu.
            Veoma brzo i lako realizujemo zamisao naših klijenata. Spremni smo da na osnovu stečenog iskustva uvek damo
            savet ili sugestiju pri donošenju odluka u dizajnerskom procesu.
          </p>
          <p class="mb-4 text-center">
            PRUŽAMO SVEOBUHVATNE USLUGE OD IDEJE DO REALIZACIJE.
          </p>
          <!--          <v-row justify="center" class="mt-8">-->
          <!--            <v-col cols="12" align="center">-->
          <!--              <v-img width="596px" max-width="100%" src="/inspire/media/images/design/1.jpg"></v-img>-->
          <!--            </v-col>-->
          <!--            <v-col cols="12" md="6">-->
          <!--              <v-img max-width="100%" src="/inspire/media/images/design/2.jpg"></v-img>-->
          <!--            </v-col>-->
          <!--            <v-col cols="12" md="6">-->
          <!--              <v-img max-width="100%" src="/inspire/media/images/design/3.jpg"></v-img>-->
          <!--            </v-col>-->
          <!--            <v-col cols="12" md="6">-->
          <!--              <v-img max-width="100%" src="/inspire/media/images/design/4.jpg"></v-img>-->
          <!--            </v-col>-->
          <!--            <v-col cols="12" md="6">-->
          <!--              <v-img max-width="100%" src="/inspire/media/images/design/5.jpg"></v-img>-->
          <!--            </v-col>-->
          <!--          </v-row>-->
        </v-col>
        <v-col cols="12">
          <printing-swiper :photos="clients"></printing-swiper>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script setup>
import PrintingTitle from '~/components/global/title';

import {useDisplay} from 'vuetify'

const {mobile} = useDisplay();
import PrintingSwiper from "~/components/global/PrintingSwiper";

const clients = ref([
  {
    name: '1',
    image: '/inspire/media/images/design/1.jpg'
  },
  {
    name: '1',
    image: '/inspire/media/images/design/2.jpg'
  },
  {
    name: '1',
    image: '/inspire/media/images/design/3.jpg'
  },
  {
    name: '1',
    image: '/inspire/media/images/design/4.jpg'
  },
  {
    name: '1',
    image: '/inspire/media/images/design/5.jpg'
  },
])

useHead({
  title: 'Printing Center - Dizajn i priprema za štampu',
  link: [
    {
      rel: 'canonical',
      href: 'https://www.printing-center.eu/dizajn-i-priprema-za-stampu'
    }
  ],
  meta: [
    {
      name: 'robots',
      content: 'index, follow'
    },
    {
      name: "description",
      content: `Printing Center je štamparija specijalizovana za digitalnu štampu.Posedujemo tim školovanih grafičkih dizajnera koji prave kvalitetna grafička rešenja i pripreme za štampu. Veoma brzo i lako realizujemo zamisao naših klijenata.`,
    },
    {
      hid: 'keywords',
      name: 'keywords',
      content: 'printing center, autografika, LED 3D slova i svetleće reklame, štamparija, digitalna štampa'
    },
    {
      property: 'og:title',
      content: 'Printing Center - Dizajn i priprema za štampu',
    },
    {
      property: 'og:description',
      content: `Printing Center je štamparija specijalizovana za digitalnu štampu.Posedujemo tim školovanih grafičkih dizajnera koji prave kvalitetna grafička rešenja i pripreme za štampu. Veoma brzo i lako realizujemo zamisao naših klijenata.`,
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
      href: 'https://www.printing-center.eu/dizajn-i-priprema-za-stampu'
    },
  ],
});
</script>

<style>
.swiper {
  /*width: 1200px;*/
}
</style>