<template>
  <gallery :category="{to: {name: 'offset-stampa'}, title: 'Offset štampa'}" title="Memorandumi i vizit karte" :items="items"></gallery>
</template>

<script setup>
import Gallery from '~/components/gallery/gallery'

const items = ref([
  {
    client: 'Agencija Biro',
    description: 'Memorandum i vizit karta',
    images: [
      {
        src: '/inspire/media/images/products/memorandums/agencija-biro/AGENCIJA BIRO.jpg'
      },
    ]
  },
  {
    client: 'Printing Center',
    description: 'Memorandum i vizit karta',
    images: [
      {
        src: '/inspire/media/images/products/memorandums/printing-center/PRINTING CENTER.jpg'
      },
    ]
  },
  {
    client: 'SIOMONT',
    description: 'Memorandum i vizit karta',
    images: [
      {
        src: '/inspire/media/images/products/memorandums/siomont/SIOMONT.jpg'
      },
    ]
  },
  {
    client: 'Stanisavljevic Prevoz',
    description: 'Memorandum i vizit karta',
    images: [
      {
        src: '/inspire/media/images/products/memorandums/stanisavljevic/STANISAVLJEVIC PREVOZ.jpg'
      },
    ]
  },
  {
    client: 'Svet Mama',
    description: 'vizit karta',
    images: [
      {
        src: '/inspire/media/images/products/memorandums/svet-mama/SVET MAMA.jpg'
      }
    ]
  }
]);

useHead({
  title: 'Printing Center - Memorandumi i vizit karte',
  link: [
    {
      rel: 'canonical',
      href: 'https://www.printing-center.eu/offset-stampa/memorandumi-i-vizit-karte'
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
      content: 'printing center, autografika, LED 3D slova i svetleće reklame, štamparija, digitalna štampa, offset štampa, memorandumi i vizit karte'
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
      href: 'https://www.printing-center.eu/offset-stampa/memorandumi-i-vizit-karte'
    },
  ],
});
</script>