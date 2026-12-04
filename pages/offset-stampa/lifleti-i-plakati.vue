<template>
  <gallery :category="{to: {name: 'offset-stampa'}, title: 'Offset štampa'}" title="Lifleti i plakati" :items="items"></gallery>
</template>

<script setup>
import Gallery from '~/components/gallery/gallery'

const items = ref([
  {
    client: 'Svet Mama',
    description: 'Lifleti i plakati',
    images: [
      {
        src: '/inspire/media/images/products/plackets/svet-mama/diploma.jpg'
      },
      {
        src: '/inspire/media/images/products/plackets/svet-mama/flajer2.jpg'
      },
    ]
  }
]);

useHead({
  title: 'Printing Center - Lifleti i plakati',
  link: [
    {
      rel: 'canonical',
      href: 'https://www.printing-center.eu/offset-stampa/lifleti-i-plakati'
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
      content: 'printing center, autografika, LED 3D slova i svetleće reklame, štamparija, digitalna štampa, offset štampa, lifleti i plakati'
    },
    {
      property: 'og:title',
      content: 'Printing Center - Lifleti i plakati',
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
      href: 'https://www.printing-center.eu/offset-stampa/lifleti-i-plakati'
    },
  ],
});
</script>