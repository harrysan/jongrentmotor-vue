<script setup>
import SiteHeader from './components/SiteHeader.vue';
import SiteFooter from './components/SiteFooter.vue';
import RentalPage from './pages/RentalPage.vue';
import FleetPage from './pages/FleetPage.vue';
import ContactPage from './pages/ContactPage.vue';
import AvailabilityPage from './pages/AvailabilityPage.vue';

const pages = {
  '/motor.html': FleetPage,
  '/contact.html': ContactPage,
  '/ketersediaan.html': AvailabilityPage,
};
const page = pages[window.location.pathname] ?? RentalPage;
</script>

<template>
  <SiteHeader />
  <component :is="page" />
  <SiteFooter />
</template>
