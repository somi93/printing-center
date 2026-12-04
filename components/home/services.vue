<template>
  <div class="bg-surface py-15" id="services">
    <v-container>
      <printing-title class="mb-12">
        IF YOU CAN DREAM IT, WE CAN PRINT IT
      </printing-title>
      <h1 class="text-center text-h6 mb-12">
        GARANTUJEMO. SPREMNI SMO DA OPRAVDAMO <br/> VAŠA OČEKIVANJA U POTPUNOSTI
      </h1>
      <v-row>
        <v-col cols="12" sm="6" lg="4" v-for="(service, i) in items">
          <v-card color="background" class="fill-height" data-aos="fade-up" :to="service.to ? service.to : {}">
            <v-card-text>
              <h3 class="text-h6 text-center  font-weight-bold">
                {{ service.title }}
              </h3>
              <v-row justify="center" no-gutters class="my-6">
               <div class="service-progress">
                 <v-avatar size="80px" color="surface">
                   <v-icon :icon="service.icon" color="white" size="40px"></v-icon>
                 </v-avatar>
               </div>
              </v-row>
              <p class="text-body-2 text-center text-grey-lighten-2">
                {{ service.description }}
              </p>
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script setup>
import PrintingTitle from '~/components/global/title';
import {mdiPrinter, mdiRotate3d, mdiTruckFastOutline, mdiArtboard, mdiBillboard, mdiLibraryShelves  } from '@mdi/js'

const items = ref([
  {
    title: 'PVC FOLIJA - BRENDIRANJE',
    img: 'https://www.printing-center.eu/inspire/media/images/services/branding.png',
    icon: mdiArtboard,
    to: {name: 'digitalna-stampa-prozorska-grafika'},
    description: `U saradnji sa našim klijentima štampamo i montiramo reklamne materijale za maloprodajne objekte, tržne
                centre, kancelarije, HoReCa i trgovinske lance. To uključuje; PVC folije velikih dimenzija, maloprodajni
                natpisi, One Way Vision folije, Beck lite film, Papir, Canvas. Grafike se štampaju pomoću digitalne
                tehnologije UV, Slovent, Eko Solvent i Latex štampe.`
  },
  {
    title: 'VELIKI FORMAT BANER I MESH PLATNO',
    icon: mdiBillboard,
    to: {name: 'digitalna-stampa-baner'},
    img: 'https://www.printing-center.eu/inspire/media/images/services/mesh.png',
    description: `Reklamne outdoor kampanje mogu se štampati na BANER, MESH platnu i drugim materijalima, u zavisnosti od projekta ili reklamne kampanje. Pogodno za supermarkete, maloprodajne objekte, tržne centre, bioskope, restorane i gradilišta, grafike se štampaju pomoću digitalne tehnologije UV, Slovent i Latex štampe.`
  },
  {
    title: 'AUTOGRAFIKA',
    to: {name: 'digitalna-stampa-autografika'},
    icon: mdiTruckFastOutline,
    img: 'https://www.printing-center.eu/inspire/media/images/services/trucks.png',
    description: `Posedujete bilo kakvo vozilo, onda jednostavno nema boljeg načina da potrošite svoj budžet za oglašavanje. Vaše komercijalno vozilo nudi neverovatan prostor za oglašavanje vaše kompanije. Od kamiona,kombija, lakih komercijalnih vozila do velikih voznih parkova koji pripadaju velikoj kompaniji ili malom preduzetniku, pomoći ćemo vam da napravite dizajn koji promoviše vaše poslovanje na pozitivan način, svaki put kada vaše komercijalno vozilo krene na dostavu ili sastanak.`
  },
  {
    title: 'LED 3D SLOVA I SVETLEĆE REKLAME',
    icon: mdiRotate3d,
    to: {name: 'led-3d-slova-i-svetlece-reklame'},
    img: 'https://www.printing-center.eu/inspire/media/images/services/3d.png',
    description: `Naša 3D slova i svetleće reklame dodaju dubinu i karakter vašem logotipu i sloganu. Svetleće reklame i 3D slova možemo izraditi od akrila, aluminijuma, alubonda, inoxa, drveta, pene, stiropora, stirodura i drugih visokokvalitetnih materijala po potrebi.`
  },
  {
    title: 'KARTONSKE POLICE',
    icon: mdiLibraryShelves,
    to: {name: 'kartonske-police-i-paletni-omotaci'},
    img: 'https://www.printing-center.eu/inspire/media/images/services/polices.png',
    description: `Police od valovitog kartona idealan su materijal za podršku kratkoročnim promocijama (koje traju od nekoliko nedelja do nekoliko meseci) u maloprodajnim objektima. Na ekonomičan način, oglasnu poruku možete vrlo jasno preneti potrošaču. Izrađujemo prilagođene displeje, međutim, možete nam se obratiti i za standardna rešenja.`
  },
  {
    title: 'OFFSET ŠTAMPA',
    icon: mdiPrinter,
    img: 'https://www.printing-center.eu/inspire/media/images/services/printer.png',
    description: `Ako želite velike tiraže sa optimalnom buždetom i ako vam je potreban flajer, vobler, liflet, nalepnica, kartolina, vizit karta, memorandum, katalozi, brošure, fascikle, fakture, otpremnice, kutije, koverte, papirne kese, publikacije, idealna je offset štampa.`
  },
])
</script>

<style>
.service-progress {
  background: rgb(110, 193, 228);
  background: linear-gradient(90deg, #7F27FF 0%, #7F27FF 50%, rgba(222, 40, 133, 1) 100%);
  border-radius: 50%;
  padding: 6px;
}
</style>