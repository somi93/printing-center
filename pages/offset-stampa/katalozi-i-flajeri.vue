<template>
  <gallery :category="{to: {name: 'offset-stampa'}, title: 'Offset štampa'}" title="Katalozi i flajeri" :items="items"></gallery>
</template>

<script setup>
import Gallery from '~/components/gallery/gallery'

const items = ref([
  {
    client: 'Chips Way',
    description: 'Katalozi',
    images: [
      {
        src: '/inspire/media/images/products/catalogs/chips/CACANSKI CHIPS katalog 1.jpg'
      },
      {
        src: '/inspire/media/images/products/catalogs/chips/CACANSKI CHIPS katalog 2.jpg'
      },
    ]
  },
  {
    client: 'Cool Gear',
    description: 'Flajer',
    images: [
      {
        src: '/inspire/media/images/products/catalogs/cool-gear/flajer1.jpg'
      }
    ]
  },
  {
    client: 'Ključarska radnja Ivanović',
    description: 'Flajer',
    images: [
      {
        src: '/inspire/media/images/products/catalogs/ivanovic/IVANOVIC FLAJER 1.jpg'
      }
    ]
  },
  {
    client: 'Svet Mama',
    description: 'Flajeri',
    images: [
      {
        src: '/inspire/media/images/products/catalogs/svet-mama/flajer 1.jpg'
      },
      {
        src: '/inspire/media/images/products/catalogs/svet-mama/flajer 2.jpg'
      },
      {
        src: '/inspire/media/images/products/catalogs/svet-mama/flajer 3.jpg'
      },
    ]
  },
]);

useHead({
  title: 'Printing Center - Katalozi i flajeri',
  link: [
    {
      rel: 'canonical',
      href: 'https://www.printing-center.eu/offset-stampa/katalozi-i-flajeri'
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
      content: 'printing center, autografika, LED 3D slova i svetleće reklame, štamparija, digitalna štampa, offset štampa, katalozi i flajeri'
    },
    {
      property: 'og:title',
      content: 'Printing Center - Katalozi i flajeri',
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
      href: 'https://www.printing-center.eu/offset-stampa/katalozi-i-flajeri'
    },
  ],
});
</script>