<template>
  <gallery title="POP-POS materijali" :items="items"></gallery>
</template>

<script setup>
import Gallery from '~/components/gallery/gallery'

const items = ref([
  {
    client: 'Clipsy',
    description: 'POP-POS materijali',
    images: [
      {
        src: '/inspire/media/images/products/pop-pos/clipsy/VOBLER-4.jpg'
      }
    ]
  },
  {
    client: 'Indo Mie',
    description: 'POP-POS materijali',
    images: [
      {
        src: '/inspire/media/images/products/pop-pos/indo-mie/VOBLER-2.jpg'
      }
    ]
  },
  {
    client: 'Varta',
    description: 'POP-POS materijali',
    images: [

      {
        src: '/inspire/media/images/products/pop-pos/varta/VOBLER-5.jpg'
      },
    ]
  },
  {
    client: 'Imlek',
    description: 'POP-POS materijali',
    images: [
      {
        src: '/inspire/media/images/products/pop-pos/imlek/IMLEK-HENGER.jpg'
      },
    ]
  },
  {
    client: 'Imlek',
    description: 'POP-POS materijali',
    images: [
      {
        src: '/inspire/media/images/products/pop-pos/imlek/IMLEK-1.jpg'
      },
      {
        src: '/inspire/media/images/products/pop-pos/imlek/IMLEK-2.jpg'
      },
    ]
  },
  {
    client: 'Balans Jogurt',
    description: 'POP-POS materijali',
    images: [
      {
        src: '/inspire/media/images/products/pop-pos/balance/BALANS-JOGURT-HENGER.jpg'
      },
    ]
  },
  {
    client: 'Aman',
    description: 'POP-POS materijali',
    images: [
      {
        src: '/inspire/media/images/products/pop-pos/aman/AMAN.jpg'
      }
    ]
  },
  {
    client: 'Delta Agrar',
    description: 'POP-POS materijali',
    images: [
      {
        src: '/inspire/media/images/products/pop-pos/delta/VOBLER-6.jpg'
      },
    ]
  },
  {
    client: 'Evelina',
    description: 'POP-POS materijali',
    images: [
      {
        src: '/inspire/media/images/products/pop-pos/evelina/VOBLER-7.jpg'
      },
    ]
  },
  {
    client: 'Heba Voda',
    description: 'POP-POS materijali',
    images: [

      {
        src: '/inspire/media/images/products/pop-pos/heba/HEBA-VODA-HENGER.jpg'
      },
    ]
  },
  {
    client: 'Grekos',
    description: 'POP-POS materijali',
    images: [
      {
        src: '/inspire/media/images/products/pop-pos/grekos/GREKOS-HENGER.jpg'
      },
    ]
  },
  {
    client: 'Kiku',
    description: 'POP-POS materijali',
    images: [
      {
        src: '/inspire/media/images/products/pop-pos/kiku/VOBLER-3.jpg'
      },
    ]
  },
  {
    client: 'Modi',
    description: 'POP-POS materijali',
    images: [
      {
        src: '/inspire/media/images/products/pop-pos/modi/VOBLER-1.jpg'
      },
    ]
  },
  {
    client: 'Svet Mama',
    description: 'POP-POS materijali',
    images: [
      {
        src: '/inspire/media/images/products/pop-pos/svet-mama/SVET-MAMA-1.jpg'
      },
      {
        src: '/inspire/media/images/products/pop-pos/svet-mama/SVET-MAMA-2.jpg'
      },
    ]
  },
  {
    client: 'Pepsico',
    description: 'POP-POS materijali',
    images: [
      {
        src: '/inspire/media/images/products/pop-pos/pepsico/POP-POS-materijal-1.jpg'
      },
    ]
  },
  {
    client: 'Horega',
    description: 'POP-POS materijali',
    images: [
      {
        src: '/inspire/media/images/products/pop-pos/horeca/POP-1.jpg'
      },
      {
        src: '/inspire/media/images/products/pop-pos/horeca/POP-2.jpg'
      },
      {
        src: '/inspire/media/images/products/pop-pos/horeca/POP-3.jpg'
      },
      {
        src: '/inspire/media/images/products/pop-pos/horeca/POP-4.jpg'
      },
    ]
  },
]);

useHead({
  title: 'Printing Center - POP-POS materijali',
  link: [
    {
      rel: 'canonical',
      href: 'https://www.printing-center.eu/products/pop-pos-materijali'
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
      content: 'Printing Center - POP-POS materijali',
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
      content: 'https://www.printing-center.eu/products/pop-pos-materijali',
    },
  ],
});
</script>