<template>
  <gallery :category="{to: {name: 'digitalna-stampa'}, title: 'Digitalna štampa'}" title="Autografika" :items="items"></gallery>
</template>

<script setup>
import Gallery from '~/components/gallery/gallery'
const items = ref([
  {
    client: 'Aman',
    description: 'Autografika putničkih vozila',
    images: [
      {
        src: '/inspire/media/images/products/autografika/aman/AMAN-2.jpg'
      },
      {
        src: '/inspire/media/images/products/autografika/aman/AMAN-1.jpg'
      },
    ]
  },
  {
    client: 'Aman',
    description: 'Autografika teretnih vozila',
    images: [
      {
        src: '/inspire/media/images/products/autografika/aman/AMAN-1-1.jpg'
      },
      {
        src: '/inspire/media/images/products/autografika/aman/AMAN-2-1.jpg'
      },
      {
        src: '/inspire/media/images/products/autografika/aman/AMAN-3.jpg'
      },
    ]
  },
  {
    client: 'Carlsberg Srbija',
    description: 'Opel Combo - Lav',
    images: [
      {
        src: '/inspire/media/images/products/autografika/carlsberg/CARLSBERG-1.jpg'
      },
      {
        src: '/inspire/media/images/products/autografika/carlsberg/CALSBERG-2.jpg'
      },
      {
        src: '/inspire/media/images/products/autografika/carlsberg/CARLSBERG-3.jpg'
      },
    ]
  },
  {
    client: 'Carlsberg Srbija',
    description: 'Ford Fiesta - Tuborg',
    images: [
      {
        src: '/inspire/media/images/products/autografika/carlsberg/CARLSBERG-1-1.jpg'
      },
      {
        src: '/inspire/media/images/products/autografika/carlsberg/CARLSBERG-2.jpg'
      },
      {
        src: '/inspire/media/images/products/autografika/carlsberg/CARLSBERG-3-1.jpg'
      },
      {
        src: '/inspire/media/images/products/autografika/carlsberg/CARLSBERG-4.jpg'
      },
    ]
  },
  {
    client: 'Carlsberg Srbija',
    description: 'Opel Combo - Merak',
    images: [
      {
        src: '/inspire/media/images/products/autografika/carlsberg/CARLSBERG-1-2.jpg'
      },
      {
        src: '/inspire/media/images/products/autografika/carlsberg/CARLSBERG-2-1.jpg'
      },
      {
        src: '/inspire/media/images/products/autografika/carlsberg/CARLSBERG-3-2.jpg'
      }
    ]
  },
  {
    client: 'Carlsberg Srbija',
    description: 'Škoda Fabia - Lav',
    images: [
      {
        src: '/inspire/media/images/products/autografika/carlsberg/CARLSBERG-1-3.jpg'
      },
      {
        src: '/inspire/media/images/products/autografika/carlsberg/CARLSBERG-2-2.jpg'
      },
      {
        src: '/inspire/media/images/products/autografika/carlsberg/CARLSBERG-3-3.jpg'
      },
      {
        src: '/inspire/media/images/products/autografika/carlsberg/CARLSBERG-4-1.jpg'
      },
    ]
  },
  {
    client: 'Pekara "Filip Bale"',
    description: '',
    images: [
      {
        src: '/inspire/media/images/products/autografika/filip-bale/PEKARA-FILIP-BALE-1.jpg'
      },
      {
        src: '/inspire/media/images/products/autografika/filip-bale/PEKARA-FILIP-BALE-2.jpg'
      },
    ]
  },
  {
    client: 'Centrosinergija',
    description: '',
    images: [
      {
        src: '/inspire/media/images/products/autografika/centrosinergija/CENTROSINGERGIJA-1.jpg'
      },
      {
        src: '/inspire/media/images/products/autografika/centrosinergija/CENTROSINGERGIJA-2.jpg'
      },
      {
        src: '/inspire/media/images/products/autografika/centrosinergija/CENTROSINGERGIJA-3.jpg'
      },
      {
        src: '/inspire/media/images/products/autografika/centrosinergija/CENTROSINGERGIJA-4.jpg'
      },
    ]
  },
  {
    client: 'Colina',
    description: '',
    images: [
      {
        src: '/inspire/media/images/products/autografika/colina/COLINA.RS-1.jpg'
      },
      {
        src: '/inspire/media/images/products/autografika/colina/COLINA.RS-2.jpg'
      },
      {
        src: '/inspire/media/images/products/autografika/colina/COLINA.RS-3.jpg'
      },
      {
        src: '/inspire/media/images/products/autografika/colina/COLINA.RS-4.jpg'
      },
    ]
  },
  {
    client: 'Alex engineering & construction',
    description: '',
    images: [
      {
        src: '/inspire/media/images/products/autografika/alex/LEX-ENGINERING-CONSTRUCTION-1.jpg'
      },
      {
        src: '/inspire/media/images/products/autografika/alex/LEX-ENGINERING-CONSTRUCTION-2.jpg'
      },
      {
        src: '/inspire/media/images/products/autografika/alex/LEX-ENGINERING-CONSTRUCTION-3.jpg'
      },
    ]
  },
  {
    client: 'Alex engineering & construction',
    description: 'Teretna Vozila',
    images: [
      {
        src: '/inspire/media/images/products/autografika/alex/ALEX-ENGINERING-1-scaled.jpg'
      },
      {
        src: '/inspire/media/images/products/autografika/alex/ALEX-ENGINERING-2-scaled.jpg'
      },
      {
        src: '/inspire/media/images/products/autografika/alex/ALEX-ENGINERING-3-scaled.jpg'
      },
    ]
  },
  {
    client: 'Printing Center',
    description: '',
    images: [
      {
        src: '/inspire/media/images/products/autografika/printing-center/PC-1.jpg'
      },
      {
        src: '/inspire/media/images/products/autografika/printing-center/PC-2.jpg'
      },
      {
        src: '/inspire/media/images/products/autografika/printing-center/PC-3.jpg'
      },
    ]
  },
  {
    client: 'Vitex',
    description: '',
    images: [
      {
        src: '/inspire/media/images/products/autografika/vitex/VITEX-1.jpg'
      },
      {
        src: '/inspire/media/images/products/autografika/vitex/VITEX-2.jpg'
      },
      {
        src: '/inspire/media/images/products/autografika/vitex/VITEX-3.jpg'
      },
      {
        src: '/inspire/media/images/products/autografika/vitex/VITEX-4.jpg'
      },
    ]
  },
  {
    client: 'Pro Armor',
    description: '',
    images: [
      {
        src: '/inspire/media/images/products/autografika/pro-armor/PRO-ARMOR-1.jpg'
      },
      {
        src: '/inspire/media/images/products/autografika/pro-armor/PRO-AMOR-2.jpg'
      },
      {
        src: '/inspire/media/images/products/autografika/pro-armor/PRO-AMOR-3.jpg'
      },
      {
        src: '/inspire/media/images/products/autografika/pro-armor/PRO-AMOR-4.jpg'
      },
      {
        src: '/inspire/media/images/products/autografika/pro-armor/PRO-AMOR-5.jpg'
      },
    ]
  },
  {
    client: 'Orion Telecom',
    description: 'Teretna Vozila',
    images: [
      {
        src: '/inspire/media/images/products/autografika/orion/ORION-TELECOM-1.jpg'
      },
      {
        src: '/inspire/media/images/products/autografika/orion/ORION-TELECOM-2.jpg'
      },
    ]
  },
  {
    client: 'Reklamna Autografika',
    description: '',
    images: [
      {
        src: '/inspire/media/images/products/autografika/motul/REKLAMNA-AUTOGRAFIKA-1.jpg'
      },
    ]
  },
  {
    client: 'Reklmna Grafika',
    description: '',
    images: [
      {
        src: '/inspire/media/images/products/autografika/zustellung/REKLAMNA-GRAFIKA-1.jpg'
      },
      {
        src: '/inspire/media/images/products/autografika/zustellung/REKLAMNA-GRAFIKA-2.jpg'
      },
      {
        src: '/inspire/media/images/products/autografika/zustellung/REKLAMNA-GRAFIKA-3.jpg'
      },
    ]
  },
  {
    client: 'Hausbrandt',
    description: '',
    images: [
      {
        src: '/inspire/media/images/products/autografika/hausbrandt/HUSBRANDT-1.jpg'
      },
    ]
  },
  {
    client: 'Ecomex',
    description: 'Autografika',
    images: [
      {
        src: '/inspire/media/images/products/autografika/ecomex/E-COMERC-autografika-1.jpg'
      },
      {
        src: '/inspire/media/images/products/autografika/ecomex/E-COMERC-autografika-2.jpg'
      },
      {
        src: '/inspire/media/images/products/autografika/ecomex/E-COMERC-autografika-3.jpg'
      },
    ]
  },
]);

useHead({
  title: 'Printing Center - Autografika',
  link: [
    {
      rel: 'canonical',
      href: 'https://www.printing-center.eu/products/autografika'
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
      content: 'printing center, autografika, LED 3D slova i svetleće reklame, štamparija, digitalna štampa, autografika'
    },
    {
      property: 'og:title',
      content: 'Printing Center - Autografika',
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
      content: 'https://www.printing-center.eu/products/autografika',
    },
  ],
});
</script>