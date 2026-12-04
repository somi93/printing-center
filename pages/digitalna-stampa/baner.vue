<template>
  <gallery :category="{to: {name: 'digitalna-stampa'}, title: 'Digitalna štampa'}" title="Baner i mesh" :items="items"></gallery>
</template>

<script setup>
import Gallery from '~/components/gallery/gallery'

const items = ref([
  {
    client: 'A Blok',
    description: 'Meš platno',
    images: [
      {
        src: '/inspire/media/images/products/banners/a-blok/A-Blok-mes-platno-1.jpg'
      },
      {
        src: '/inspire/media/images/products/banners/a-blok/A-Blok-mes-platno-2.jpg'
      },
      {
        src: '/inspire/media/images/products/banners/a-blok/A-Blok-mes-platno-3.jpg'
      },
    ]
  },
  {
    client: 'A Blok',
    description: 'Ceradno platno',
    images: [
      {
        src: '/inspire/media/images/products/banners/a-blok/A-Blok-ceradno-platno-1.jpg'
      }
    ]
  },
  {
    client: 'Novi Dorćol',
    description: 'Ceradno platno',
    images: [
      {
        src: '/inspire/media/images/products/banners/novi-dorcol/NOVI-DORCOL-ceradno-platno-1.jpg'
      },
      {
        src: '/inspire/media/images/products/banners/novi-dorcol/NOVI-DORCOL-ceradno-platno-2.jpg'
      },
      {
        src: '/inspire/media/images/products/banners/novi-dorcol/NOVI-DORCOL-ceradno-platno-3.jpg'
      },
    ]
  },
  {
    client: 'Novi Dorćol',
    description: 'Meš platno',
    images: [
      {
        src: '/inspire/media/images/products/banners/novi-dorcol/NOVI-DORCOL-mes-platno-1.jpg'
      },
      {
        src: '/inspire/media/images/products/banners/novi-dorcol/NOVI-DORCOL-mes-platno-2.jpg'
      },
      {
        src: '/inspire/media/images/products/banners/novi-dorcol/NOVI-DORCOL-mes-platno-3.jpg'
      },
    ]
  },
  {
    client: 'Resort Fruške Terme',
    description: 'Meš platno',
    images: [
      {
        src: '/inspire/media/images/products/banners/fruske-terme/RESORT-FRUSKE-TERME-mes-platno-1.jpg'
      },
      {
        src: '/inspire/media/images/products/banners/fruske-terme/RESORT-FRUSKE-TERME-mes-platno-2.jpg'
      },
      {
        src: '/inspire/media/images/products/banners/fruske-terme/RESORT-FRUSKE-TERME-mes-platno-3.jpg'
      },
      {
        src: '/inspire/media/images/products/banners/fruske-terme/RESORT-FRUSKE-TERME-mes-platno-4.jpg'
      },
    ]
  },
  {
    client: 'Beogradska Zima CEBEF 2020',
    description: '',
    images: [
      {
        src: '/inspire/media/images/products/banners/cebef/CEBEF-1.jpg'
      },
      {
        src: '/inspire/media/images/products/banners/cebef/CEBEF-2.jpg'
      },
      {
        src: '/inspire/media/images/products/banners/cebef/CEBEF-3.jpg'
      },
      {
        src: '/inspire/media/images/products/banners/cebef/CEBEF-4.jpg'
      },
      {
        src: '/inspire/media/images/products/banners/cebef/CEBEF-5-.jpg'
      },
    ]
  },
  {
    client: 'City Residence',
    description: 'Meš platno',
    images: [
      {
        src: '/inspire/media/images/products/banners/city-residence/CITY-RESIDENCE-mes-platno-1.jpg'
      },
      {
        src: '/inspire/media/images/products/banners/city-residence/CITY-RESIDENCE-mes-platno-2.jpg'
      },
      {
        src: '/inspire/media/images/products/banners/city-residence/CITY-RESIDENCE-mes-platno-3.jpg'
      },
    ]
  },
  {
    client: 'BIP',
    description: 'Ceradno platno',
    images: [
      {
        src: '/inspire/media/images/products/banners/bip/BIP-ceradno-platno.jpg'
      },
    ]
  },
  {
    client: 'Aman',
    description: 'Bilbordi',
    images: [
      {
        src: '/inspire/media/images/products/banners/aman/AMAN-BILBORD-1.jpg'
      },
      {
        src: '/inspire/media/images/products/banners/aman/AMAN-BILBORD-2.jpg'
      },
    ]
  },
  {
    client: 'Iverak',
    description: 'Ceradno platno',
    images: [
      {
        src: '/inspire/media/images/products/banners/iverak/IVERAK-ceradno-platno-1.jpg'
      },
      {
        src: '/inspire/media/images/products/banners/iverak/IVERAK-ceradno-platno-2.jpg'
      },
    ]
  },
  {
    client: 'Novi Dorćol',
    description: 'Bilbordi',
    images: [
      {
        src: '/inspire/media/images/products/banners/novi-dorcol/NOVI-DORCOL-1.jpg'
      },
      {
        src: '/inspire/media/images/products/banners/novi-dorcol/NOVI-DORCOL-2.jpg'
      },
      {
        src: '/inspire/media/images/products/banners/novi-dorcol/NOVI-DORCOL-3.jpg'
      },
    ]
  },
]);

useHead({
  title: 'Printing Center - Baner i mesh',
  link: [
    {
      rel: 'canonical',
      href: 'https://www.printing-center.eu/products/baner'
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
      content: 'printing center, autografika, LED 3D slova i svetleće reklame, štamparija, digitalna štampa, baner i mesh'
    },
    {
      property: 'og:title',
      content: 'Printing Center - Baner i mesh',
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
      content: 'https://www.printing-center.eu/products/baner',
    },
  ],
});
</script>