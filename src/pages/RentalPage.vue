<template>
<main id="beranda">
<section class="hero">
<div class="hero-content"><div class="location"><span class="location-mark"></span>SUNTER, JAKARTA UTARA</div><h1>Jelajahi kota.<br> <em>Sewa motor<br>tanpa ribet.</em></h1><p>Sewa motor sport ZX 250 di Sunter, Jakarta Utara. Dua unit pilihan untuk perjalananmu. Cek ketersediaan dan lengkapi formulir sewa secara digital.</p><div class="hero-actions"><a class="btn primary" href="#formulir">Isi formulir sewa</a><a class="btn outline" href="/ketersediaan.html">Cek ketersediaan</a></div></div>
<div class="hero-photo" role="img" aria-label="Ilustrasi dua motor sport ZX 250"><div class="photo-caption">ZX 250 <span>•</span> Ilustrasi kendaraan</div></div>
</section>
<section class="service-strip"><div><span class="feature-icon">✦</span><div><strong>ZX 250 · 2 unit</strong><small>Konfirmasi ketersediaan unit</small></div></div><div><span class="feature-icon">◷</span><div><strong>Jadwal fleksibel</strong><small>Atur waktu berangkat &amp; pulang</small></div></div><div><span class="feature-icon">⌖</span><div><strong>Area Jabodetabek</strong><small>Konfirmasi untuk luar area</small></div></div></section>
<section id="formulir" class="form-area"><div class="section-head"><div><p class="eyebrow">FORMULIR SEWA</p><h2>Data penyewaan</h2><p>Lengkapi data penyewa, kendaraan, dan transaksi sesuai formulir asli.</p></div><button type="button" class="text-button" @click="reset">↺ Reset formulir</button></div>
<form id="rentalForm" ref="form" @submit.prevent="printReceipt">
<div class="form-layout"><div class="form-main">
<section class="panel"><div class="panel-head"><span class="section-icon">01</span><div><h3>Informasi penyewa</h3><p>Identitas dan kontak penyewa kendaraan.</p></div></div>
<div class="fields">
<label class="full">Nama penyewa <b>*</b><input name="nama" v-model="data.nama" autocomplete="name" placeholder="Nama lengkap sesuai identitas" required></label>
<label>Nomor NIK KTP / SIM <b>*</b><input name="nik" v-model="data.nik" inputmode="numeric" placeholder="Nomor identitas" required></label>
<label>Nomor telepon <b>*</b><input name="telp" v-model="data.telp" type="tel" autocomplete="tel" placeholder="08xxxxxxxxxx" required></label>
<label class="full">Alamat <b>*</b><textarea name="alamat" v-model="data.alamat" autocomplete="street-address" placeholder="Alamat lengkap penyewa" rows="2" required></textarea></label>
</div></section>
<section class="panel"><div class="panel-head"><span class="section-icon">02</span><div><h3>Kendaraan &amp; jadwal</h3><p>Detail unit dan periode penyewaan.</p></div></div>
<div class="fields">
<label>Motor / unit <b>*</b><select name="unit" v-model="data.unit" required><option value="">Pilih unit ZX 250</option><option>ZX 250 — Unit 1</option><option>ZX 250 — Unit 2</option></select></label>
<label>Nomor polisi <b>*</b><input name="polisi" v-model="data.polisi" placeholder="B 1234 XYZ" required style="text-transform:uppercase"></label>
<label class="full">Tujuan kota <b>*</b><input name="tujuan" v-model="data.tujuan" placeholder="Kota tujuan / area penggunaan" required></label>
<label>Tanggal berangkat <b>*</b><input type="date" name="berangkat" v-model="data.berangkat" required></label>
<label>Jam berangkat <b>*</b><input type="time" name="jamBerangkat" v-model="data.jamBerangkat" required></label>
<label>Tanggal pulang <b>*</b><input type="date" name="pulang" :min="data.berangkat" v-model="data.pulang" required></label>
<label>Jam pulang <b>*</b><input type="time" name="jamPulang" v-model="data.jamPulang" required></label>
<label>Lama sewa<input name="lama" :value="duration" placeholder="Otomatis dari jadwal" readonly></label>
<label>Wilayah penggunaan<select name="wilayah" v-model="data.wilayah"><option value="Jabodetabek">Jabodetabek</option><option value="Luar Jabodetabek">Luar Jabodetabek (perlu konfirmasi)</option></select></label>
<p class="field-note full" id="dateHint" :style="{ color: dateError ? '#b44735' : undefined }">{{ dateHint }}</p>
<div class="notice full" id="areaNotice" v-if="data.wilayah === 'Luar Jabodetabek'">Penggunaan luar Jabodetabek perlu pemberitahuan terlebih dahulu dengan biaya tambahan Rp100.000/hari sesuai formulir asli. Masukkan biaya yang disepakati pada rincian pembayaran.</div>
</div></section>
<section class="panel"><div class="panel-head"><span class="section-icon">03</span><div><h3>Jaminan &amp; kelengkapan</h3><p>Centang sesuai barang atau dokumen yang diserahkan.</p></div></div>
<div class="subheading">Jaminan</div><div class="checks" id="jaminan">
  <label class="check-card" v-for="option in options.jaminan" :key="option">
    <input type="checkbox" name="jaminan" :value="option" v-model="data.jaminan">{{ option }}
  </label>
</div><label class="other-field">Jaminan lainnya<input name="jaminanLain" v-model="data.jaminanLain" placeholder="Opsional"></label>
<hr><div class="subheading">Kelengkapan kendaraan</div><div class="checks" id="kelengkapan">
  <label class="check-card" v-for="option in options.kelengkapan" :key="option">
    <input type="checkbox" name="kelengkapan" :value="option" v-model="data.kelengkapan">{{ option }}
  </label>
</div><label class="other-field">Kelengkapan lainnya<input name="kelengkapanLain" v-model="data.kelengkapanLain" placeholder="Opsional"></label>
</section>
<section class="panel"><div class="panel-head"><span class="section-icon">04</span><div><h3>Cek fisik &amp; BBM</h3><p>Catat kondisi kendaraan saat serah terima.</p></div></div>
<div class="fields"><div class="full"><label>Kondisi fisik <small>(pilih bagian yang perlu dicatat)</small></label><div class="inspection" id="inspection">
  <label class="check-card" v-for="option in options.inspection" :key="option">
    <input type="checkbox" name="inspection" :value="option" v-model="data.inspection">{{ option }}
  </label>
</div></div>
<label class="full">Catatan kondisi fisik<textarea name="kondisi" v-model="data.kondisi" rows="3" placeholder="Contoh: goresan pada bodi kiri, kondisi ban, kondisi spion"></textarea></label>
<div class="full fuel-wrap"><label>Level bahan bakar <span id="fuelValue">{{ fuelLabel }}</span></label><div class="fuel-meter" id="fuelMeter" role="group" aria-label="Level BBM">
  <button v-for="level in 7" :key="level" type="button"
    :class="{ filled: fuel !== null && level - 1 <= fuel, selected: fuel === level - 1 }"
    :aria-label="level === 1 ? 'Kosong' : level === 7 ? 'Penuh' : (level - 1) + ' dari 6 bar'"
    :aria-pressed="fuel === level - 1" @click="fuel = level - 1">{{ level === 1 ? 'E' : level === 7 ? 'F' : (level - 1) + '/6' }}</button>
</div><div class="fuel-labels"><span>Kosong</span><span>Penuh</span></div></div>
</div></section>
<section class="panel" id="ketentuan"><div class="panel-head"><span class="section-icon">05</span><div><h3>Ketentuan &amp; persetujuan</h3><p>Baca dan setujui ketentuan sewa sebelum mencetak bukti.</p></div></div>
<div class="terms" id="terms"><RentalTerms /></div>
<label class="other-field">Denda keterlambatan / jam (Rp)<input name="denda" v-model="data.denda" type="number" min="0" step="1" placeholder="Isi sesuai kesepakatan"></label>
<label class="agree"><input type="checkbox" name="agree" v-model="data.agree" required><span>Saya telah membaca, memahami, dan menyetujui seluruh ketentuan dan syarat sewa kendaraan.</span></label>
<div class="fields signature-fields"><label>Nama pemilik / yang diberi kuasa<input name="pemilik" v-model="data.pemilik" placeholder="Nama petugas / pemilik"></label><label>Tempat &amp; tanggal perjanjian<input name="tempat" v-model="data.tempat" placeholder="Contoh: Jakarta, 27 Des 2026"></label></div>
<p class="field-note">Tanda tangan kedua pihak dapat ditambahkan secara manual setelah bukti dicetak.</p></section>
</div>
<aside class="summary"><section class="panel payment"><div class="panel-head"><span class="section-icon pay-icon">Rp</span><div><h3>Rincian pembayaran</h3><p>Bukti pembayaran sewa motor.</p></div></div><div class="receipt-number"><label>Nomor bukti<input name="nomor" v-model="data.nomor" placeholder="Masukkan nomor bukti" required></label></div><div class="fields"><label class="full">Biaya sewa (Rp) <b>*</b><input name="biaya" v-model="data.biaya" type="number" min="0" step="1" placeholder="0" required></label><label class="full">Uang muka / DP (Rp)<input name="dp" :max="data.biaya === '' ? undefined : data.biaya" v-model="data.dp" type="number" min="0" step="1" placeholder="0"></label></div><div class="bill"><div><span>Biaya sewa</span><strong id="totalBiaya">{{ money(cost) }}</strong></div><div><span>Uang muka (DP)</span><strong id="totalDp">{{ money(deposit) }}</strong></div><div class="balance"><span>Sisa pembayaran</span><strong id="totalSisa">{{ money(balance) }}</strong></div><p id="payStatus" :style="{ color: paymentColor }">{{ paymentStatus }}</p></div><button class="btn primary print-btn" type="submit">Cetak / Simpan PDF</button><p class="privacy">Data hanya diproses di perangkat ini dan tidak tersimpan di server. Simpan bukti sebagai PDF sebelum menutup halaman.</p></section><div class="help-card"><div class="help-icon">?</div><div><strong>Butuh bantuan?</strong><p>Hubungi Jong Rent Motor untuk ketersediaan unit dan tarif sewa.</p><a href="https://wa.me/6283153211118" target="_blank" rel="noopener noreferrer">0831-5321-1118</a></div></div></aside>
</div>
</form></section>
</main>
<RentalReceipt v-if="receipt" :receipt="receipt" />
<div id="toast" role="status" :hidden="!toast">{{ toast }}</div>
</template>

<script setup>
import { computed, nextTick, onUnmounted, reactive, ref, watchPostEffect } from 'vue';
import RentalReceipt from '../components/RentalReceipt.vue';
import RentalTerms from '../components/RentalTerms.vue';
import { money } from '../rental-format.js';

const options = {
  jaminan: ['E-KTP', 'SIM', 'STNK', 'KK', 'KTA', 'Motor'],
  kelengkapan: ['STNK', 'Jas hujan', 'Helm'],
  inspection: ['Depan', 'Kanan', 'Belakang', 'Kiri', 'Atas'],
};
const initialData = () => ({
  nama: '', nik: '', telp: '', alamat: '', unit: '', polisi: '', tujuan: '',
  berangkat: '', jamBerangkat: '', pulang: '', jamPulang: '', wilayah: 'Jabodetabek',
  jaminan: [], kelengkapan: [], inspection: [], jaminanLain: '', kelengkapanLain: '',
  kondisi: '', denda: '', agree: false, pemilik: '', tempat: '', nomor: '', biaya: '', dp: '',
});

const form = ref(null);
const data = reactive(initialData());
const fuel = ref(null);
const receipt = ref(null);
const toast = ref('');
let toastTimer;

const fuelLabel = computed(() => {
  if (fuel.value === null) return 'Tidak dicatat';
  if (fuel.value === 0) return 'Kosong (E)';
  if (fuel.value === 6) return 'Penuh (F)';
  return fuel.value + '/6 bar';
});
const hours = computed(() => {
  if (!data.berangkat || !data.jamBerangkat || !data.pulang || !data.jamPulang) return null;
  const start = Date.parse(data.berangkat + 'T' + data.jamBerangkat + '+07:00');
  const end = Date.parse(data.pulang + 'T' + data.jamPulang + '+07:00');
  return (end - start) / 3600000;
});
const dateError = computed(() => hours.value !== null && hours.value <= 0
  ? 'Jadwal pulang harus setelah jadwal berangkat.' : '');
const duration = computed(() => hours.value > 0 ? Math.ceil(hours.value / 24) + ' hari' : '');
const dateHint = computed(() => {
  if (dateError.value) return dateError.value;
  if (!duration.value) return 'Durasi dihitung per 24 jam, dibulatkan ke atas. Sesuaikan biaya sesuai kesepakatan.';
  return 'Durasi aktual ' + Math.round(hours.value * 100) / 100 + ' jam — dibulatkan menjadi ' + duration.value + '.';
});

const cost = computed(() => Number(data.biaya || 0));
const deposit = computed(() => Number(data.dp || 0));
const balance = computed(() => Math.max(0, cost.value - deposit.value));
const paymentError = computed(() => deposit.value > cost.value ? 'DP tidak boleh lebih besar dari biaya sewa.' : '');
const paid = computed(() => data.biaya !== '' && deposit.value === cost.value);
const paymentStatus = computed(() => {
  if (paymentError.value) return paymentError.value;
  if (data.biaya === '') return 'Belum ada biaya diisi.';
  return paid.value ? 'Pembayaran lunas.' : 'Sisa pembayaran belum lunas.';
});
const paymentColor = computed(() => paymentError.value ? '#b44735' : paid.value ? '#375a15' : undefined);

watchPostEffect(() => {
  form.value?.elements.namedItem('jamPulang').setCustomValidity(dateError.value);
  form.value?.elements.namedItem('dp').setCustomValidity(paymentError.value);
});

async function printReceipt() {
  if (!form.value.reportValidity()) return;
  receipt.value = { ...data, duration: duration.value, fuel: fuelLabel.value, cost: cost.value,
    deposit: deposit.value, balance: balance.value };
  await nextTick();
  window.print();
}

function reset() {
  if (!window.confirm('Kosongkan seluruh data formulir? Data yang belum dicetak akan hilang.')) return;
  Object.assign(data, initialData());
  fuel.value = null;
  receipt.value = null;
  form.value.scrollIntoView({ behavior: 'smooth' });
  toast.value = 'Formulir sudah dikosongkan.';
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.value = ''; }, 3000);
}
onUnmounted(() => clearTimeout(toastTimer));
</script>
