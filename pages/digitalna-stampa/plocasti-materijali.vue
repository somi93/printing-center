<template>
  <gallery :category="{to: {name: 'digitalna-stampa'}, title: 'Digitalna štampa'}" title="Pločasti materijali" :items="items"></gallery>
</template>

<script setup>
import Gallery from '~/components/gallery/gallery'

const items = ref([
  {
    client: 'Alexandar Cosmetics',
    description: 'Pena karton',
    images: [
      {
        src: '/inspire/media/images/products/plate-materials/alexandar/PENA KARTON (1).jpg'
      },
      {
        src: '/inspire/media/images/products/plate-materials/alexandar/PENA KARTON (2).jpg'
      },
      {
        src: '/inspire/media/images/products/plate-materials/alexandar/PENA KARTON (3).jpg'
      },
    ]
  },
  {
    client: 'Aman',
    description: 'Šper ploča',
    images: [
      {
        src: '/inspire/media/images/products/plate-materials/aman/AMAN sper ploca 1.jpg'
      },
      {
        src: '/inspire/media/images/products/plate-materials/aman/AMAN sper ploca 2.jpg'
      },
      {
        src: '/inspire/media/images/products/plate-materials/aman/AMAN sper ploca 3.jpg'
      },
      {
        src: '/inspire/media/images/products/plate-materials/aman/AMAN sper ploca 4.jpg'
      },
    ]
  },
  {
    client: 'FEST 2020',
    description: 'Pena karton',
    images: [
      {
        src: '/inspire/media/images/products/plate-materials/fest-2020/PENA KARTON (1).jpg'
      },
      {
        src: '/inspire/media/images/products/plate-materials/fest-2020/PENA KARTON (2).jpg'
      },
      {
        src: '/inspire/media/images/products/plate-materials/fest-2020/PENA KARTON (3).jpg'
      },
      {
        src: '/inspire/media/images/products/plate-materials/fest-2020/PENA KARTON (4).jpg'
      },
      {
        src: '/inspire/media/images/products/plate-materials/fest-2020/PENA KARTON (5).jpg'
      },
    ]
  },
  {
    client: 'FEST 2021',
    description: 'Pena karton',
    images: [
      {
        src: '/inspire/media/images/products/plate-materials/fest-2021/PENA KARTON (1).jpg'
      },
      {
        src: '/inspire/media/images/products/plate-materials/fest-2021/PENA KARTON (2).jpg'
      },
      {
        src: '/inspire/media/images/products/plate-materials/fest-2021/PENA KARTON (3).jpg'
      },
      {
        src: '/inspire/media/images/products/plate-materials/fest-2021/PENA KARTON (4).jpg'
      },
      {
        src: '/inspire/media/images/products/plate-materials/fest-2021/PENA KARTON (5).jpg'
      },
      {
        src: '/inspire/media/images/products/plate-materials/fest-2021/PENA KARTON (6).jpg'
      },
    ]
  },
  {
    client: 'Muzej Smederevo',
    description: 'Pena karton',
    images: [
      {
        src: '/inspire/media/images/products/plate-materials/muzej-smederevo/PENA KARTON (1).jpg'
      },
      {
        src: '/inspire/media/images/products/plate-materials/muzej-smederevo/PENA KARTON (2).jpg'
      },
      {
        src: '/inspire/media/images/products/plate-materials/muzej-smederevo/PENA KARTON (3).jpg'
      },
      {
        src: '/inspire/media/images/products/plate-materials/muzej-smederevo/PENA KARTON (4).jpg'
      },
      {
        src: '/inspire/media/images/products/plate-materials/muzej-smederevo/PENA KARTON (5).jpg'
      },
    ]
  },
]);

useHead({
  title: 'Printing Center - Pločasti materijali',
  link: [
    {
      rel: 'canonical',
      href: 'https://www.printing-center.eu/digitalna-stampa/plocasti-materijali'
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
      content: 'printing center, autografika, LED 3D slova i svetleće reklame, štamparija, digitalna štampa, pločasti materijali'
    },
    {
      property: 'og:title',
      content: 'Printing Center - Pločasti materijali',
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
      content: 'https://www.printing-center.eu/digitalna-stampa/plocasti-materijali'
    },
  ],
});
</script>