<template>
  <div class="bg-surface py-15">
    <v-container>
      <v-row justify="center">
        <v-col cols="12" md="10" lg="12" xl="9">
          <v-row>
            <v-col cols="12" lg="6" v-if="!mobile" class="pr-15">
              <v-img
                  alt="Printing center about"
                  cover
                  aspect-ratio="0.9"
                  position="right"
                  data-aos="fade-right"
                  src="/inspire/media/images/3.jpg"></v-img>
            </v-col>
            <v-col cols="12" lg="6">
              <printing-title
                  class="mb-12"
                  :justify="!$device.isMobile ? 'start' : 'center'">
                {{ $t('about') }}
              </printing-title>
              <v-img
                  alt="Printing center about"
                  v-if="mobile"
                  cover
                  aspect-ratio="0.9"
                  data-aos="zoom-in"
                  class="mb-4"
                  src="/inspire/media/images/3.jpg">
              </v-img>
              <div
                  class="text-center text-md-left"
                  data-aos="fade-left">
                <p class="text-body-1 mb-3">
                  Printing Center je štamparija specijalizovana za digitalnu štampu. Firma je osnovana
                  2014. godine u Beogradu.
                </p>
                <p class="text-body-1 mb-3">
                  Osluškujući potrebe tržišta, za štampom i proizvodima koji prate svetske standarde, uspeli smo da
                  sklopimo saradnju sa velikim brojem firmi i kompanija širom srbije i u regionu.
                </p>
                <p class="text-body-1 mb-3">
                  Posedujemo moderne štamparske mašine koje redovno servisiramo i kalibrišemo, unapređujemo i održavamo,
                  kao i grafičke softvere koje takođe redovno unapređujemo, prateći inovacije i grafičke standarde.
                </p>
                <p class="text-body-1 mb-3">
                  Velika pažnja je usmerena na edukaciju i razvoj našeg tima, a sve u cilju da naši klijenti uvek budu
                  zadovoljni, kao i da im uvek pružimo vrhunski kvalitet i ispunimo svaki zahtev u što kraćem vremenskom
                  roku.
                </p>
                <p class="text-body-1 mb-3">
                  Širimo obim poslovanja, samim tim i broj zaposlenih, što je uslovilo proširenje našeg pogona,
                  koji se nalazi u Kaluđerici na adresi Bulevar Revolucije 41.
                </p>
                <p class="text-body-1">
                  Posedujemo tim školovanih grafičkih dizajnera koji prave kvalitetna grafička rešenja i pripreme za
                  štampu. Veoma brzo i lako realizujemo zamisao naših klijenata. Spremni samo da na osnovu stečenog
                  iskustva uvek damo savet ili sugestiju pri donošenju odluka u dizajnerskom procesu.
                </p>
              </div>
            </v-col>
          </v-row>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script setup>
import PrintingTitle from '~/components/global/title';

import {useDisplay} from 'vuetify'

const {mobile} = useDisplay();
</script>