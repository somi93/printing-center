<template>
  <v-app style="max-width: 100vw;overflow:hidden;">
    <printing-header></printing-header>
    <v-main style="padding-top: 64px !important;">
      <nuxt-page></nuxt-page>
    </v-main>
    <printing-footer></printing-footer>
    <v-bottom-sheet :model-value="cookieNotAccepted" style="z-index: 1000000000000000000000">
      <v-row class="bg-white pa-4" :class="$vuetify.display.smAndDown ? 'text-center' : ''" justify="center" no-gutters align="center">
        Ovaj sajt koristi kolačiće kako bi vam pružio najbolje iskustvo.
        <v-btn variant="flat" @click="setCookies" :class="$vuetify.display.smAndDown ? 'mt-4 mr-2' : 'ml-4'" color="success">Prihvati</v-btn>
        <v-btn variant="flat" @click="cookieNotAccepted = false" :class="$vuetify.display.smAndDown ? 'mt-4 ml-2' : 'ml-4'" color="error">Odbij</v-btn>
      </v-row>
    </v-bottom-sheet>
  </v-app>
</template>

<script setup>
import PrintingHeader from './components/header'
import PrintingFooter from './components/footer'
const cookieNotAccepted = ref(false);

onMounted(() => {
  const cookieAccepted = !!localStorage.getItem('cookiesAccepted');
  cookieNotAccepted.value = !cookieAccepted;
  if (cookieAccepted) {
    activateAnalytics();
  }
})

const activateAnalytics = () => {
  const {initialize} = useGtag();
  initialize('G-N1TT0BTLHB')
}

const setCookies = () => {
  localStorage.setItem('cookiesAccepted', 'true');
  cookieNotAccepted.value = false;
  activateAnalytics();
}
watch(() => cookieNotAccepted, () => {
  if (!cookieNotAccepted.value) {
    function allConsentGranted() {
      console.log('accept')
      const {gtag} = useGtag()
      gtag('consent', 'update', {
        ad_user_data: 'granted',
        ad_personalization: 'granted',
        ad_storage: 'granted',
        analytics_storage: 'granted'
      })
    }

    function consentGrantedAdStorage() {
      const {gtag} = useGtag()
      gtag('consent', 'update', {
        ad_storage: 'granted'
      })
    }

// Invoke the consent function when a user interacts with your banner
    allConsentGranted() // Or `allConsentGranted()`
  }
})
</script>