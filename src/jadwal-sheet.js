const sheetBase = 'https://docs.google.com/spreadsheets/d/1zz0U0XaF810slb8GIKl_h9VgbXWLWiTk-KRU31urSEY';
const sheetUrl = sheetBase + '/gviz/tq?tqx=out:csv&gid=0&range=A:G';
export const sheetEditUrl = sheetBase + '/edit#gid=0';
export const units = ['1', '2'];
export const unitName = (id) => 'ZX 250 — Unit ' + id;
const columns = ['booking_id', 'unit_id', 'tanggal_mulai', 'jam_mulai', 'tanggal_selesai', 'jam_selesai', 'status'];
const bookingStatuses = ['dikonfirmasi', 'servis', 'batal'];

function parseCsv(csv) {
  const rows = [];
  let row = [];
  const fields = /("(?:[^"]|"")*"|[^",\r\n]*)(,|\r\n|\r|\n|$)/y;
  const input = csv.replace(/^\uFEFF/, '');
  while (fields.lastIndex < input.length) {
    const field = fields.exec(input);
    if (!field) throw new Error('Format CSV tidak valid.');
    const [, value, separator] = field;
    row.push(value.startsWith('"') ? value.slice(1, -1).replaceAll('""', '"') : value);
    if (separator !== ',') {
      rows.push(row);
      row = [];
    } else if (fields.lastIndex === input.length) {
      rows.push([...row, '']);
    }
  }
  return rows;
}

function parseTime(date, time) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^([01]?\d|2[0-3]):[0-5]\d$/.test(time)) return null;
  const parsedDate = new Date(date + 'T00:00:00Z');
  if (Number.isNaN(parsedDate.getTime()) || parsedDate.toISOString().slice(0, 10) !== date) return null;
  return date + 'T' + time.padStart(5, '0');
}

export function parseSchedule(csv) {
  const [header, ...rows] = parseCsv(csv).map((row) => row.map((value) => value.trim()));
  if (!header || columns.some((column, index) => header[index] !== column)) {
    throw new Error('Kolom jadwal belum sesuai template.');
  }

  const bookings = [];
  const ids = new Set();
  for (const row of rows) {
    if (row.every((value) => !value)) continue;
    const [id, unit, startDate, startTime, endDate, endTime, rawStatus = ''] = row;
    const status = rawStatus.toLowerCase();
    const start = parseTime(startDate, startTime);
    const end = parseTime(endDate, endTime);
    if (!id || ids.has(id) || !units.includes(unit) || !start || !end ||
        end <= start || !bookingStatuses.includes(status)) {
      throw new Error('Ada baris jadwal yang belum valid.');
    }
    ids.add(id);
    if (status !== 'batal') bookings.push({ id, unit, start, end, status });
  }
  return ids.size ? bookings : null;
}

// Same format as the stored bookings: YYYY-MM-DDTHH:mm in WIB.
export const nowWib = () => new Date(Date.now() + 7 * 3600000).toISOString().slice(0, 16);

export function unitStatus(schedule, unit, from, to) {
  if (!schedule) return 'Perlu konfirmasi';
  const conflicts = schedule.filter((booking) =>
    booking.unit === unit && booking.start < to && booking.end > from);
  if (!conflicts.length) return 'Tersedia';
  return conflicts.some((booking) => booking.status === 'servis') ? 'Tidak tersedia' : 'Terjadwal sewa';
}

// Tab-separated so that pasting into Google Sheets fills columns A to G.
export const scheduleRow = ({ unit, startDate, startTime, endDate, endTime }) =>
  ['BK-' + Date.now(), unit, startDate, startTime, endDate, endTime, 'dikonfirmasi'].join('\t');

export async function fetchSchedule() {
  const response = await fetch(sheetUrl, { cache: 'no-store', signal: AbortSignal.timeout(8000) });
  if (!response.ok) throw new Error('Google Sheets tidak dapat dibaca.');
  return parseSchedule(await response.text());
}
