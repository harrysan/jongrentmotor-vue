<script setup>
import { computed, onMounted, ref } from 'vue';
import RentalForm from '../components/RentalForm.vue';
import { fetchSchedule, nowWib, sheetEditUrl, unitName, units, unitStatus } from '../jadwal-sheet.js';
import { formatTime } from '../rental-format.js';

const schedule = ref(null);
const now = ref(nowWib());
const loading = ref(false);
const error = ref('');

const upcoming = computed(() => (schedule.value ?? [])
  .filter((booking) => booking.end > now.value)
  .sort((a, b) => a.start.localeCompare(b.start)));
const unitCards = computed(() => units.map((id) => {
  const bookings = upcoming.value.filter((booking) => booking.unit === id);
  const current = bookings.find((booking) => booking.start <= now.value);
  const next = bookings.find((booking) => booking.start > now.value);
  let note = 'Belum ada jadwal berikutnya.';
  if (!schedule.value) note = 'Jadwal belum terbaca.';
  else if (current) note = 'Sampai ' + formatTime(current.end);
  else if (next) note = 'Jadwal berikutnya ' + formatTime(next.start);
  return { id, status: unitStatus(schedule.value, id, now.value, now.value), note };
}));

async function load() {
  loading.value = true;
  error.value = '';
  try {
    schedule.value = await fetchSchedule();
  } catch (cause) {
    schedule.value = null;
    error.value = cause.name === 'Error' ? cause.message : 'Google Sheets tidak dapat dihubungi.';
  }
  now.value = nowWib();
  loading.value = false;
}
onMounted(load);
</script>

<template>
<main class="contact-page">
  <div class="section-head">
    <div><h1>Admin</h1><p>Pantau jadwal unit dan buat bukti sewa saat serah terima.</p></div>
    <div class="admin-actions">
      <button type="button" class="btn secondary" :disabled="loading" @click="load">{{ loading ? 'Memuat…' : 'Muat ulang' }}</button>
      <a class="btn primary" :href="sheetEditUrl" target="_blank" rel="noopener noreferrer">Ubah jadwal di Google Sheets</a>
    </div>
  </div>
  <div class="admin-units">
    <section v-for="card in unitCards" :key="card.id" class="panel">
      <h2>{{ unitName(card.id) }}</h2>
      <strong>{{ loading ? 'Memeriksa…' : card.status }}</strong>
      <p v-if="!loading">{{ card.note }}</p>
    </section>
  </div>
  <section id="jadwal" class="panel admin-schedule" aria-labelledby="schedule-title">
    <h2 id="schedule-title">Jadwal berjalan &amp; mendatang</h2>
    <div v-if="error" class="notice" role="alert">{{ error }} Pastikan baris 1 berisi 7 kolom terpisah (A–G): booking_id, unit_id, tanggal_mulai, jam_mulai, tanggal_selesai, jam_selesai, status.</div>
    <div v-else-if="upcoming.length" class="table-wrap">
      <table>
        <thead><tr><th>ID</th><th>Unit</th><th>Mulai</th><th>Selesai</th><th>Status</th></tr></thead>
        <tbody>
          <tr v-for="booking in upcoming" :key="booking.id">
            <td>{{ booking.id }}</td><td>{{ unitName(booking.unit) }}</td>
            <td>{{ formatTime(booking.start) }}</td><td>{{ formatTime(booking.end) }}</td>
            <td>{{ booking.status === 'servis' ? 'Servis' : 'Dikonfirmasi' }}</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p v-else>{{ loading ? 'Memuat jadwal…' : 'Belum ada jadwal berjalan atau mendatang.' }}</p>
  </section>
  <RentalForm />
</main>
</template>
