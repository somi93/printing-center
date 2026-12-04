<template>
  <div class="parallax">
    <v-row
        no-gutters
        class="flex-column fill-height"
        align="center"
        justify="center">
      <img alt="Printing center logo" src="/inspire/media/images/logo-full.png"/>
      <v-btn class="mt-12" size="x-large" :to="{name: 'kontakt'}">Kontaktirajte nas</v-btn>
      <div style="position: absolute;bottom: 16px">
        Copyright ©
        <a
            rel="noopener"
            style="text-decoration: none"
            class="text-primary"
            href="https://miloshpetrovic.com/"
            target="_blank">
          Enigma IT</a>.
        All rights reserved.
      </div>
    </v-row>
  </div>
</template>

<style>
.parallax {
  /* The image used */
  /*background-image: url("/inspire/media/images/parallax.jpg");*/

  /* Set a specific height */
  min-height: 700px;

  /* Create the parallax scrolling effect */
  background-attachment: fixed;
  background-position: top;
  background-repeat: no-repeat;
  background-size: cover;
}
</style>