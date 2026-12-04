<template>
  <gallery title="Kartonske police" :items="items"></gallery>
</template>

<script setup>
import Gallery from '~/components/gallery/gallery'

const items = ref([
  {
    client: 'Indo Mie',
    description: 'Kartonske police',
    images: [
      {
        src: '/inspire/media/images/products/police/indomie/indomie-polica-1.jpg'
      },
      {
        src: '/inspire/media/images/products/police/indomie/indomie-polica-2.jpg'
      },
    ]
  },
  {
    client: 'Nectar Family',
    description: 'Kartonske police',
    images: [
      {
        src: '/inspire/media/images/products/police/nectar/NECTAR-FAMILY-POLICE-1.jpg'
      },
      {
        src: '/inspire/media/images/products/police/nectar/NECTAR-FAMILY-POLICE-2.jpg'
      },
      {
        src: '/inspire/media/images/products/police/nectar/NECTAR-FAMILY-POLICE-3.jpg'
      },
    ]
  },
  {
    client: 'Indo Mie',
    description: 'Kartonske police',
    images: [

      {
        src: '/inspire/media/images/products/police/indomie/INDOMIE-POLICE-1.jpg'
      },
      {
        src: '/inspire/media/images/products/police/indomie/INDOMIE-POLICE-2.jpg'
      },
    ]
  },
  {
    client: 'Fruc Gasss',
    description: 'Kartonske police',
    images: [
      {
        src: '/inspire/media/images/products/police/fruc/fruc-polica-1.jpg'
      },
    ]
  },
  {
    client: 'Delhaize Srbija',
    description: 'Kartonske police',
    images: [
      {
        src: '/inspire/media/images/products/police/delhaize/DELHAIZE-SRBIJA-POLICA-1.jpg'
      },
      {
        src: '/inspire/media/images/products/police/delhaize/DELHAIZE-SRBIJA-POLICA-2.jpg'
      },
      {
        src: '/inspire/media/images/products/police/delhaize/DELHAIZE-SRBIJA-POLICA-3.jpg'
      },
    ]
  },
  {
    client: 'Čačanski čips',
    description: 'Kartonske police',
    images: [
      {
        src: '/inspire/media/images/products/police/chipsway/CACANSKI-CHIPS.jpg'
      },
    ]
  },
  {
    client: 'Aqua Viva',
    description: 'Kartonske police',
    images: [
      {
        src: '/inspire/media/images/products/police/aqua-viva/AKVA-VIVA.jpg'
      }
    ]
  },
  {
    client: 'Cool Gear',
    description: 'Kartonske police',
    images: [
      {
        src: '/inspire/media/images/products/police/cool-gear/COLL-GEAR.jpg'
      },
    ]
  },
  {
    client: 'Weiss Light Srbija',
    description: 'Kartonske police',
    images: [
      {
        src: '/inspire/media/images/products/police/weiss/WEISS-LIGHT-SRBIJA.jpg'
      },
    ]
  },
]);

useHead({
  title: 'Printing Center - Kartonske police',
  link: [
    {
      rel: 'canonical',
      href: 'https://www.printing-center.eu/products/kartonske-police-i-paletni-omotaci'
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
      content: 'Printing Center - Kartonske police',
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
      content: 'https://www.printing-center.eu/products/kartonske-police-i-paletni-omotaci',
    },
  ],
});
</script>