<template>
  <gallery title="Roll up i pop up" :items="items"></gallery>
</template>

<script setup>
import Gallery from '~/components/gallery/gallery'

const items = ref([
  {
    client: 'Dom Jevreja Grujića',
    description: 'Roll up',
    images: [
      {
        src: '/inspire/media/images/products/roll/dom-jevreja-grujica/Dom Jevrema Grujica.jpg'
      },
    ]
  },
  {
    client: 'Pizzeria Dragulj',
    description: 'Roll up',
    images: [
      {
        src: '/inspire/media/images/products/roll/dragulj/Pizzerija Dragulj.jpg'
      },
    ]
  },
  {
    client: 'Svet Mama',
    description: 'Roll up',
    images: [
      {
        src: '/inspire/media/images/products/roll/svet-mama/rollup2.jpg'
      },
    ]
  },
  {
    client: 'Tribun Tours',
    description: 'Roll up',
    images: [
      {
        src: '/inspire/media/images/products/roll/tribun/rollup1.jpg'
      },
    ]
  },
]);

useHead({
  title: 'Printing Center - Roll up i pop up',
  link: [
    {
      rel: 'canonical',
      href: 'https://www.printing-center.eu/products/roll-up-i-pop-up'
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
      content: 'Printing Center - Roll up i pop up',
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
      content: 'https://www.printing-center.eu/products/roll-up-i-pop-up',
    },
  ],
});
</script>