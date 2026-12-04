<template>
  <div class="py-15">
    <v-container>
      <h2 class="mb-12 text-center strategy-title">
        STRATEGIJA
      </h2>
      <v-row justify="center">
        <v-col cols="12" md="10" lg="12" xl="9">
          <v-row>
            <v-col cols="12" lg="6">
              <div class="text-center text-md-left"
                   data-aos="fade-right">
                <p class="text-body-1 mb-3">
                  Naša strategija je konstantan razvoj i evolucija. Od osnivanja Printing-Center je zabeležio postepen
                  trend rasta.
                </p>
                <p class="text-body-1 mb-3">
                  Naš uspeh je rezultat različitih poduhvata koje je kompanija strateško odabrala kao odraz naše
                  korporativne filozofije.
                </p>
                <p class="text-body-1 mb-3">
                  Naš uspeh se postiže, kroz kontinuirano ulaganje u: proizvodne pogone i savremenu mehaničku opremu.
                </p>
                <p class="text-body-1 mb-3">
                  Kroz kontinuirano povećanje ljudskih resursa sa specijalizovanim i nadarenim osobljem posvećenim
                  zajedničkoj viziji i strategiji. Primarna briga kompanije je očuvanje visokokvalifikovanog osoblja,
                  obezbeđivanje sigurnih i zdravih radnih uslova.
                </p>
                <p class="text-body-1 mb-3">
                  Posvećenost redovnom istraživanju i razvoju novih proizvoda u skladu sa tehnološkim razvojem u
                  štamparskom sektoru, u skladu sa potrebama i trendovima svakog tržišta u kojem poslujemo.
                </p>
                <p class="text-body-1">
                  Insistirajući na spoljašnjoj perspektivi, omogućena je kroz otvaranje novih tržišta.
                </p>
              </div>
            </v-col>
            <v-col cols="12" lg="6">
              <div class="strategy-video-container">
                <video class="responsive-video" autoplay muted ref="video" loop>
                  <source src="/inspire/media/videos/strategy_schwarz.mp4" type="video/mp4">
                  Your browser does not support the video tag.
                </video>
              </div>
            </v-col>
          </v-row>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script setup>
</script>

<style>

.strategy-title {
  position: relative;
}

.strategy-title:after {
  content: '';
  height: 4px;
  width: 300px;
  max-width: 100%;
  background: rgb(110, 193, 228);
  background: linear-gradient(90deg, rgba(110, 193, 228, 1) 0%, rgba(80, 170, 235, 1) 10%, rgba(222, 40, 133, 1) 100%);
  display: block;
  margin: 8px auto;
}

.strategy-video-container{
  aspect-ratio: 1.5555;
  width: 100%;
  position: relative;
}

.strategy-video-container video{
  width: 100%;
  height: 100%;
}
</style>