<template>
<main class="contact-page">
  <div class="section-head"><div><h1>Ketersediaan Motor</h1><p>Sewa 24 jam setiap hari. Pilih tanggal dan jam mulai serta selesai sewa dalam WIB.</p></div></div>
  <form class="panel availability-form" id="availability-form" @submit.prevent="checkSchedule" @input="clearResult">
    <div class="fields">
      <label class="full">Unit<select name="unit" v-model="unit"><option value="">Semua unit ZX 250</option><option value="1">ZX 250 — Unit 1</option><option value="2">ZX 250 — Unit 2</option></select></label>
      <label>Mulai sewa<input type="datetime-local" name="start" v-model="start" required></label>
      <label>Selesai sewa<input type="datetime-local" name="end" ref="endField" v-model="end" required></label>
    </div>
    <button class="btn primary" type="submit">Cek jadwal</button>
  </form>
  <section class="panel availability-results" aria-labelledby="availability-title">
    <h2 id="availability-title">Status jadwal</h2>
    <div id="availability-status" aria-live="polite" aria-atomic="true">
      <p>{{ message }}</p>
      <ul v-if="results.length">
        <li v-for="result in results" :key="result.unit">
          <strong>{{ unitName(result.unit) }}</strong><span>{{ result.status }}</span>
        </li>
      </ul>
    </div>
    <a class="btn primary" id="availability-whatsapp" :href="whatsapp" target="_blank" rel="noopener noreferrer">Konfirmasi via WhatsApp</a>
  </section>
</main>
</template>

<script setup>
import { ref } from 'vue';
import { fetchSchedule } from '../jadwal-sheet.js';

const units = ['1', '2'];
const unitName = (id) => 'ZX 250 — Unit ' + id;
const whatsappUrl = 'https://wa.me/6283153211118';
const initialUnit = new URLSearchParams(window.location.search).get('unit');
const unit = ref(units.includes(initialUnit) ? initialUnit : '');
const start = ref('');
const end = ref('');
const endField = ref(null);
const message = ref('Jadwal perlu dikonfirmasi lewat WhatsApp jika belum tercantum.');
const results = ref([]);
const whatsapp = ref(whatsappUrl);
const dateFormat = new Intl.DateTimeFormat('id-ID', {
  dateStyle: 'long', timeStyle: 'short', timeZone: 'Asia/Jakarta',
});
const formatTime = (value) => dateFormat.format(new Date(value + '+07:00')) + ' WIB';
let latestCheck = 0;

function clearResult() {
  latestCheck++;
  endField.value.setCustomValidity('');
  message.value = 'Klik Cek jadwal untuk melihat status periode yang dipilih.';
  results.value = [];
  whatsapp.value = whatsappUrl;
}

async function checkSchedule() {
  const check = ++latestCheck;
  const from = start.value;
  const to = end.value;
  if (to <= from) {
    endField.value.setCustomValidity('Waktu selesai harus setelah waktu mulai sewa.');
    endField.value.reportValidity();
    return;
  }

  const selected = unit.value ? [unit.value] : units;
  const range = formatTime(from) + ' sampai ' + formatTime(to);
  const request = 'Halo Jong Rent Motor, apakah ' + selected.map(unitName).join(' atau ') +
    ' tersedia untuk ' + range + '?';
  whatsapp.value = whatsappUrl + '?text=' + encodeURIComponent(request);
  message.value = 'Memeriksa jadwal…';
  results.value = [];

  let schedule;
  try {
    schedule = await fetchSchedule();
  } catch {
    // Keep the WhatsApp confirmation available when the sheet is unreadable.
  }
  if (check !== latestCheck) return;

  message.value = range;
  results.value = selected.map((id) => {
    const conflicts = schedule?.filter((booking) =>
      booking.unit === id && booking.start < to && booking.end > from);
    let status = schedule ? 'Tersedia' : 'Perlu konfirmasi';
    if (conflicts?.length) {
      status = conflicts.some((booking) => booking.status === 'servis') ? 'Tidak tersedia' : 'Terjadwal sewa';
    }
    return { unit: id, status };
  });
}
</script>
