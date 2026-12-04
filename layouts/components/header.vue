<template>
  <mobile-drawer v-if="mobile" v-model="drawer"></mobile-drawer>
  <v-app-bar app color="background" style="max-width: 100vw;overflow: hidden">
    <v-row no-gutters justify="space-between" align="center">
      <div>
        <v-row no-gutters align="center">
          <v-app-bar-nav-icon @click="drawer = !drawer" v-if="mobile"></v-app-bar-nav-icon>
          <div>
            <router-link :to="{name: 'index'}">
              <img style="height: 48px" class="ml-4 printing-logo" alt="Printing Center Logo" src="/inspire/media/images/PC LOGO.png"/>
            </router-link>
          </div>
        </v-row>
      </div>
      <div>
        <v-row no-gutters align="center">
          <template v-for="(item, i) in menu" v-if="!mobile">
            <v-menu :close-on-content-click="false" v-if="item.children" rounded="0">
              <template v-slot:activator="{ props }">
                <v-btn
                    v-bind="props"
                    style="text-transform: initial"
                    class="font-weight-medium"
                    variant="text">
                  {{ item.title }}
                  <v-icon :icon="mdiChevronDown" class="ml-2"></v-icon>
                </v-btn>
              </template>
              <v-list class="py-0" rounded="0" v-model:opened="open">
                <template v-for="(children, j) in item.children">
                  <v-list-group :value="j" v-if="children.children">
                    <template v-slot:activator="{ props }">
                      <v-list-item
                          v-bind="props"
                          :title="children.title"
                      ></v-list-item>
                    </template>

                      <v-list-item
                          v-for="(subChildren, z) in children.children"
                          :key="z"
                          :to="subChildren.to">
                        <v-list-item-title>{{subChildren.title}}</v-list-item-title>
                      </v-list-item>
                  </v-list-group>
                  <v-list-item v-else :to="children.to">
                    <v-list-item-title>{{ children.title }}</v-list-item-title>
                  </v-list-item>
                </template>
              </v-list>
            </v-menu>
            <v-btn
                v-else-if="item.to"
                style="text-transform: initial"
                :to="item.to"
                exact
                class="font-weight-medium"
                variant="text">
              {{ item.title }}
            </v-btn>
            <v-btn
                v-else-if="item.href"
                style="text-transform: initial"
                :href="item.href"
                class="font-weight-medium"
                variant="text">
              {{ item.title }}
            </v-btn>
          </template>
          <div :style="!mobile && 'width: 170px'" class="ml-4 mr-1">
            <v-menu :width="!mobile ? '170px' : 'auto'" rounded="0">
              <template v-slot:activator="{ props }">
                <v-list-item v-bind="props">
                  <template #prepend>
                    <v-img
                        alt="Great Britain flag"
                        v-if="locale === 'en'"
                        height="24px"
                        width="24px"
                        src="/inspire/media/images/langs/en.png"
                        style="filter: drop-shadow(rgb(51, 51, 51) 0px 0px 1px);">
                    </v-img>
                    <v-img
                        v-else
                        alt="Serbian flag"
                        height="24px"
                        width="24px"
                        src="/inspire/media/images/langs/sr.png"
                        style="filter: drop-shadow(rgb(51, 51, 51) 0px 0px 1px);">
                    </v-img>
                  </template>
                  <v-list-item-title class="ml-3 text-subtitle-1 font-weight-medium">
                    {{ locale === 'en' ? 'English' : 'Srpski' }}
                  </v-list-item-title>
                </v-list-item>
              </template>
              <div class="ml-2" :style="!mobile && 'width: 160px'">
                <v-list class="py-0" rounded="0">
                  <v-list-item @click="locale = 'en'">
                    <template #prepend>
                      <v-img
                          alt="Great britain flag"
                          height="24px"
                          width="24px"
                          src="/inspire/media/images/langs/en.png"
                          style="filter: drop-shadow(rgb(51, 51, 51) 0px 0px 1px);">
                      </v-img>
                    </template>
                    <v-list-item-title class="ml-4">English</v-list-item-title>
                  </v-list-item>
                  <v-divider></v-divider>
                  <v-list-item @click="locale = 'sr'">
                    <template #prepend>
                      <v-img
                          alt="Serbian flag"
                          height="24px"
                          width="24px"
                          src="/inspire/media/images/langs/sr.png"
                          style="filter: drop-shadow(rgb(51, 51, 51) 0px 0px 1px);">
                      </v-img>
                    </template>
                    <v-list-item-title class="ml-4">Srpski</v-list-item-title>
                  </v-list-item>
                </v-list>
              </div>
            </v-menu>
          </div>
        </v-row>
      </div>
    </v-row>
  </v-app-bar>
</template>

<script setup>
import {useDisplay} from 'vuetify'
import {mdiChevronDown} from '@mdi/js'
import MobileDrawer from "./mobile-drawer";
import data from '~/api/menu.js'

const {mobile} = useDisplay();

const drawer = ref(false);
const menu = ref(data);
const open = ref([]);
const {locale} = useI18n()
</script>

<style>
.printing-logo {
  /*filter: drop-shadow(0 0 0.25rem #fff);*/
}
</style>