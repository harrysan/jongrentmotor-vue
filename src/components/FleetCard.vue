<script setup>
import { onMounted, ref } from 'vue';
import { fetchSchedule, nowWib, unitName, units, unitStatus } from '../jadwal-sheet.js';

const statuses = ref({});
onMounted(async () => {
  let schedule;
  try {
    schedule = await fetchSchedule();
  } catch {
    // Units show "Perlu konfirmasi" when the sheet is unreadable.
  }
  const now = nowWib();
  statuses.value = Object.fromEntries(units.map((id) => [id, unitStatus(schedule, id, now, now)]));
});
</script>

<template>
  <section class="panel fleet-card" aria-labelledby="model-title">
    <figure><img src="/hero.png" alt="Ilustrasi motor sport"><figcaption>Ilustrasi motor sport</figcaption></figure>
    <div class="fleet-details">
      <h2 id="model-title">ZX 250</h2>
      <p>Motor sport · {{ units.length }} unit dalam armada</p>
      <ul>
        <li v-for="id in units" :key="id">
          <span>{{ unitName(id) }}<small>Saat ini: {{ statuses[id] ?? 'Memeriksa…' }}</small></span>
          <a :href="'/ketersediaan.html?unit=' + id">Cek jadwal Unit {{ id }}</a>
        </li>
      </ul>
    </div>
  </section>
</template>
