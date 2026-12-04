export const names = { electricity: 'Listrik', transport: 'Transportasi', food: 'Pangan' };
export const categories = Object.keys(names);
export const periods = { month: 1, week: 52 / 12, day: 365 / 12 };
export const format = n => new Intl.NumberFormat('id-ID', {minimumFractionDigits: 2, maximumFractionDigits: 2}).format(n);

export function number(value, title, {minimum = 0, integer = false} = {}) {
  if ((typeof value !== 'string' && typeof value !== 'number') || String(value).trim() === '') throw Error('Isi ' + title + '.');
  const n = Number(value);
  if (!Number.isFinite(n) || n < minimum || (integer && !Number.isSafeInteger(n))) {
    throw Error('Periksa ' + title + (integer ? '. Gunakan bilangan bulat minimal ' : '. Nilai minimal ') + minimum + '.');
  }
  return n;
}

function product(...values) {
  const total = values.reduce((result, value) => result * value, 1);
  if (!Number.isFinite(total) || total > Number.MAX_SAFE_INTEGER) throw Error('Nilai terlalu besar untuk dihitung secara akurat.');
  return total;
}

export function categoryResult(category, entry, factors, mode) {
  if (!categories.includes(category) || !['demo','production'].includes(mode)) throw Error('Kategori atau mode belum dikenal.');
  if (entry.skip) return [];
  if (!Array.isArray(entry.rows) || !entry.rows.length) throw Error('Tambahkan aktivitas atau centang tidak menggunakan.');
  return entry.rows.map(row => {
    const factor = factors.find(item => item.id === row.factor && item.category === category);
    if (!factor || (mode === 'demo' ? factor.demo !== true : (!factor.verified || factor.demo)) ||
      typeof factor.value !== 'number' || !Number.isFinite(factor.value) || factor.value < 0 ||
      !['CO2','CO2e'].includes(factor.gasBasis)) throw Error('Faktor yang sesuai belum tersedia. Pilih faktor terverifikasi atau gunakan mode demo.');
    const units = {electricity:['kWh'],transport:['vehicle-km','passenger-km'],food:['kg']};
    if (!units[category].includes(factor.unit)) throw Error('Satuan faktor belum cocok.');
    const amount = number(row.amount, category==='electricity'?'pemakaian listrik':category==='food'?'berat pangan':'jarak per perjalanan');
    const divisor = (category==='electricity' && row.household) || factor.unit==='vehicle-km'
      ? number(row.people, 'jumlah orang', {minimum:1,integer:true}) : 1;
    let frequency = 1;
    if (category === 'transport') {
      if (!Object.hasOwn(periods, row.period)) throw Error('Pilih periode perjalanan.');
      frequency = product(number(row.trips,'frekuensi perjalanan'), periods[row.period]);
    }
    const activity = product(amount / divisor, frequency);
    return {category, factor, activity, value:product(activity, factor.value), gas:factor.gasBasis};
  });
}

export function summarize(lines) {
  const groups = {};
  for (const line of lines) {
    const g = groups[line.gas] ??= {total:0, annual:0, parts:Object.fromEntries(categories.map(k=>[k,0]))};
    g.total += line.value;
    g.parts[line.category] += line.value;
    g.annual = product(g.total, 12);
  }
  return groups;
}

export function calculate(entries, factors, mode) {
  const lines = categories.flatMap(c=>categoryResult(c, entries[c], factors, mode));
  return {lines, groups:summarize(lines)};
}

export function simulate(lines, category, percent) {
  const cut = number(percent, 'persentase');
  if (cut>100) throw Error('Persentase maksimum 100.');
  return summarize(lines.map(line => ({...line,value:line.value * (line.category===category ? (1-cut/100) : 1)})));
}

