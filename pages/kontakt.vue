<template>
  <div class="bg-surface py-15">
    <v-container>
      <v-row justify="center">
        <v-col cols="12" md="10" lg="10" xl="8">
          <printing-title class="mb-12">
            Kontakt
          </printing-title>
          <v-row class="px-4">
            <v-col cols="4">
              <v-row>
                <v-icon :icon="mdiMap" class="mr-2"></v-icon>
                Bulevar revolucije 41,<br/>
                11130, Kaludjerica, Beograd.
              </v-row>
            </v-col>
            <v-col cols="4">
              <v-row>
                <v-icon :icon="mdiEmail" class="mr-2"></v-icon>
                <a rel="noreferrer" href="mailto:vladimir.gavrilovic@printing-center.eu" target="_blank" class="text-white">
                  vladimir.gavrilovic@printing-center.eu
                </a>
              </v-row>

            </v-col>
            <v-col cols="4">
              <v-row>
                <v-icon :icon="mdiPhone" class="mr-2"></v-icon>
                <a rel="noreferrer" href="tel:+381691241199" target="_blank" class="text-white">
                  +381691241199
                </a>

              </v-row>
            </v-col>
          </v-row>
          <div class="iframe-container mt-8">
            <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d9528.755188670262!2d20.556291072647117!3d44.76213053514554!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x475a7b76e0ad94f3%3A0x465faa536a4039b5!2sPrinting%20Center%20doo!5e0!3m2!1sen!2sus!4v1715590284314!5m2!1sen!2sus"
                class="responsive-iframe"
                style="border:0;"
                allowfullscreen=""
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade">
            </iframe>
          </div>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script setup>
import PrintingTitle from '~/components/global/title';

import {useDisplay} from 'vuetify'
import {mdiPhone, mdiEmail, mdiMap} from '@mdi/js'

const {mobile} = useDisplay();

useHead({
  title: 'Printing Center - Kontakt',
  link: [
    {
      rel: 'canonical',
      href: 'https://www.printing-center.eu/kontakt'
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
      content: 'Printing Center - Kontakt',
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
      content: 'https://www.printing-center.eu/kontakt',
    },
  ],
});
</script>

<style>
.iframe-container {
  position: relative;
  width: 100%;
  overflow: hidden;
  padding-top: 56.25%; /* 16:9 Aspect Ratio */
}

.responsive-iframe {
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
  width: 100%;
  height: 100%;
  border: none;
}
</style>