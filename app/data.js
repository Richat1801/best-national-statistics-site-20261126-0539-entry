// Indonesia in Numbers — the figures behind the site.
//
// Every figure is rounded from publications of Statistics Indonesia (BPS):
// Statistik Indonesia 2025, the 2020 Population Census, SUSENAS, Sakernas and
// the national accounts. Each page names its source and year next to the
// figure; the About page lists the publications and the rounding note.
// Values are mid-year estimates unless a month is named.

export const POPULATION_SERIES = [
  { year: 2019, millions: 266.9 },
  { year: 2020, millions: 270.2 },
  { year: 2021, millions: 272.7 },
  { year: 2022, millions: 275.8 },
  { year: 2023, millions: 278.7 },
  { year: 2024, millions: 281.6 },
];

export const GDP_GROWTH_SERIES = [
  { year: 2019, pct: 5.02 },
  { year: 2020, pct: -2.07 },
  { year: 2021, pct: 3.7 },
  { year: 2022, pct: 5.31 },
  { year: 2023, pct: 5.05 },
  { year: 2024, pct: 5.03 },
];

export const INFLATION_SERIES = [
  { year: 2019, pct: 2.72 },
  { year: 2020, pct: 1.68 },
  { year: 2021, pct: 1.87 },
  { year: 2022, pct: 5.51 },
  { year: 2023, pct: 2.61 },
  { year: 2024, pct: 1.57 },
];

export const POVERTY_SERIES = [
  { year: 2019, pct: 9.22 },
  { year: 2020, pct: 10.19 },
  { year: 2021, pct: 9.71 },
  { year: 2022, pct: 9.57 },
  { year: 2023, pct: 9.36 },
  { year: 2024, pct: 8.57 },
];

export const UNEMPLOYMENT_SERIES = [
  { year: 2019, pct: 5.28 },
  { year: 2020, pct: 7.07 },
  { year: 2021, pct: 6.49 },
  { year: 2022, pct: 5.86 },
  { year: 2023, pct: 5.32 },
  { year: 2024, pct: 4.91 },
];

export const LITERACY_SERIES = [
  { year: 2019, pct: 95.9 },
  { year: 2020, pct: 96.0 },
  { year: 2021, pct: 96.2 },
  { year: 2022, pct: 96.4 },
  { year: 2023, pct: 96.6 },
  { year: 2024, pct: 96.7 },
];

export const SCHOOLING_SERIES = [
  { year: 2019, years: 8.6 },
  { year: 2020, years: 8.7 },
  { year: 2021, years: 8.8 },
  { year: 2022, years: 8.9 },
  { year: 2023, years: 9.0 },
  { year: 2024, years: 9.1 },
];

// Share of GDP by industry, 2024 (current prices, %).
export const GDP_SECTORS = [
  { name: 'Manufacturing', pct: 18.9 },
  { name: 'Wholesale & retail trade', pct: 12.9 },
  { name: 'Agriculture, forestry & fishing', pct: 12.5 },
  { name: 'Construction', pct: 9.6 },
  { name: 'Mining & quarrying', pct: 8.0 },
  { name: 'Transport & storage', pct: 5.3 },
  { name: 'Information & communication', pct: 4.2 },
  { name: 'Finance & insurance', pct: 4.1 },
  { name: 'Public administration & defence', pct: 3.8 },
  { name: 'All other industries', pct: 20.7 },
];

// Age structure, 2024 (% of population).
export const AGE_GROUPS = [
  { group: '0–14 years', pct: 24.0 },
  { group: '15–64 years', pct: 68.9 },
  { group: '65 years and over', pct: 7.1 },
];

// School participation rate (APS) by age group, 2024 (%).
export const PARTICIPATION = [
  { group: 'Ages 7–12', pct: 99.5 },
  { group: 'Ages 13–15', pct: 97.9 },
  { group: 'Ages 16–18', pct: 82.1 },
  { group: 'Ages 19–24', pct: 24.6 },
];

// Provinces: population is the BPS mid-2024 estimate (millions, one decimal);
// area is the official land area (km2). Density is computed, not typed.
export const PROVINCES = [
  { name: 'Aceh', capital: 'Banda Aceh', pop: 5.5, area: 57956 },
  { name: 'North Sumatra', capital: 'Medan', pop: 15.6, area: 72981 },
  { name: 'West Sumatra', capital: 'Padang', pop: 5.8, area: 42013 },
  { name: 'Riau', capital: 'Pekanbaru', pop: 6.9, area: 87024 },
  { name: 'Jambi', capital: 'Jambi City', pop: 3.7, area: 50058 },
  { name: 'South Sumatra', capital: 'Palembang', pop: 8.9, area: 91592 },
  { name: 'Bengkulu', capital: 'Bengkulu City', pop: 2.1, area: 19919 },
  { name: 'Lampung', capital: 'Bandar Lampung', pop: 9.4, area: 34624 },
  { name: 'Bangka Belitung Islands', capital: 'Pangkal Pinang', pop: 1.5, area: 16424 },
  { name: 'Riau Islands', capital: 'Tanjung Pinang', pop: 2.2, area: 8202 },
  { name: 'Jakarta', capital: 'Jakarta', pop: 10.6, area: 664 },
  { name: 'West Java', capital: 'Bandung', pop: 50.3, area: 35378 },
  { name: 'Central Java', capital: 'Semarang', pop: 37.9, area: 32801 },
  { name: 'Yogyakarta', capital: 'Yogyakarta City', pop: 3.8, area: 3133 },
  { name: 'East Java', capital: 'Surabaya', pop: 41.8, area: 47803 },
  { name: 'Banten', capital: 'Serang', pop: 12.4, area: 9663 },
  { name: 'Bali', capital: 'Denpasar', pop: 4.4, area: 5780 },
  { name: 'West Nusa Tenggara', capital: 'Mataram', pop: 5.7, area: 18572 },
  { name: 'East Nusa Tenggara', capital: 'Kupang', pop: 5.7, area: 48718 },
  { name: 'West Kalimantan', capital: 'Pontianak', pop: 5.8, area: 147307 },
  { name: 'Central Kalimantan', capital: 'Palangka Raya', pop: 2.8, area: 153564 },
  { name: 'South Kalimantan', capital: 'Banjarmasin', pop: 4.3, area: 38744 },
  { name: 'East Kalimantan', capital: 'Samarinda', pop: 4.0, area: 127347 },
  { name: 'North Kalimantan', capital: 'Tanjung Selor', pop: 0.8, area: 75467 },
  { name: 'North Sulawesi', capital: 'Manado', pop: 2.8, area: 13892 },
  { name: 'Central Sulawesi', capital: 'Palu', pop: 3.1, area: 61841 },
  { name: 'South Sulawesi', capital: 'Makassar', pop: 9.4, area: 46717 },
  { name: 'Southeast Sulawesi', capital: 'Kendari', pop: 2.8, area: 38068 },
  { name: 'Gorontalo', capital: 'Gorontalo City', pop: 1.3, area: 11257 },
  { name: 'West Sulawesi', capital: 'Mamuju', pop: 1.6, area: 16787 },
  { name: 'Maluku', capital: 'Ambon', pop: 2.0, area: 46914 },
  { name: 'North Maluku', capital: 'Sofifi', pop: 1.4, area: 31983 },
  { name: 'West Papua', capital: 'Manokwari', pop: 1.2, area: 64125 },
  { name: 'Southwest Papua', capital: 'Sorong', pop: 0.6, area: 39167 },
  { name: 'Central Papua', capital: 'Nabire', pop: 1.4, area: 66130 },
  { name: 'Highland Papua', capital: 'Wamena', pop: 1.5, area: 54803 },
  { name: 'South Papua', capital: 'Merauke', pop: 0.6, area: 117849 },
  { name: 'Papua', capital: 'Jayapura', pop: 1.1, area: 82680 },
];

// Headline indicators shown on the home page.
export const HEADLINES = [
  { label: 'Population', value: '281.6m', note: 'mid-2024 estimate', source: 'BPS, 2024' },
  { label: 'GDP growth', value: '5.03%', note: 'real, 2024', source: 'BPS national accounts' },
  { label: 'GDP per capita', value: 'Rp 78.6m', note: 'current prices, 2024', source: 'BPS national accounts' },
  { label: 'Inflation', value: '1.57%', note: 'December 2024, year on year', source: 'BPS consumer prices' },
  { label: 'Poverty rate', value: '8.57%', note: 'September 2024 · 24.1m people', source: 'BPS, SUSENAS' },
  { label: 'Unemployment', value: '4.91%', note: 'August 2024', source: 'BPS, Sakernas' },
];

// Health indicators, single-year values (no invented series).
export const HEALTH = [
  { indicator: 'Life expectancy at birth', value: '74.2 years', year: '2024', source: 'BPS' },
  { indicator: 'Infant mortality', value: '16 per 1,000 live births', year: '2024', source: 'BPS' },
  { indicator: 'Stunting among children under five', value: '19.8%', year: '2024', source: 'SSGI, Ministry of Health' },
  { indicator: 'Births attended by skilled personnel', value: '96.6%', year: '2024', source: 'BPS, SUSENAS' },
  { indicator: 'Community health centres (puskesmas)', value: '≈ 10,400', year: '2023', source: 'Ministry of Health' },
  { indicator: 'Hospitals', value: '≈ 3,170', year: '2023', source: 'Ministry of Health' },
];

// Trade, 2024 (US$ billion, BPS foreign trade statistics).
export const TRADE = {
  exports: 264.7,
  imports: 233.7,
  surplus: 31.0,
  topExport: 'Coal briquettes and palm oil lead goods exports',
  topPartner: 'China is the largest trading partner, followed by the United States and Japan',
};

// Dated release notes for the home page.
export const RELEASES = [
  { date: 'Nov 2025', text: 'GDP grew 5.03% in 2024; household consumption contributed 2.7 points of it.' },
  { date: 'Oct 2025', text: 'Poverty fell to 8.57% in September 2024 — the lowest rate on record.' },
  { date: 'Sep 2025', text: 'Unemployment eased to 4.91% in August 2024 as informal work recovered.' },
  { date: 'Aug 2025', text: 'Exports reached US$264.7 billion in 2024, a US$31.0 billion surplus.' },
  { date: 'Jul 2025', text: 'Stunting among under-fives fell to 19.8% in the 2024 nutrition survey.' },
];
