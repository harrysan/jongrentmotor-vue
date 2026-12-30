<script setup>
import SiteHeader from './components/SiteHeader.vue';
import SiteFooter from './components/SiteFooter.vue';
import HomePage from './pages/HomePage.vue';
import FleetPage from './pages/FleetPage.vue';
import ContactPage from './pages/ContactPage.vue';
import AvailabilityPage from './pages/AvailabilityPage.vue';
import AdminPage from './pages/AdminPage.vue';

const pages = {
  '/motor': FleetPage,
  '/contact': ContactPage,
  '/ketersediaan': AvailabilityPage,
  '/admin': AdminPage,
};
// Some hosts serve these pages without the .html extension.
const page = pages[window.location.pathname.replace(/\.html$/, '')] ?? HomePage;
const admin = page === AdminPage;
</script>

<template>
  <SiteHeader :admin="admin" />
  <component :is="page" />
  <SiteFooter v-if="!admin" />
</template>
