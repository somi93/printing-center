<template>
  <gallery :category="{to: {name: 'digitalna-stampa'}, title: 'Digitalna štampa'}" title="Prozorska i zidna grafika" :items="items"></gallery>
</template>

<script setup>
import Gallery from '~/components/gallery/gallery'

const items = ref([
  {
    client: 'Aman',
    description: 'PVC folija',
    images: [
      {
        src: '/inspire/media/images/products/glass-graphics/aman/AMAN-pvc-folija-1.jpg'
      },
      {
        src: '/inspire/media/images/products/glass-graphics/aman/AMAN-pvc-folija-2.jpg'
      },
      {
        src: '/inspire/media/images/products/glass-graphics/aman/AMAN-pvc-folija-3.jpg'
      },
      {
        src: '/inspire/media/images/products/glass-graphics/aman/AMAN-pvc-folija-4.jpg'
      },
      {
        src: '/inspire/media/images/products/glass-graphics/aman/AMAN-pvc-folija-5.jpg'
      },
      {
        src: '/inspire/media/images/products/glass-graphics/aman/AMAN-pvc-folija-6.jpg'
      },
    ]
  },
  {
    client: 'A Blok',
    description: 'City light papir',
    images: [
      {
        src: '/inspire/media/images/products/glass-graphics/a-blok/A-BLOK-city-light-papir-1.jpg'
      },
    ]
  },
  {
    client: 'Aroma',
    description: 'PVC folija',
    images: [
      {
        src: '/inspire/media/images/products/glass-graphics/aroma/AROMA-pvc-folija-1.jpg'
      },
      {
        src: '/inspire/media/images/products/glass-graphics/aroma/AROMA-pvc-folija-2.jpg'
      },
      {
        src: '/inspire/media/images/products/glass-graphics/aroma/AROMA-pvc-folija-3.jpg'
      },
      {
        src: '/inspire/media/images/products/glass-graphics/aroma/AROMA-pvc-folija-4.jpg'
      },
      {
        src: '/inspire/media/images/products/glass-graphics/aroma/AROMA-pvc-i-stop-folija-folija-5.jpg'
      },
    ]
  },
  {
    client: 'Soccer',
    description: 'PVC folija',
    images: [
      {
        src: '/inspire/media/images/products/glass-graphics/soccer/soccer-pvc-folija-1.jpg'
      },
      {
        src: '/inspire/media/images/products/glass-graphics/soccer/soccer-pvc-folija-2.jpg'
      },
      {
        src: '/inspire/media/images/products/glass-graphics/soccer/soccer-pvc-folija-3.jpg'
      },
    ]
  },
  {
    client: 'FEST 2020',
    description: 'PVC folija',
    images: [
      {
        src: '/inspire/media/images/products/glass-graphics/fest/FEST-2020-one-way-vision-1.jpg'
      },
      {
        src: '/inspire/media/images/products/glass-graphics/fest/FEST-2020-pvc-folija.jpg'
      },
    ]
  },
  {
    client: 'FEST 2021',
    description: 'Klir folija',
    images: [
      {
        src: '/inspire/media/images/products/glass-graphics/fest/FEST-2021-klir-folija-1.jpg'
      },
      {
        src: '/inspire/media/images/products/glass-graphics/fest/FEST-2021-klir-folija-2.jpg'
      },
      {
        src: '/inspire/media/images/products/glass-graphics/fest/FEST-2021-klir-folija-3.jpg'
      },
      {
        src: '/inspire/media/images/products/glass-graphics/fest/FEST-2021-klir-folija-4.jpg'
      },
      {
        src: '/inspire/media/images/products/glass-graphics/fest/FEST-2021-klir-folija-5.jpg'
      },
    ]
  },
  {
    client: 'Galindo',
    description: 'OWV folija',
    images: [
      {
        src: '/inspire/media/images/products/glass-graphics/galindo/GALINDO-OWV-folija-1.jpg'
      },
      {
        src: '/inspire/media/images/products/glass-graphics/galindo/GALINDO-OWV-folija-2.jpg'
      },
      {
        src: '/inspire/media/images/products/glass-graphics/galindo/GALINDO-pvc-folija-3.jpg'
      },
      {
        src: '/inspire/media/images/products/glass-graphics/galindo/GALINDO-pvc-folija-4.jpg'
      },
    ]
  },
  {
    client: 'Kafeterija',
    description: 'Zidna grafika',
    images: [
      {
        src: '/inspire/media/images/products/glass-graphics/kafeterija/Zidna grafika (4).jpg'
      },
      {
        src: '/inspire/media/images/products/glass-graphics/kafeterija/Zidna grafika (5).jpg'
      },
      {
        src: '/inspire/media/images/products/glass-graphics/kafeterija/Zidna grafika (6).jpg'
      },
      {
        src: '/inspire/media/images/products/glass-graphics/kafeterija/Zidna grafika (7).jpg'
      },
    ]
  },
  {
    client: 'Dečija igraonica',
    description: 'Zidna grafika',
    images: [
      {
        src: '/inspire/media/images/products/glass-graphics/igraonica/IMG_3981.jpg'
      },
      {
        src: '/inspire/media/images/products/glass-graphics/igraonica/IMG_3984.jpg'
      },
      {
        src: '/inspire/media/images/products/glass-graphics/igraonica/IMG_3986.jpg'
      },
      {
        src: '/inspire/media/images/products/glass-graphics/igraonica/IMG_3989.jpg'
      },
      {
        src: '/inspire/media/images/products/glass-graphics/igraonica/IMG_3990.jpg'
      },
      {
        src: '/inspire/media/images/products/glass-graphics/igraonica/IMG_3992.jpg'
      },
      {
        src: '/inspire/media/images/products/glass-graphics/igraonica/IMG_3994.jpg'
      },
      {
        src: '/inspire/media/images/products/glass-graphics/igraonica/IMG_3995.jpg'
      },
      {
        src: '/inspire/media/images/products/glass-graphics/igraonica/IMG_4459.jpg'
      },
      {
        src: '/inspire/media/images/products/glass-graphics/igraonica/IMG_4460.jpg'
      },
    ]
  },
  {
    client: 'Office Me',
    description: 'Kater folija',
    images: [
      {
        src: '/inspire/media/images/products/glass-graphics/office/OFFICE-ME-kater-folija-1.jpg'
      },
      {
        src: '/inspire/media/images/products/glass-graphics/office/OFFICE-ME-kater-folija-2.jpg'
      },
    ]
  },
  {
    client: 'Colina',
    description: 'PVC folija',
    images: [
      {
        src: '/inspire/media/images/products/glass-graphics/colina/COLINA-PVC-FOLIJA.jpg'
      },
    ]
  },
  {
    client: 'Vojvođanska Banka',
    description: 'PVC folija',
    images: [
      {
        src: '/inspire/media/images/products/glass-graphics/vojvodjanska-banka/VOJVODANSKA-BANKA-pvc-folija-1.jpg'
      },
      {
        src: '/inspire/media/images/products/glass-graphics/vojvodjanska-banka/VOJVODANSKA-BANKA-pvc-folija-2.jpg'
      },
      {
        src: '/inspire/media/images/products/glass-graphics/vojvodjanska-banka/VOJVODANSKA-BANKA-pvc-folija-3.jpg'
      },
      {
        src: '/inspire/media/images/products/glass-graphics/vojvodjanska-banka/VOJVODANSKA-BANKA-pvc-folija-4.jpg'
      },
      {
        src: '/inspire/media/images/products/glass-graphics/vojvodjanska-banka/VOJVODANSKA-BANKA-pvc-folija-5.jpg'
      },
    ]
  },
  {
    client: 'Pet shop',
    description: 'PVC folija',
    images: [
      {
        src: '/inspire/media/images/products/glass-graphics/pet-shop/Pet-Shop-pvc-folija-1.jpg'
      },
      {
        src: '/inspire/media/images/products/glass-graphics/pet-shop/Pet-Shop-pvc-folija-2.jpg'
      },
    ]
  },
  {
    client: 'Magacinska Hala',
    description: 'PVC folija',
    images: [
      {
        src: '/inspire/media/images/products/glass-graphics/magacinska-hala/pvc-folija-1.jpg'
      },
      {
        src: '/inspire/media/images/products/glass-graphics/magacinska-hala/pvc-folija-2.jpg'
      },
    ]
  },
  {
    client: 'Fabrika S',
    description: 'PVC folija',
    images: [
      {
        src: '/inspire/media/images/products/glass-graphics/fabrika-s/FABRIKA-S-pvc-folija-1.jpg'
      },
      {
        src: '/inspire/media/images/products/glass-graphics/fabrika-s/FABRIKA-S-pvc-folija-2.jpg'
      },
    ]
  },
  {
    client: 'Clipper',
    description: 'PVC folija',
    images: [
      {
        src: '/inspire/media/images/products/glass-graphics/clipper/CLIPPER-pvc-folija-1.jpg'
      },
    ]
  },
]);

useHead({
  title: 'Printing Center - Prozorska i zidna grafika',
  link: [
    {
      rel: 'canonical',
      href: 'https://www.printing-center.eu/products/prozorska-grafika'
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
      content: 'printing center, autografika, LED 3D slova i svetleće reklame, štamparija, digitalna štampa, prozorska grafika'
    },
    {
      property: 'og:title',
      content: 'Printing Center - Prozorska i zidna grafika',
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
      content: 'https://www.printing-center.eu/products/prozorska-grafika',
    },
  ],
});
</script>