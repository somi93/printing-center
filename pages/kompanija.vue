<template>
  <div class="bg-surface py-15">
    <v-container>
      <v-row justify="center">
        <v-col cols="12" md="10" lg="10" xl="6">
          <printing-title
              class="mb-12">
            Kompanija
          </printing-title>
          <p class="mb-4">
            Printing Center je štamparija specijalizovana za digitalnu štampu. Firma je osnovana 2014. godine u
            Beogradu.
          </p>
          <p class="mb-4">
            Osluškujući potrebe tržišta, za štampom i proizvodima koji prate svetske standarde, uspeli smo da sklopimo
            saradnju sa velikim brojem firmi i kompanija širom Srbije i u regionu. Posedujemo moderne štamparske mašine
            koje redovno servisiramo i kalibrišemo, unapređujemo i održavamo, kao i grafičke softvere koje takođe
            redovno
            unapređujemo, prateći inovacije i grafičke standarde.
          </p>
          <p class="mb-4">
            Velika pažnja je usmerena na edukaciju i razvoj našeg tima, a sve u cilju da naši klijenti uvek budu
            zadovoljni, kao i da im uvek pružimo vrhunski kvalitet i ispunimo svaki zahtev u što kraćem vremenskom roku.
            Širimo obim poslovanja, samim tim i broj zaposlenih, što je uslovilo proširenje našeg pogona, koji se nalazi
            u Kaluđerici na adresi Bulevar Revolucije 41.
          </p>

          <p class="mb-4">
            Posedujemo tim školovanih grafičkih dizajnera koji prave kvalitetna grafička rešenja i pripreme za štampu.
            Veoma brzo i lako realizujemo zamisao naših klijenata. Spremni samo da na osnovu stečenog iskustva uvek damo
            savet ili sugestiju pri donošenju odluka u dizajnerskom procesu.
          </p>

          <p class="mb-4">
            Inspirišemo naše zaposlene da daju svoj maksimum, od dizajnera do štampara i kontrolora kvaliteta, montažera
            do radnika u doradi, na način da ostvare svoj puni potencijal i budu posvećeni pružanju kvalitetne usluge.
          </p>
          <p>
            Naš cilj je da našim klijentima pružimo dosledno vrhunski kvalitet dizajna i usluge štampe koje možemo
            isporučiti na vreme i po fer ceni. Sa svim našim klijentima postupa se jednako, iskreno i bez diskriminacije
            u svakom trenutku i na svakom mestu kontakta.Mi nismo samo štamparija, nudimo i mnoga druga rešenja i usluge
            za sve vaše poslovne i marketinške potrebe.
          </p>
        </v-col>
        <div class="bg-surface py-15">
        <v-container>
          <h1 class="mb-8 text-center strategy-title">
            Mašine i oprema
          </h1>
          <printing-swiper :photos="clients"></printing-swiper>
        </v-container>
      </div>
      </v-row>
    </v-container>
  </div>
</template>

<script setup>
import PrintingTitle from '~/components/global/title';
import References from "~/components/home/references";

import {useDisplay} from 'vuetify'

const {mobile} = useDisplay();

import PrintingSwiper from "~/components/global/PrintingSwiper";

const clients = ref([
  {
    name: 'AGFA ACORTA CNC 3000X2000',
    image: 'https://www.printing-center.eu/inspire/media/images/machines/AGFA ACORTA CNC 3000X2000.jpg'
  },

  {
    name: 'AGFA ANAPURNA HIBRID UV',
    image: 'https://www.printing-center.eu/inspire/media/images/machines/AGFA ANAPURNA HIBRID UV.jpg'
  },

  {
    name: 'AGFA TITAN HS UV',
    image: 'https://www.printing-center.eu/inspire/media/images/machines/AGFA TITAN HS  UV.jpg'
  },

  {
    name: 'CUTTER SUMMA 140S',
    image: 'https://www.printing-center.eu/inspire/media/images/machines/CUTTER SUMMA 140S.jpg'
  },

  {
    name: 'HP LATEX 800W',
    image: 'https://www.printing-center.eu/inspire/media/images/machines/HP LATEX 800W.jpg'
  },

  {
    name: 'HP LATEX 3100',
    image: 'https://www.printing-center.eu/inspire/media/images/machines/HP LATEX 3100.jpg'
  },

  {
    name: 'LASERCUT 2200X1020',
    image: 'https://www.printing-center.eu/inspire/media/images/machines/LASERCUT 2200X1020.jpg'
  },

  {
    name: 'LETTER BENDER - D',
    image: 'https://www.printing-center.eu/inspire/media/images/machines/LETTER BENDER - D.jpg'
  },

])

useHead({
  title: 'Printing Center - Kompanija',
  link: [
    {
      rel: 'canonical',
      href: 'https://www.printing-center.eu/kompanija'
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
      content: 'Printing Center - Kompanija',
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
      content: 'https://www.printing-center.eu/kompanija',
    },
  ],
});
</script>