<template>
  <div class="bg-surface py-15">
    <v-container>
      <h2 class="mb-8 text-center strategy-title">
        Reference
      </h2>
      <h2 class="text-center text-h6 mb-12">
        Naši zadovoljni klijenti.
      </h2>
      <printing-swiper :photos="clients"></printing-swiper>
    </v-container>
  </div>
</template>

<script setup>
import PrintingSwiper from "../global/PrintingSwiper";

const clients = ref([
  {
    name: 'Carnex',
    image: 'https://www.printing-center.eu/inspire/media/images/clients/CARNEX.jpg'
  },
  {
    name: 'Aman',
    image: 'https://www.printing-center.eu/inspire/media/images/clients/AMAN-NEW.jpg'
  },
  {
    name: 'Admiral',
    image: 'https://www.printing-center.eu/inspire/media/images/clients/ADMIRAL.jpg'
  },
  {
    name: 'CEBEF',
    image: 'https://www.printing-center.eu/inspire/media/images/clients/CEBEF.jpg'
  },
  {
    name: 'Smart park',
    image: 'https://www.printing-center.eu/inspire/media/images/clients/SMART PARK.jpg'
  },
  {
    name: 'Vamal',
    image: 'https://www.printing-center.eu/inspire/media/images/clients/VAMAL_NEW.jpg'
  },
  {
    name: 'A Blok',
    image: 'https://www.printing-center.eu/inspire/media/images/clients/A-BLOK.jpg'
  },
  {
    name: 'Carlsberg',
    image: 'https://www.printing-center.eu/inspire/media/images/clients/CARLSBERG-SRBIJA.jpg'
  },
  {
    name: 'Chipsy',
    image: 'https://www.printing-center.eu/inspire/media/images/clients/CHIPSY.jpg'
  },
  {
    name: 'Aroma',
    image: 'https://www.printing-center.eu/inspire/media/images/clients/AROMA.jpg'
  },
  {
    name: 'Indomie',
    image: 'https://www.printing-center.eu/inspire/media/images/clients/INDOMIE.jpg'
  },
  {
    name: 'Michelin',
    image: 'https://www.printing-center.eu/inspire/media/images/clients/MICHELIN.jpg'
  },
  {
    name: 'Moj kiosk',
    image: 'https://www.printing-center.eu/inspire/media/images/clients/MOJ-KIOSK.jpg'
  },
  {
    name: 'Nectar',
    image: 'https://www.printing-center.eu/inspire/media/images/clients/NECTAR.jpg'
  },
  {
    name: 'Novi Dorcol',
    image: 'https://www.printing-center.eu/inspire/media/images/clients/NOVI-DORCOL.jpg'
  },
  {
    name: 'Pepsico',
    image: 'https://www.printing-center.eu/inspire/media/images/clients/PEPSICO.jpg'
  },
  {
    name: 'Veletrznica Beograd',
    image: 'https://www.printing-center.eu/inspire/media/images/clients/VELETRZNICA-BEOGRAD.jpg'
  },
])
</script>