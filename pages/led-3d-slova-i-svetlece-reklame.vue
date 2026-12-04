<template>
  <gallery title="LED 3D slova i svetleće reklame" :items="items"></gallery>
</template>

<script setup>
import Gallery from '~/components/gallery/gallery'
const items = ref([
  {
    client: 'Aman Plus',
    description: 'Svetleća reklama',
    images: [
      {
        src: '/inspire/media/images/products/led/aman/AMAN-PLUS-SLOVA-OD-STIROPORA-6.jpg'
      },
      {
        src: '/inspire/media/images/products/led/aman/AMAN-PLUS-SVETLECA-REKLAMA.jpg'
      },
      {
        src: '/inspire/media/images/products/led/aman/AMAN-PLUS-SVETLECA-REKLAMA-1.jpg'
      },
      {
        src: '/inspire/media/images/products/led/aman/AMAN-PLUS-SVETLECA-REKLAMA-2.jpg'
      },
      {
        src: '/inspire/media/images/products/led/aman/AMAN-PLUS-SVETLECA-REKLAMA-3.jpg'
      },
      {
        src: '/inspire/media/images/products/led/aman/AMAN-PLUS-SVETLECA-REKLAMA-4.jpg'
      },
      {
        src: '/inspire/media/images/products/led/aman/AMAN-PLUS-SVETLECA-REKLAMA-5.jpg'
      },
      {
        src: '/inspire/media/images/products/led/aman/AMAN-PLUS-SVETLECA-REKLAMA-7.jpg'
      },
    ]
  },
  {
    client: 'Aman all for home and you',
    description: 'Svetleća reklama',
    images: [
      {
        src: '/inspire/media/images/products/led/aman/AMAN-ALL-FOR-HOME-AND-YOU-SVETLECA-REKLAMA-4.jpg'
      },
      {
        src: '/inspire/media/images/products/led/aman/AMAN-KLIRITNA-SVETLECA-REKLAMA-3.jpg'
      },
      {
        src: '/inspire/media/images/products/led/aman/AMAN-SLOVA-OD-STIROPORA-5.jpg'
      },
      {
        src: '/inspire/media/images/products/led/aman/AMAN-SLOVA-OD-STIROPORA-6.jpg'
      },
      {
        src: '/inspire/media/images/products/led/aman/AMAN-SVETLECA-REKLAMA-1.jpg'
      },
      {
        src: '/inspire/media/images/products/led/aman/AMAN-SVETLECA-REKLAMA-2.jpg'
      },
      {
        src: '/inspire/media/images/products/led/aman/AMAN-SVETLECA-REKLAMA-6.jpg'
      },
    ]
  },
  {
    client: 'Soccer',
    description: 'Svetleća reklama',
    images: [
      {
        src: '/inspire/media/images/products/led/soccer/SOCCER-1.jpg'
      },
      {
        src: '/inspire/media/images/products/led/soccer/SOCCER-2.jpg'
      },
      {
        src: '/inspire/media/images/products/led/soccer/SOCCER-3.jpg'
      },
    ]
  },
  {
    client: 'A Blok',
    description: 'Slova od inoxa',
    images: [
      {
        src: '/inspire/media/images/products/led/a-blok/A-BLOK-SLOVA-OD-INOXA-1.jpg'
      },
      {
        src: '/inspire/media/images/products/led/a-blok/A-BLOK-SVETLECA-REKLAMA-2.jpg'
      },
      {
        src: '/inspire/media/images/products/led/a-blok/A-BLOK-SVETLECA-REKLAMA-3.jpg'
      },
    ]
  },
  {
    client: 'Novi Dorćol',
    description: '3D kliritna slova',
    images: [
      {
        src: '/inspire/media/images/products/led/novi-dorcol/NOVI-DORCOL-3D-kliritna-slova-1.jpg'
      },
      {
        src: '/inspire/media/images/products/led/novi-dorcol/NOVI-DORCOL-3D-SVETLECA-REKLAMA-2.jpg'
      },
    ]
  },
  {
    client: 'Veletržnica Beograd',
    description: '',
    images: [
      {
        src: '/inspire/media/images/products/led/veletrznica/VELETRZNICA-BEOGRAD-.jpg'
      },
    ]
  },
  {
    client: 'Moj Kiosk',
    description: 'Svetleća slova od klirita',
    images: [
      {
        src: '/inspire/media/images/products/led/moj-kiosk/MOJ-KIOSK-SVETLECA-SLOVA-OD-KLIRITA-1.jpg'
      },
      {
        src: '/inspire/media/images/products/led/moj-kiosk/MOJ-KIOSK-SVETLECA-SLOVA-OD-KLIRITA-2.jpg'
      },
      {
        src: '/inspire/media/images/products/led/moj-kiosk/MOJ-KIOSK-SVETLECA-SLOVA-OD-KLIRITA-3.jpg'
      },
      {
        src: '/inspire/media/images/products/led/moj-kiosk/MOJ-KIOSK-SVETLECA-SLOVA-OD-KLIRITA-4.jpg'
      },
    ]
  },
  {
    client: 'Colina',
    description: 'Svetleća reklama',
    images: [
      {
        src: '/inspire/media/images/products/led/colina/COLINA-Svetleca-reklama-1.jpg'
      },
      {
        src: '/inspire/media/images/products/led/colina/COLINA-Svetleca-reklama-2.jpg'
      },
      {
        src: '/inspire/media/images/products/led/colina/COLINA-Svetleca-reklama-3.jpg'
      },
    ]
  },
  {
    client: 'Pekarijum',
    description: 'Alubond reklama',
    images: [
      {
        src: '/inspire/media/images/products/led/pekarijum/PEKARIJUM-ALUBOND-REKLAMA-1.jpg'
      },
      {
        src: '/inspire/media/images/products/led/pekarijum/PEKARIJUM-ALUBOND-REKLAMA-2.jpg'
      },
      {
        src: '/inspire/media/images/products/led/pekarijum/PEKARIJUM-ALUBOND-REKLAMA-3.jpg'
      },
    ]
  },
  {
    client: 'Kafe Kafe',
    description: 'Alubond svetleća reklama',
    images: [
      {
        src: '/inspire/media/images/products/led/kafe-kafe/KAFE-KAFE-ALU-BOND-SVETLECA-REKLAMA-1.jpg'
      },
      {
        src: '/inspire/media/images/products/led/kafe-kafe/KAFE-KAFE-ALU-BOND-SVETLECA-REKLAMA-2.jpg'
      },
    ]
  },
  {
    client: 'CBT',
    description: 'Svetleća reklama',
    images: [
      {
        src: '/inspire/media/images/products/led/cbt/CBT-Svetleca-reklama-1.jpg'
      },
      {
        src: '/inspire/media/images/products/led/cbt/CBT-Svetleca-reklama-2.jpg'
      },
      {
        src: '/inspire/media/images/products/led/cbt/CBT-Svetleca-reklama-3.jpg'
      },
    ]
  },
  {
    client: 'Hotel Park',
    description: 'Svetleća reklama',
    images: [
      {
        src: '/inspire/media/images/products/led/hotel-park/HOTEL-PARK-Svetleca-reklama-1.jpg'
      },
      {
        src: '/inspire/media/images/products/led/hotel-park/HOTEL-PARK-Svetleca-reklama-2.jpg'
      },
      {
        src: '/inspire/media/images/products/led/hotel-park/HOTEL-PARK-Svetleca-reklama-3.jpg'
      },
      {
        src: '/inspire/media/images/products/led/hotel-park/HOTEL-PARK-Svetleca-reklama-4.jpg'
      },
    ]
  },
  {
    client: 'Pizzeria Dragulj',
    description: '3D slova od stiropora',
    images: [
      {
        src: '/inspire/media/images/products/led/dragulj/PIZZERIA-DRAGULJ-Svetleca-reklama-1.jpg'
      },
      {
        src: '/inspire/media/images/products/led/dragulj/PIZZERIA-DRAGULJ-Svetleca-reklama-2.jpg'
      },
    ]
  },
  {
    client: 'Kućni Brojevi',
    description: 'Svetleći elementi',
    images: [
      {
        src: '/inspire/media/images/products/led/kucni-brojevi/KUCNI-BROJEVI-1.jpg'
      },
      {
        src: '/inspire/media/images/products/led/kucni-brojevi/KUCNI-BROJEVI-2.jpg'
      },
      {
        src: '/inspire/media/images/products/led/kucni-brojevi/KUCNI-BROJEVI-3.jpg'
      },
      {
        src: '/inspire/media/images/products/led/kucni-brojevi/KUCNI-BROJEVI-4.jpg'
      },
    ]
  },
  {
    client: 'Alexandar Cosmetics',
    description: '3D slova od stiropora',
    images: [
      {
        src: '/inspire/media/images/products/led/alexandar/ALEXANDAR-COMSETICS-3D-slova-od-stiropora-1.jpg'
      },
      {
        src: '/inspire/media/images/products/led/alexandar/ALEXANDAR-COMSETICS-3D-slova-od-stiropora-2.jpg'
      },
      {
        src: '/inspire/media/images/products/led/alexandar/ALEXANDAR-COMSETICS-3D-slova-od-stiropora-3.jpg'
      },
    ]
  },
  {
    client: 'Remington',
    description: 'Kliritna slova',
    images: [
      {
        src: '/inspire/media/images/products/led/remington/REMINGTON-KLIRITNA-SLOVA-1.jpg'
      },
      {
        src: '/inspire/media/images/products/led/remington/RUSSELL-HOBBS-KLIRITNA-SLOVA-2.jpg'
      },
      {
        src: '/inspire/media/images/products/led/remington/RUSSELL-HOBBS-KLIRITNA-SLOVA-3.jpg'
      },
    ]
  },
  {
    client: 'Hotel Nobel',
    description: '3D slova od stiropora',
    images: [
      {
        src: '/inspire/media/images/products/led/hotel-nobel/HOTEL-Nobel-3D-slova-od-stiropora-1.jpg'
      },
    ]
  },
  {
    client: '3D elementi od stiropora',
    description: '',
    images: [
      {
        src: '/inspire/media/images/products/led/3d-elementi/KARL-LAGERFELD-3D-slova-od-stiropora-1.jpg'
      },
      {
        src: '/inspire/media/images/products/led/3d-elementi/USNE-3D-elemnt-od-stiropora-2.jpg'
      },
    ]
  },
  {
    client: 'Knjaz Miloš',
    description: 'Light box',
    images: [
      {
        src: '/inspire/media/images/products/led/knjaz-milos/KNJAZ-MILOS-Light-box-1.jpg'
      },
    ]
  },
  {
    client: 'Vulkan',
    description: 'Light box',
    images: [
      {
        src: '/inspire/media/images/products/led/vulkan/VULKAN-LIGHT-BOX-1.jpg'
      },
      {
        src: '/inspire/media/images/products/led/vulkan/VULKAN-LIGHT-BOX-2.jpg'
      },
    ]
  },
  {
    client: 'Aqua Viva',
    description: 'Light box',
    images: [
      {
        src: '/inspire/media/images/products/led/aqua-viva/AQUA-VIVA-Light-box-1.jpg'
      },
      {
        src: '/inspire/media/images/products/led/aqua-viva/AQUA-VIVA-Light-box-2.jpg'
      },
    ]
  },
  {
    client: 'Guarana',
    description: 'Light box',
    images: [
      {
        src: '/inspire/media/images/products/led/guarana/GURANA-Light-box-1.jpg'
      },
      {
        src: '/inspire/media/images/products/led/guarana/GURANA-Light-box-2.jpg'
      },
    ]
  },
  {
    client: 'Saint Nicholas School',
    description: 'Reklamni kamion',
    images: [
      {
        src: '/inspire/media/images/products/led/saint-nicholas/ST.NICOLAS-SCHOOL-Reklamin-kamion-1.jpg'
      },
      {
        src: '/inspire/media/images/products/led/saint-nicholas/ST.NICOLAS-SCHOOL-Reklamin-kamion-2.jpg'
      },
    ]
  },
  {
    client: 'Hanah Shawarma',
    description: 'Svetleći elementi',
    images: [
      {
        src: '/inspire/media/images/products/led/hanan/HANAN-SHWARMA-Svetleci-elementi-1.jpg'
      },
      {
        src: '/inspire/media/images/products/led/hanan/HANAN-SHWARMA-Svetleci-elementi-2.jpg'
      },
    ]
  },
  {
    client: 'Fabliving',
    description: 'Svetleća reklama',
    images: [
      {
        src: '/inspire/media/images/products/led/fabliving/FABLIVING-1.jpg'
      },
      {
        src: '/inspire/media/images/products/led/fabliving/FABLIVING-2.jpg'
      },
      {
        src: '/inspire/media/images/products/led/fabliving/FABLIVING-3.jpg'
      },
    ]
  },
]);

useHead({
  title: 'Printing Center - LED 3D slova i svetleće reklame',
  link: [
    {
      rel: 'canonical',
      href: 'https://www.printing-center.eu/products/led-3d-slova-i-svetlece-reklame'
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
      content: 'Printing Center - LED 3D slova i svetleće reklame',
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
      content: 'https://www.printing-center.eu/products/led-3d-slova-i-svetlece-reklame',
    },
  ],
});
</script>