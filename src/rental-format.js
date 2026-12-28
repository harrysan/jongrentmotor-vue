const currency = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 0 });
const rentalDate = new Intl.DateTimeFormat('id-ID', { dateStyle: 'full', timeZone: 'Asia/Jakarta' });

export const money = (amount) => 'Rp' + currency.format(amount);
export const formatDate = (value) => value ? rentalDate.format(new Date(value + 'T12:00:00+07:00')) : '—';
