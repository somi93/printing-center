<template>
  <gallery title="Reklamni display" :items="items"></gallery>
</template>

<script setup>
import Gallery from '~/components/gallery/gallery'

const items = ref([
  {
    client: 'Carnex - Nadogradnja frižidera',
    description: '',
    images: [
      {
        src: '/inspire/media/images/products/ad-display/carnex/NADOGRADNJA FRIZIDERA (1).jpg'
      },
      {
        src: '/inspire/media/images/products/ad-display/carnex/NADOGRADNJA FRIZIDERA (2).jpg'
      },
      {
        src: '/inspire/media/images/products/ad-display/carnex/NADOGRADNJA FRIZIDERA (3).jpg'
      },
    ]
  },
  {
    client: 'Carnex - Obeležavanje rafova',
    description: '',
    images: [
      {
        src: '/inspire/media/images/products/ad-display/carnex/RAFOVI (1).jpg'
      },
      {
        src: '/inspire/media/images/products/ad-display/carnex/RAFOVI (2).jpg'
      }
    ]
  },
  {
    client: 'Carnex - Impresivna polica',
    description: '',
    images: [
      {
        src: '/inspire/media/images/products/ad-display/carnex/IMPRESIVNA POLICA.jpg'
      },
      {
        src: '/inspire/media/images/products/ad-display/carnex/IMPRESIVNA POLICA 1.jpg'
      },
      {
        src: '/inspire/media/images/products/ad-display/carnex/IMPRESIVNA POLICA (1).jpg'
      },
      {
        src: '/inspire/media/images/products/ad-display/carnex/IMPRESIVNA POLICA (2).jpg'
      },
    ]
  },
  {
    client: 'Carnex - Paletno ostrvo',
    description: '',
    images: [
      {
        src: '/inspire/media/images/products/ad-display/carnex/PALETNO OSTRVO (1).jpg'
      },
      {
        src: '/inspire/media/images/products/ad-display/carnex/PALETNO OSTRVO (2).jpg'
      },
      {
        src: '/inspire/media/images/products/ad-display/carnex/PALETNO OSTRVO (3).jpg'
      },
      {
        src: '/inspire/media/images/products/ad-display/carnex/PALETNO OSTRVO (4).jpg'
      },
      {
        src: '/inspire/media/images/products/ad-display/carnex/PALETNO OSTRVO (5).jpg'
      },
    ]
  },
]);

useHead({
  title: 'Printing Center - Reklamni display',
  link: [
    {
      rel: 'canonical',
      href: 'https://www.printing-center.eu/reklamni-display'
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
      content: 'printing center, autografika, LED 3D slova i svetleće reklame, štamparija, digitalna štampa, reklamni display'
    },
    {
      property: 'og:title',
      content: 'Printing Center - Reklamni display',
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
      content: 'https://www.printing-center.eu/reklamni-display'
    },
  ],
});
</script>
