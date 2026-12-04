<template>
  <gallery title="Promo stand i štand" :items="items"></gallery>
</template>

<script setup>
import Gallery from '~/components/gallery/gallery'

const items = ref([
  {
    client: 'Exit',
    description: 'Štand',
    images: [
      {
        src: '/inspire/media/images/products/stand/exit/EXIT-stand-1.jpg'
      },
      {
        src: '/inspire/media/images/products/stand/exit/EXIT-stand-2.jpg'
      },
      {
        src: '/inspire/media/images/products/stand/exit/EXIT-stand-3.jpg'
      },
      {
        src: '/inspire/media/images/products/stand/exit/EXIT-stand-4.jpg'
      },
    ]
  },
  {
    client: 'Samsung',
    description: 'Štand',
    images: [
      {
        src: '/inspire/media/images/products/stand/samsung/SAMSUNG-stand-1.jpg'
      },
      {
        src: '/inspire/media/images/products/stand/samsung/SAMSUNG-stand-2.jpg'
      },
    ]
  },
  {
    client: 'Dunav Osiguranje',
    description: 'Štand',
    images: [
      {
        src: '/inspire/media/images/products/stand/dunav/DUNAV-OSIGURANJE-stand-1.jpg'
      },
      {
        src: '/inspire/media/images/products/stand/dunav/DUNAV-OSIGURANJE-stand-2.jpg'
      },
      {
        src: '/inspire/media/images/products/stand/dunav/DUNAV-OSIGURANJE-stand-3.jpg'
      },
    ]
  },
  {
    client: 'Aqua Viva',
    description: 'Promo stand',
    images: [
      {
        src: '/inspire/media/images/products/stand/aqua-viva/AQUA-VIVA-SPORT-1.jpg'
      },
      {
        src: '/inspire/media/images/products/stand/aqua-viva/AQUA-VIVA-SPORT-2.jpg'
      },
    ]
  },
  {
    client: 'Piraeus Banka',
    description: 'Štand',
    images: [
      {
        src: '/inspire/media/images/products/stand/piraeus/PIREUS-BANKA-stand-1.jpg'
      },
    ]
  },
  {
    client: 'Svet Mama',
    description: 'Promo stand',
    images: [
      {
        src: '/inspire/media/images/products/stand/svet-mama/SVET-MAMA-promo-pult-1.jpg'
      },
    ]
  },
  {
    client: 'Gricko and Fan',
    description: 'Promo stand',
    images: [
      {
        src: '/inspire/media/images/products/stand/gricko/GRICKO-AND-FAN-promo-pult-1.jpg'
      },
    ]
  },
  {
    client: 'Dietea',
    description: 'Promo stand',
    images: [
      {
        src: '/inspire/media/images/products/stand/dietea/DIETEA-promo-pult-1.jpg'
      },
    ]
  },
]);

useHead({
  title: 'Printing Center - Promo stand i štand',
  link: [
    {
      rel: 'canonical',
      href: 'https://www.printing-center.eu/products/promo-pult-i-stand'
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
      content: 'Printing Center - Promo stand i štand',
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
      content: 'https://www.printing-center.eu/products/promo-pult-i-stand',
    },
  ],
});
</script>