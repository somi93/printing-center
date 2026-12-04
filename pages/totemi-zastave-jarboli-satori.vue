<template>
  <gallery title="Totemi" :items="items"></gallery>
</template>

<script setup>
import Gallery from '~/components/gallery/gallery'

const items = ref([
  {
    client: 'A Blok',
    description: 'Totem',
    images: [
      {
        src: '/inspire/media/images/products/totems/a-blok/A-BLOK-Totem-1.jpg'
      },
      {
        src: '/inspire/media/images/products/totems/a-blok/A-BLOK-Totem-2.jpg'
      },
      {
        src: '/inspire/media/images/products/totems/a-blok/A-BLOK-Totem-3.jpg'
      },
    ]
  },
  {
    client: 'A Blok',
    description: 'Totem',
    images: [
      {
        src: '/inspire/media/images/products/totems/a-blok/A-BLOK-totem-sa-putokazom-1.jpg'
      },
      {
        src: '/inspire/media/images/products/totems/a-blok/A-BLOK-totem-sa-putokazom-2.jpg'
      },
      {
        src: '/inspire/media/images/products/totems/a-blok/A-BLOK-totem-sa-putokazom-3.jpg'
      },
    ]
  },
  {
    client: 'Resort Fruške Terme',
    description: 'Totem',
    images: [
      {
        src: '/inspire/media/images/products/totems/fruske-terme/RESORT-FRUSKE-TERME-Totem-1.jpg'
      },
      {
        src: '/inspire/media/images/products/totems/fruske-terme/RESORT-FRUSKE-TERME-Totem-2.jpg'
      },
      {
        src: '/inspire/media/images/products/totems/fruske-terme/RESORT-FRUSKE-TERME-Totem-3.jpg'
      },
      {
        src: '/inspire/media/images/products/totems/fruske-terme/RESORT-FRUSKE-TERME-Totem-4.jpg'
      },
    ]
  },
  {
    client: 'Veletržnica Beograd',
    description: 'Totem',
    images: [
      {
        src: '/inspire/media/images/products/totems/veletrznica/VELETRZNICA-BEOGRAD-1.jpg'
      },
      {
        src: '/inspire/media/images/products/totems/veletrznica/VELETRZNICA-BEOGRAD-2.jpg'
      },
      {
        src: '/inspire/media/images/products/totems/veletrznica/VELETRZNICA-BEOGRAD-3.jpg'
      },
      {
        src: '/inspire/media/images/products/totems/veletrznica/VELETRZNICA-BEOGRAD-4.jpg'
      },
    ]
  },
  {
    client: 'MTS',
    description: 'Montažno-demontažni šator',
    images: [
      {
        src: '/inspire/media/images/products/totems/mts/mts1.jpg'
      },
      {
        src: '/inspire/media/images/products/totems/mts/mts2.jpg'
      },
    ]
  },
  {
    client: 'Reklamni šator',
    description: 'Montažno-demontažni šator',
    images: [
      {
        src: '/inspire/media/images/products/totems/reklamni/PRINTING-CENTER-1.jpg'
      },
    ]
  },
  {
    client: 'Aman Plus',
    description: 'Zastave',
    images: [
      {
        src: '/inspire/media/images/products/totems/aman/ZASTAVA-1.jpg'
      },
    ]
  },
]);

useHead({
  title: 'Printing Center - Totemi',
  link: [
    {
      rel: 'canonical',
      href: 'https://www.printing-center.eu/products/totemi-zastave-jarboli-satori'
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
      content: 'Printing Center - Totemi',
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
      content: 'https://www.printing-center.eu/products/totemi-zastave-jarboli-satori',
    },
  ],
});
</script>