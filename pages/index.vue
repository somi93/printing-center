<template>
  <slider></slider>
  <services></services>
  <case-study></case-study>
  <about></about>
  <strategy></strategy>
  <references></references>
</template>

<script setup>
import Slider from '~/components/home/slider'
import Services from '~/components/home/services'
import CaseStudy from "~/components/home/CaseStudy";
import About from "~/components/home/About";
import Strategy from "~/components/home/strategy";
import References from "~/components/home/references";
let structuredData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Printing Center",
  "url": "https://www.printing-center.eu/",
  "logo": "https://www.printing-center.eu/inspire/media/images/PC%20LOGO.png",
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+381691241199",
    "contactType": "Owner",
    "areaServed": "RS",
    "availableLanguage": ["Serbian"]
  },
  "sameAs": [
    "https://www.instagram.com/printing_center_stamparija/",
  ],
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Bulevar revolucije 41",
    "addressLocality": "Kaludjerica",
    "addressRegion": "Beograd",
    "postalCode": "11130",
    "addressCountry": "RS"
  },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday"
    ],
    "opens": "09:00",
    "closes": "17:00"
  },
  "description": "Printing Center offers a full range of printing services including large format printing, digital printing, offset printing, and more.",
};
useHead({
  title: 'Printing Center',
  link: [
    {
      rel: 'canonical',
      href: 'https://www.printing-center.eu'
    }
  ],
  meta: [
    {
      name: 'robots',
      content: 'index, follow'
    },
    {
      name: "description",
      content: `Printing Center je štamparija specijalizovana za digitalnu štampu.Posedujemo tim školovanih grafičkih dizajnera koji prave kvalitetna grafička rešenja i pripreme za štampu. Garantujemo, spremni smo da opravdamo vaša očekivanja u potpunosti.`,
    },
    {
      hid: 'keywords',
      name: 'keywords',
      content: 'printing center, autografika, LED 3D slova i svetleće reklame, štamparija, digitalna štampa, offset štampa, svetleće reklame, dizajn'
    },
    {
      property: 'og:title',
      content: 'Printing Center - Početna',
    },
    {
      property: 'og:description',
      content: `Printing Center je štamparija specijalizovana za digitalnu štampu.Posedujemo tim školovanih grafičkih dizajnera koji prave kvalitetna grafička rešenja i pripreme za štampu. Garantujemo, spremni smo da opravdamo vaša očekivanja u potpunosti.`,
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
      content: 'https://www.printing-center.eu',
    },
  ],
  script: {
    innerHTML: JSON.stringify(structuredData),
    type: 'application/ld+json'
  },
  __dangerouslyDisableSanitizers: ['script']
});
</script>