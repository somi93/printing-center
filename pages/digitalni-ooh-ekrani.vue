<template>
  <gallery title="Digitalni OOH ekrani" :items="items"></gallery>
</template>

<script setup>
import Gallery from '~/components/gallery/gallery'

const items = ref([
  {
    client: 'A Blok',
    description: 'Svetleći display',
    images: [
      {
        src: '/inspire/media/images/products/ooh/a-blok/A-BLOK-svetleci-display-1.jpg'
      },
      {
        src: '/inspire/media/images/products/ooh/a-blok/A-BLOK-svetleci-display-2.jpg'
      },
    ]
  },
  {
    client: 'Resort Fruške Terme',
    description: 'Svetleći display',
    images: [
      {
        src: '/inspire/media/images/products/ooh/fruske-terme/OOH-1.jpg'
      },
      {
        src: '/inspire/media/images/products/ooh/fruske-terme/OOH-2.jpg'
      },
      {
        src: '/inspire/media/images/products/ooh/fruske-terme/OOH-3.jpg'
      },
    ]
  },
  {
    client: 'Lidl',
    description: 'Svetleći display',
    images: [
      {
        src: '/inspire/media/images/products/ooh/lidl/LIDL-1.jpg'
      },
      {
        src: '/inspire/media/images/products/ooh/lidl/LIDL-2.jpg'
      },
    ]
  },
  {
    client: 'Skijališta Srbije',
    description: 'Svetleći display',
    images: [
      {
        src: '/inspire/media/images/products/ooh/skijalista/SKIJALISTA-SRBIJE-Svetelci-display-1.jpg'
      },
      {
        src: '/inspire/media/images/products/ooh/skijalista/SKIJALISTA-SRBIJE-Svetelci-display-2.jpg'
      },
      {
        src: '/inspire/media/images/products/ooh/skijalista/SKIJALISTA-SRBIJE-Svetelci-display-3.jpg'
      },
    ]
  },
  {
    client: 'MediGroup',
    description: 'Svetleći display',
    images: [
      {
        src: '/inspire/media/images/products/ooh/medigroup/MEDIGROUP-svetleci-display-1.jpg'
      },
    ]
  },
  {
    client: 'Šumadija Kragujevac',
    description: 'Svetleći display',
    images: [
      {
        src: '/inspire/media/images/products/ooh/sumadija/SUMADIJA-KRAGUJEVAC-Svetleci-display-1.jpg'
      },
      {
        src: '/inspire/media/images/products/ooh/sumadija/SUMADIJA-KRAGUJEVAC-Svetleci-display-2.jpg'
      },
      {
        src: '/inspire/media/images/products/ooh/sumadija/SUMADIJA-KRAGUJEVAC-Svetleci-display-3.jpg'
      },
    ]
  },
  {
    client: 'Garažni Display',
    description: 'Svetleći display',
    images: [
      {
        src: '/inspire/media/images/products/ooh/garazni/DISPLAY-1.jpg'
      },
      {
        src: '/inspire/media/images/products/ooh/garazni/DISPLAY-2.jpg'
      },
    ]
  },
  {
    client: 'Vivo Shopping Park',
    description: 'Svetleći display',
    images: [
      {
        src: '/inspire/media/images/products/ooh/vivo/VIVO-SHOPPING-PARK-1.jpg'
      },
      {
        src: '/inspire/media/images/products/ooh/vivo/VIVO-SHOPPING-PARK-2.jpg'
      },
    ]
  },
]);

useHead({
  title: 'Printing Center - Digitalni OOH ekrani',
  link: [
    {
      rel: 'canonical',
      href: 'https://www.printing-center.eu/products/digitalni-ooh-ekrani.vue'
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
      content: 'Printing Center - Digitalni OOH ekrani',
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
      content: 'https://www.printing-center.eu/products/digitalni-ooh-ekrani.vue',
    },
  ],
});
</script>