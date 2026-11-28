// Statline data — every figure verified 28–29 Nov 2026 against the source named
// on its indicator. No figure here is estimated, modelled or invented: where a
// series could not be verified it is left out and the page says so.
//
// Sources (full list on the Sources page):
//   NBS  = National Bureau of Statistics of China, Statistical Communiqué 2024 (28 Feb 2025)
//   BEA  = U.S. Bureau of Economic Analysis, NIPA Table 1.1.5 (latest vintage, via ERP 2026)
//   BLS  = U.S. Bureau of Labor Statistics, CPI-U and unemployment annual averages 2024
//   CENSUS = U.S. Census Bureau, Vintage 2024 population estimates (1 Jul 2024) & ACS 2020–2024
//   FRED/IMF = FRED series NGDPXDCCNA (IMF nominal GDP, China) — final-verified NBS figures
//   OECD = OECD CPI growth series for China (FRED CPALTT01CNA659N)
//   WB   = World Bank, World Development Indicators

export const COUNTRIES = {
  cn: {
    code: 'cn',
    name: 'China',
    blurb: 'The world’s second-largest economy, 1.41 billion people, and the fastest-growing major economy of 2024 — every figure below from China’s National Bureau of Statistics.',
    asOf: 'Full-year 2024, published 28 Feb 2025',
    latest: {
      title: 'Latest: Q3 2025',
      text: 'GDP grew 4.8% year on year in Q3 2025 and 5.2% over the first nine months of 2025.',
      source: 'National Bureau of Statistics of China, 20 Oct 2025',
    },
  },
  us: {
    code: 'us',
    name: 'United States',
    blurb: 'The world’s largest economy, 340 million people — shown here as a comparison page so China’s figures can be read against a second country.',
    asOf: 'Full-year 2024',
    latest: {
      title: 'Latest: 2024 in full',
      text: 'Real GDP grew 2.8% in 2024; consumer prices rose 2.9% over the year.',
      source: 'U.S. Bureau of Economic Analysis / Bureau of Labor Statistics',
    },
  },
};

export const CATEGORIES = [
  { id: 'economy', label: 'Economy' },
  { id: 'people', label: 'People' },
  { id: 'jobs', label: 'Jobs & prices' },
  { id: 'living', label: 'Living standards' },
];

// value: headline display. change: short change label (or null). series: [{year, value}]
// or null when only one verified observation exists. seriesNote explains a series'
// basis where it is not the headline source (e.g. calculated, or a different vintage).
export const INDICATORS = [
  // ---- China ----
  {
    id: 'gdp', country: 'cn', category: 'economy', name: 'Gross domestic product',
    short: 'GDP', unit: '¥ trillion', value: '¥134.91 tn', change: '+5.0% real growth',
    asOf: '2024', source: 'National Bureau of Statistics of China',
    sourceDetail: 'Statistical Communiqué on 2024 National Economic and Social Development, 28 Feb 2025. Preliminary GDP ¥134,908.4bn; final verification (26 Dec 2025) ¥134,806.6bn, growth unchanged at 5.0%.',
    blurb: 'The total value of goods and services produced in a year — China passed ¥130 trillion for the first time in 2024.',
    definition: 'GDP at current prices, production-based accounting. Growth is at constant prices.',
    seriesUnit: '¥ bn', seriesNote: 'Nominal GDP, FRED series NGDPXDCCNA (IMF, from final-verified NBS figures).',
    series: [[2015, 70251], [2016, 76119], [2017, 84738], [2018, 93601], [2019, 100587], [2020, 103487], [2021, 117382], [2022, 123403], [2023, 129427], [2024, 134807]].map(([year, value]) => ({ year, value })),
    keywords: 'gdp economy output growth trillion yuan',
  },
  {
    id: 'gdp-pc', country: 'cn', category: 'economy', name: 'GDP per capita',
    short: 'GDP per person', unit: '¥', value: '¥95,749', change: '+5.1% on 2023',
    asOf: '2024', source: 'National Bureau of Statistics of China',
    sourceDetail: 'Statistical Communiqué 2024, 28 Feb 2025 (per-capita GDP table, preliminary basis).',
    blurb: 'GDP divided by population — the average economic output per person, on the way to ¥100,000.',
    definition: 'GDP at current prices divided by mid-year population, as published by the NBS.',
    seriesUnit: '¥', seriesNote: 'NBS per-capita GDP series, 2015–2024.',
    series: [[2015, 50912], [2016, 54849], [2017, 60691], [2018, 66726], [2019, 71453], [2020, 73338], [2021, 83111], [2022, 87385], [2023, 91746], [2024, 95749]].map(([year, value]) => ({ year, value })),
    keywords: 'gdp per capita income person',
  },
  {
    id: 'population', country: 'cn', category: 'people', name: 'Population',
    short: 'Population', unit: 'million', value: '1,408.28 m', change: '−1.39 m on 2023',
    asOf: 'End of 2024', source: 'National Bureau of Statistics of China',
    sourceDetail: 'Statistical Communiqué 2024, 28 Feb 2025. Births 9.54m (6.77‰), deaths 10.93m (7.76‰) — the third straight annual fall.',
    blurb: 'China’s population fell for a third consecutive year in 2024, as deaths outnumbered births by 1.39 million.',
    definition: 'Total resident population at year-end, excluding Hong Kong, Macao and Taiwan.',
    seriesUnit: 'million', seriesNote: 'NBS year-end resident population.',
    series: [[2015, 1383.26], [2016, 1392.32], [2017, 1400.11], [2018, 1405.41], [2019, 1410.08], [2020, 1412.12], [2021, 1412.60], [2022, 1411.75], [2023, 1409.67], [2024, 1408.28]].map(([year, value]) => ({ year, value })),
    keywords: 'population people births deaths decline',
  },
  {
    id: 'urbanization', country: 'cn', category: 'people', name: 'Urbanization rate',
    short: 'Urban share', unit: '%', value: '67.00%', change: '+0.84 pp on 2023',
    asOf: 'End of 2024', source: 'National Bureau of Statistics of China',
    sourceDetail: 'Statistical Communiqué 2024, 28 Feb 2025. Urban permanent residents 943.50m; rural 464.78m.',
    blurb: 'Two in three Chinese residents now live in cities and towns — up from under one in five in 1980.',
    definition: 'Urban permanent residents as a share of total population at year-end.',
    seriesUnit: '%', seriesNote: 'NBS urbanization rate of the permanent population.',
    series: [[2015, 56.10], [2016, 57.35], [2017, 58.52], [2018, 59.58], [2019, 60.60], [2020, 63.89], [2021, 64.72], [2022, 65.22], [2023, 66.16], [2024, 67.00]].map(([year, value]) => ({ year, value })),
    keywords: 'urbanization urban cities rural',
  },
  {
    id: 'unemployment', country: 'cn', category: 'jobs', name: 'Surveyed urban unemployment rate',
    short: 'Unemployment', unit: '%', value: '5.1%', change: '−0.1 pp on 2023',
    asOf: '2024 average', source: 'National Bureau of Statistics of China',
    sourceDetail: 'Statistical Communiqué 2024 / NBS press conference, 17 Jan 2025. 12.56 million new urban jobs were created in 2024.',
    blurb: 'The annual average of the monthly surveyed urban unemployment rate — steady, and a touch lower than 2023.',
    definition: 'Surveyed unemployment rate in urban areas, annual average of monthly surveys.',
    seriesUnit: '%', seriesNote: 'NBS annual average surveyed urban unemployment rate (series starts 2018).',
    series: [[2018, 4.9], [2019, 5.2], [2020, 5.6], [2021, 5.1], [2022, 5.6], [2023, 5.2], [2024, 5.1]].map(([year, value]) => ({ year, value })),
    keywords: 'unemployment jobs labour labor surveyed',
  },
  {
    id: 'cpi', country: 'cn', category: 'jobs', name: 'Consumer price inflation (CPI)',
    short: 'Inflation', unit: '%', value: '+0.2%', change: 'same as 2023',
    asOf: '2024', source: 'National Bureau of Statistics of China',
    sourceDetail: 'Statistical Communiqué 2024, 28 Feb 2025; series via OECD CPI growth (FRED CPALTT01CNA659N).',
    blurb: 'Prices barely moved in 2024 — the second straight year of 0.2% inflation, with producer prices still falling.',
    definition: 'Annual percentage change in the consumer price index, all items.',
    seriesUnit: '%', seriesNote: 'OECD CPI, annual growth rate, same period previous year.',
    series: [[2015, 1.4], [2016, 2.0], [2017, 1.6], [2018, 2.1], [2019, 2.9], [2020, 2.5], [2021, 0.9], [2022, 2.0], [2023, 0.2], [2024, 0.2]].map(([year, value]) => ({ year, value })),
    keywords: 'cpi inflation prices consumer',
  },
  {
    id: 'income', country: 'cn', category: 'living', name: 'Per capita disposable income',
    short: 'Disposable income', unit: '¥', value: '¥41,314', change: '+5.3% nominal',
    asOf: '2024', source: 'National Bureau of Statistics of China',
    sourceDetail: 'Statistical Communiqué 2024 / NBS income report, 17–18 Jan 2025. +5.1% after deducting price factors; median per capita disposable income ¥34,707.',
    blurb: 'What the average resident has to spend or save after taxes — up 5.1% in real terms, in line with GDP growth.',
    definition: 'Per capita disposable income of residents, nominal yuan per year.',
    seriesUnit: '¥', seriesNote: 'NBS per capita disposable income series.',
    series: [[2015, 21966], [2016, 23821], [2017, 25974], [2018, 28228], [2019, 30733], [2020, 32189], [2021, 35128], [2022, 36883], [2023, 39218], [2024, 41314]].map(([year, value]) => ({ year, value })),
    keywords: 'income disposable wages living standards',
  },
  {
    id: 'trade', country: 'cn', category: 'economy', name: 'Goods trade (imports + exports)',
    short: 'Goods trade', unit: '¥ trillion', value: '¥43.8 tn', change: 'record high',
    asOf: '2024', source: 'National Bureau of Statistics of China',
    sourceDetail: 'NBS press conference readout, 17 Jan 2025 (Xinhua / NBS). Total goods imports and exports set a new historical high.',
    blurb: 'The total value of goods traded across China’s borders in 2024 — a record high.',
    definition: 'Total imports plus exports of goods, current prices, yuan.',
    seriesUnit: '¥ tn', seriesNote: 'Only the 2024 total was verified for this build, so no chart is drawn — a single observation, not a series.',
    series: null,
    keywords: 'trade exports imports goods',
  },
  {
    id: 'grain', country: 'cn', category: 'economy', name: 'Grain output',
    short: 'Grain', unit: 'million tonnes', value: '706.5 m t', change: '+1.6% on 2023',
    asOf: '2024', source: 'National Bureau of Statistics of China',
    sourceDetail: 'Statistical Communiqué 2024, 28 Feb 2025. Production of pork, beef, mutton and poultry 96.63m tonnes (+0.2%).',
    blurb: 'China’s grain harvest in 2024 — food security in one number.',
    definition: 'Total grain output, million tonnes.',
    seriesUnit: 'm t', seriesNote: 'Only the 2024 figure was verified for this build, so no chart is drawn — a single observation, not a series.',
    series: null,
    keywords: 'grain agriculture harvest food',
  },
  // ---- United States ----
  {
    id: 'gdp', country: 'us', category: 'economy', name: 'Gross domestic product',
    short: 'GDP', unit: '$ trillion', value: '$29.30 tn', change: '+2.8% real growth',
    asOf: '2024', source: 'U.S. Bureau of Economic Analysis',
    sourceDetail: 'NIPA Table 1.1.5 (latest vintage, via Economic Report of the President 2026, Table B-3): current-dollar GDP $29,298.0bn; real GDP +2.8% on 2023.',
    blurb: 'The world’s largest economy — current-dollar GDP reached $29.3 trillion in 2024.',
    definition: 'GDP at current prices (market prices), annual.',
    seriesUnit: '$ bn', seriesNote: 'BEA NIPA Table 1.1.5, current dollars, latest vintage.',
    series: [[2015, 18295], [2016, 18805], [2017, 19612], [2018, 20657], [2019, 21540], [2020, 21375], [2021, 23726], [2022, 26055], [2023, 27812], [2024, 29298]].map(([year, value]) => ({ year, value })),
    keywords: 'gdp economy output growth trillion dollars',
  },
  {
    id: 'gdp-pc', country: 'us', category: 'economy', name: 'GDP per capita',
    short: 'GDP per person', unit: '$', value: '$86,145', change: '2024',
    asOf: '2024', source: 'International Monetary Fund (via Destatis)',
    sourceDetail: 'IMF World Economic Outlook, GDP per capita current prices 2024: $86,145 — consistent with BEA GDP ($29,298bn) divided by the Census population (340.1m).',
    blurb: 'GDP per person — the highest of any large economy, roughly six times China’s $13,441 (World Bank).',
    definition: 'Current-dollar GDP divided by population.',
    seriesUnit: '$', seriesNote: 'Calculated from BEA current-dollar GDP and Census Bureau July-1 population estimates.',
    series: [[2015, 57044], [2016, 58241], [2017, 60367], [2018, 63227], [2019, 65620], [2020, 64466], [2021, 71456], [2022, 78052], [2023, 82576], [2024, 86145]].map(([year, value]) => ({ year, value })),
    keywords: 'gdp per capita income person',
  },
  {
    id: 'population', country: 'us', category: 'people', name: 'Population',
    short: 'Population', unit: 'million', value: '340.1 m', change: '+0.98% on 2023',
    asOf: '1 Jul 2024', source: 'U.S. Census Bureau',
    sourceDetail: 'Vintage 2024 National and State Population Estimates, Dec 2024: 340.1m on 1 Jul 2024, up from 336.8m — the fastest growth since 2000–01.',
    blurb: 'The U.S. population grew by 3.3 million in the year to July 2024, the biggest jump in over two decades.',
    definition: 'Resident population estimate at 1 July.',
    seriesUnit: 'million', seriesNote: 'U.S. Census Bureau, Vintage 2024 population estimates (1 July each year).',
    series: [[2015, 320.7], [2016, 322.9], [2017, 325.0], [2018, 326.8], [2019, 328.3], [2020, 331.5], [2021, 332.1], [2022, 334.0], [2023, 336.8], [2024, 340.1]].map(([year, value]) => ({ year, value })),
    keywords: 'population people census',
  },
  {
    id: 'unemployment', country: 'us', category: 'jobs', name: 'Unemployment rate',
    short: 'Unemployment', unit: '%', value: '4.0%', change: '2024 annual average',
    asOf: '2024 average', source: 'U.S. Bureau of Labor Statistics',
    sourceDetail: 'BLS annual average unemployment rate 2024: 4.0% (World Bank series SL.UEM.TOTL.ZS: 4.02%).',
    blurb: 'The share of the labour force without work — 4.0% on the year, up from 3.6% in 2023 as more people rejoined the workforce.',
    definition: 'Unemployed as a share of the civilian labour force, annual average.',
    seriesUnit: '%', seriesNote: 'BLS annual average unemployment rate.',
    series: [[2015, 5.3], [2016, 4.9], [2017, 4.4], [2018, 3.9], [2019, 3.7], [2020, 8.1], [2021, 5.4], [2022, 3.6], [2023, 3.6], [2024, 4.0]].map(([year, value]) => ({ year, value })),
    keywords: 'unemployment jobs labour labor',
  },
  {
    id: 'cpi', country: 'us', category: 'jobs', name: 'Consumer price inflation (CPI)',
    short: 'Inflation', unit: '%', value: '+2.9%', change: '2024 annual average',
    asOf: '2024', source: 'U.S. Bureau of Labor Statistics',
    sourceDetail: 'BLS CPI-U, 12-month average change 2024: 2.9% (World Bank FP.CPI.TOTL.ZG: 2.95%).',
    blurb: 'Consumer prices rose 2.9% on average in 2024 — cooler than 2023’s 4.1%, still above the Federal Reserve’s 2% target.',
    definition: 'Annual average percentage change in the Consumer Price Index for All Urban Consumers (CPI-U).',
    seriesUnit: '%', seriesNote: 'BLS CPI-U annual average change.',
    series: [[2015, 0.1], [2016, 1.3], [2017, 2.1], [2018, 2.4], [2019, 1.8], [2020, 1.2], [2021, 4.7], [2022, 8.0], [2023, 4.1], [2024, 2.9]].map(([year, value]) => ({ year, value })),
    keywords: 'cpi inflation prices consumer',
  },
  {
    id: 'income', country: 'us', category: 'living', name: 'Median household income',
    short: 'Household income', unit: '$', value: '$80,734', change: '2020–2024, 2024 dollars',
    asOf: '2020–2024', source: 'U.S. Census Bureau',
    sourceDetail: 'American Community Survey 2020–2024 (QuickFacts): median household income $80,734 in 2024 dollars; per capita income $44,673.',
    blurb: 'The middle American household’s income — the point where half of households earn more and half earn less.',
    definition: 'Median household income, five-year ACS estimate, in 2024 dollars.',
    seriesUnit: '$', seriesNote: 'Only the 2020–2024 ACS figure was verified for this build, so no chart is drawn — a single observation, not a series.',
    series: null,
    keywords: 'income household median wages living standards',
  },
];

// Head-to-head rows: each value is a display string; barMax is the scale max in
// the row's own units (bars are drawn per row, so units never mix across rows).
export const COMPARE_ROWS = [
  { id: 'gdp', label: 'GDP', cn: '$18.74 tn', us: '$29.30 tn', cnV: 18.74, usV: 29.30, unit: '$ tn', decimals: 2, note: 'Current US dollars, 2024. China: World Bank WDI; U.S.: BEA NIPA 1.1.5.' },
  { id: 'gdp-pc', label: 'GDP per capita', cn: '$13,441', us: '$86,145', cnV: 13441, usV: 86145, unit: '$', note: 'Current US dollars, 2024. China: World Bank; U.S.: IMF.' },
  { id: 'population', label: 'Population', cn: '1,408.28 m', us: '340.1 m', cnV: 1408.28, usV: 340.1, unit: 'm people', decimals: 2, note: 'China: NBS, end-2024. U.S.: Census Bureau, 1 Jul 2024.' },
  { id: 'unemployment', label: 'Unemployment rate', cn: '5.1%', us: '4.0%', cnV: 5.1, usV: 4.0, unit: '%', decimals: 1, note: 'Annual averages, 2024. China: NBS surveyed urban rate; U.S.: BLS.' },
  { id: 'cpi', label: 'CPI inflation', cn: '+0.2%', us: '+2.9%', cnV: 0.2, usV: 2.9, unit: '%', decimals: 1, note: 'Annual change, 2024. China: NBS/OECD; U.S.: BLS CPI-U.' },
  { id: 'growth', label: 'Real GDP growth', cn: '+5.0%', us: '+2.8%', cnV: 5.0, usV: 2.8, unit: '%', decimals: 1, note: 'Real GDP growth, 2024. China: NBS; U.S.: BEA.' },
];

export const SOURCES = [
  { publisher: 'National Bureau of Statistics of China', release: 'Statistical Communiqué on the 2024 National Economic and Social Development', date: '28 Feb 2025', covers: 'China GDP, GDP per capita, population, urbanization, unemployment, CPI, disposable income, grain output.' },
  { publisher: 'National Bureau of Statistics of China', release: 'Final Verification of GDP in 2024', date: '26 Dec 2025', covers: 'Revised 2024 GDP: ¥134,806.6bn, growth unchanged at 5.0%.' },
  { publisher: 'National Bureau of Statistics of China', release: 'GDP, first three quarters of 2025', date: '20 Oct 2025', covers: 'Q3 2025 growth 4.8% y/y; Jan–Sep 2025 growth 5.2%.' },
  { publisher: 'National Bureau of Statistics of China', release: 'Annual data, via FRED / IMF', date: 'Series to 2024', covers: 'China nominal GDP series (NGDPXDCCNA) and population series used for the charts.' },
  { publisher: 'OECD, via FRED', release: 'Consumer Price Index: Total for China (CPALTT01CNA659N)', date: 'Series to 2024', covers: 'China CPI annual growth series, 2015–2024.' },
  { publisher: 'U.S. Bureau of Economic Analysis', release: 'NIPA Table 1.1.5, Gross Domestic Product (latest vintage)', date: '2024 annual', covers: 'U.S. nominal GDP $29,298.0bn and real growth 2.8% in 2024.' },
  { publisher: 'U.S. Bureau of Labor Statistics', release: 'CPI-U annual average & unemployment annual average', date: '2024', covers: 'U.S. inflation 2.9% and unemployment 4.0% in 2024, with 2015–2024 series.' },
  { publisher: 'U.S. Census Bureau', release: 'Vintage 2024 National Population Estimates; ACS 2020–2024', date: 'Dec 2024', covers: 'U.S. population 340.1m (1 Jul 2024) and median household income $80,734.' },
  { publisher: 'World Bank', release: 'World Development Indicators', date: '2024', covers: 'China GDP in current US dollars ($18.74tn) and GDP per capita ($13,441).' },
  { publisher: 'International Monetary Fund', release: 'World Economic Outlook (via Destatis)', date: '2024', covers: 'U.S. GDP per capita $86,145.' },
];

export function indicatorsFor(country) {
  return INDICATORS.filter((d) => d.country === country);
}

export function findIndicator(country, id) {
  return INDICATORS.find((d) => d.country === country && d.id === id) ?? null;
}
