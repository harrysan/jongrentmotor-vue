<script setup>
import { computed } from 'vue';
import { formatDate, money } from '../rental-format.js';
import RentalTerms from './RentalTerms.vue';

const props = defineProps({ receipt: { type: Object, required: true } });
const show = (value) => String(value ?? '').trim() || '—';
const selected = (items, other) => [...items, other?.trim()].filter(Boolean).join(', ');
const fields = computed(() => {
  const r = props.receipt;
  return [
    ['Nama penyewa', r.nama], ['NIK KTP / SIM', r.nik], ['Alamat', r.alamat, true],
    ['No. telepon penyewa', r.telp], ['Kendaraan / unit', r.unit], ['Nomor polisi', r.polisi.toUpperCase()],
    ['Tujuan kota / wilayah', show(r.tujuan) + ' · ' + show(r.wilayah)],
    ['Hari / tanggal berangkat', formatDate(r.berangkat) + ' · ' + show(r.jamBerangkat)],
    ['Hari / tanggal pulang', formatDate(r.pulang) + ' · ' + show(r.jamPulang)],
    ['Lama sewa', r.duration], ['BBM', r.fuel], ['Bagian cek fisik', selected(r.inspection), true],
    ['Catatan kondisi fisik', r.kondisi, true],
  ];
});
</script>

<template>
  <article id="printSheet" aria-hidden="true">
    <div class="print-top">
      <div><h1>JONG RENT MOTOR</h1><p>Sunter, Jakarta Utara · 083153211118</p></div>
      <div class="print-num"><b>BUKTI PEMBAYARAN</b><br>No. {{ show(receipt.nomor) }}</div>
    </div>
    <div class="print-meta">
      <div v-for="([label, value, full]) in fields" :key="label" :class="{ full }">
        <b>{{ label }}</b>{{ show(value) }}
      </div>
    </div>
    <div class="print-boxes">
      <div class="print-box"><h3>RINCIAN BIAYA</h3><p>Biaya: {{ money(receipt.cost) }}</p><p>DP: {{ money(receipt.deposit) }}</p><p><b>Sisa: {{ money(receipt.balance) }}</b></p></div>
      <div class="print-box"><h3>JAMINAN</h3><p>{{ show(selected(receipt.jaminan, receipt.jaminanLain)) }}</p></div>
      <div class="print-box"><h3>KELENGKAPAN LAINNYA</h3><p>{{ show(selected(receipt.kelengkapan, receipt.kelengkapanLain)) }}</p></div>
    </div>
    <h2>KETENTUAN DAN SYARAT SEWA KENDARAAN</h2>
    <RentalTerms :penalty="receipt.denda" />
    <p class="print-agree">Penyewa menyatakan telah membaca, memahami, dan menyetujui seluruh ketentuan sewa.</p>
    <p class="print-date">{{ show(receipt.tempat) }}</p>
    <div class="signatures">
      <div class="sig">Pemilik kendaraan yang diberi kuasa<div class="sig-line"></div>{{ show(receipt.pemilik) }}</div>
      <div class="sig">Pihak penyewa<div class="sig-line"></div>{{ show(receipt.nama) }}</div>
    </div>
  </article>
</template>
