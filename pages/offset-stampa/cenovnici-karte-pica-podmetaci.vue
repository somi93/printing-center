<template>
  <gallery :category="{to: {name: 'offset-stampa'}, title: 'Offset štampa'}" title="Cenovnici, karte pića, podmetači i jelovnici" :items="items"></gallery>
</template>

<script setup>
import Gallery from '~/components/gallery/gallery'

const items = ref([
  {
    client: 'Blue Wave',
    description: 'Menu',
    images: [
      {
        src: '/inspire/media/images/products/pricelist/blue-wave/BLUE WAVE MENU.jpg'
      },
    ]
  },
  {
    client: 'Fabrika S',
    description: 'Menu i podmetač',
    images: [
      {
        src: '/inspire/media/images/products/pricelist/s-menu/FABRIKA S MENU I PODMETAC.jpg'
      },
    ]
  },
]);

useHead({
  title: 'Printing Center - Cenovnici, karte pića, podmetači i jelovnici',
  link: [
    {
      rel: 'canonical',
      href: 'https://www.printing-center.eu/offset-stampa/cenovnici-karte-pica-podmetaci'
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
      content: 'printing center, autografika, LED 3D slova i svetleće reklame, štamparija, digitalna štampa, offset štampa, Cenovnici, karte pića, podmetači i jelovnici'
    },
    {
      property: 'og:title',
      content: 'Printing Center - Memorandumi i vizit karte',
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
      href: 'https://www.printing-center.eu/offset-stampa/cenovnici-karte-pica-podmetaci'
    },
  ],
});
</script>