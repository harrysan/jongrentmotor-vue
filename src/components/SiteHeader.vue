<script setup>
defineProps({ admin: Boolean });
const pathname = window.location.pathname;
</script>
<template>
<header class="header"><div class="header-inner">
<a class="brand" href="/#beranda" aria-label="Jong Rent Motor Beranda"><span class="brand-mark"><span>J</span><i></i></span><span>JONG<span class="brand-sub">RENT MOTOR</span></span></a>
<nav v-if="admin" aria-label="Navigasi admin"><a href="#jadwal">Jadwal</a><a href="#formulir">Formulir Sewa</a><a class="nav-contact" href="/">Lihat situs</a></nav>
<template v-else>
<nav aria-label="Navigasi"><a href="/#beranda">Beranda</a><a href="/motor.html" :aria-current="pathname === '/motor.html' ? 'page' : undefined">Jenis Motor</a><a href="/ketersediaan.html" :aria-current="pathname === '/ketersediaan.html' ? 'page' : undefined">Ketersediaan</a><a href="/#ketentuan">Ketentuan</a><a class="nav-contact" href="/contact.html" :aria-current="pathname === '/contact.html' ? 'page' : undefined">Kontak</a></nav>
<a class="contact mobile-whatsapp" href="https://wa.me/6283153211118" target="_blank" rel="noopener noreferrer"><span class="wa-icon">◉</span> <span>WhatsApp</span></a>
</template>
</div></header>
</template>
