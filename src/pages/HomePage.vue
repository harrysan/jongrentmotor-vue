<script setup>
import FleetCard from '../components/FleetCard.vue';
import RentalTerms from '../components/RentalTerms.vue';
</script>

<template>
<main id="beranda">
<section class="hero">
<div class="hero-content"><div class="location"><span class="location-mark"></span>SUNTER, JAKARTA UTARA</div><h1>Jelajahi kota.<br> <em>Sewa motor<br>tanpa ribet.</em></h1><p>Sewa motor sport ZX 250 di Sunter, Jakarta Utara. Dua unit pilihan untuk perjalananmu. Cek ketersediaan, lalu hubungi kami lewat WhatsApp.</p><div class="hero-actions"><a class="btn primary" href="/ketersediaan.html">Cek ketersediaan</a><a class="btn outline" href="#motor">Lihat motor</a></div></div>
<div class="hero-photo" role="img" aria-label="Ilustrasi dua motor sport ZX 250"><div class="photo-caption">ZX 250 <span>•</span> Ilustrasi kendaraan</div></div>
</section>
<section class="service-strip"><div><span class="feature-icon">✦</span><div><strong>ZX 250 · 2 unit</strong><small>Konfirmasi ketersediaan unit</small></div></div><div><span class="feature-icon">◷</span><div><strong>Jadwal fleksibel</strong><small>Atur waktu berangkat &amp; pulang</small></div></div><div><span class="feature-icon">⌖</span><div><strong>Area Jabodetabek</strong><small>Konfirmasi untuk luar area</small></div></div></section>
<section id="motor" class="home-section">
  <div class="section-head"><div><h2>Daftar motor</h2><p>Lihat status unit saat ini atau cek jadwal untuk tanggal sewamu.</p></div></div>
  <FleetCard />
</section>
<section id="ketentuan" class="home-section">
  <div class="section-head"><div><h2>Ketentuan &amp; persetujuan</h2><p>Baca ketentuan ini sebelum menyewa. Persetujuan dilakukan bersama petugas saat serah terima motor.</p></div></div>
  <div class="panel"><div class="terms"><RentalTerms /></div></div>
</section>
</main>
</template>
