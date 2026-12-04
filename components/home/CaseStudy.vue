<template>
  <div class="py-15">
    <v-container>
      <v-row justify="center">
        <v-col cols="12" md="10" lg="12" xl="9">
          <v-row>
            <v-col cols="12" lg="6" class="text-center text-md-left">
              <printing-title class="mb-12" justify="start" :data-aos="mobile ? 'fade-down' : ''">
                USLUGE I CASE STUDY
              </printing-title>
              <div
                :data-aos="mobile ? 'fade-left' : ''"
                :class="{
                  'pr-15': !mobile
                }">
                <p class="text-body-1 mb-6">
                  U domen grafičkog dizajna pripada i osmišljavanje vizuelnih elemenata kao što su izrada ilustracija,
                  izrada
                  simbola, izrada maskota, tipografija i određivanje osnovnih boja brenda sa ciljem identifikacije i
                  diferencijacije na tržištu.
                </p>
                <p class="text-body-1">
                  Naš stručni tim će vam pomoći u izradi dizajna i pripreme za štampu komunikacija različitih medija:
                  autografika, svetleće reklame, police za izlaganje robe, flajeri, plakati, bilbordi, vizit kartice,
                  katalozi, brošure, lifleti, itd. Takođe uključuje grafički dizajn prilagođen elektronskim medijima tj.
                  internetu, televiziji, radiju i drugim medijima (vizuali koji prate tv reklame, dizajn internet
                  banera,
                  animacije, džinglovi, dizajn elektronskih lifleta itd.)
                </p>
              </div>
              <v-row class="mt-4" :justify="!mobile ? 'start' : 'center'" :data-aos="mobile ? 'fade-up' : ''">
                <v-col cols="10" lg="6" v-for="(item, i) in items" :key="i">
                  <v-row no-gutters align="center">
                    <img style="height: 60px" :src="item.img" :alt="item.title"/>
                    <span class="ml-2">{{ item.title }}</span>
                  </v-row>
                </v-col>
              </v-row>
            </v-col>
            <v-col cols="12" lg="6">
              <v-img alt="Printing center services" :data-aos="mobile ? 'zoom-in' : 'fade-left'" src="/inspire/media/images/case-study/2.jpg"></v-img>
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
const items = ref([
  {
    title: 'Dizajn i priprema za štampu',
    img: 'https://www.printing-center.eu/inspire/media/images/case-study/design.png'
  },
  {
    title: 'Lasersko i CNC sečenje',
    img: 'https://www.printing-center.eu/inspire/media/images/case-study/cnc.png'
  },
  {
    title: 'Montaža i lepljenje folije',
    img: 'https://www.printing-center.eu/inspire/media/images/case-study/glue.png'
  },
  {
    title: 'Projektno planiranje',
    img: 'https://www.printing-center.eu/inspire/media/images/case-study/project.png'
  },
])
</script>