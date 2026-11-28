# statline — national-statistics-site

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg?ref=NVRADX)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?ref=NVRADX&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/tanglangbc/national-statistics-site/rank.svg?ref=NVRADX)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?ref=NVRADX&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/tanglangbc/national-statistics-site/reward.svg?ref=NVRADX)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?ref=NVRADX&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

**Statline** — a national statistics site for China, with the United States as a comparison page. Fifteen indicators (GDP, GDP per capita, population, urbanization, unemployment, CPI inflation, incomes, trade, grain) with hand-drawn SVG charts, data tables, and the publishing statistical office named beside every figure.

## What it does

- **A dashboard per country** — headline cards for every indicator, with the value, the change, a sparkline, and the source.
- **A page per indicator** — a full line chart (2015–2024), a data table, what the indicator measures, and the exact release it comes from.
- **China vs the United States** — six headline indicators side by side with paired bar charts, in 2024.
- **Search, category filter and sort that work** — try “inflation” or “jobs”; filter by Economy, People, Jobs & prices or Living standards.
- **Sources page** — every publisher and release behind every number, and what “verified” means here.
- **Phone layout** — the same site, reflowed for a phone screen.

## How the numbers were checked

Every figure was read from the publisher that issued it and checked on 28–29 November 2026: China’s National Bureau of Statistics (Statistical Communiqué 2024, 28 Feb 2025), the U.S. Bureau of Economic Analysis (NIPA Table 1.1.5), the Bureau of Labor Statistics (CPI-U and unemployment, 2024 annual averages), the U.S. Census Bureau (Vintage 2024 estimates; ACS 2020–2024), the IMF and the World Bank. Nothing is estimated or modelled. Where only one year could be verified (goods trade, grain output, U.S. median household income), the page says so and draws no chart. The one calculated series — U.S. GDP per capita by year, BEA GDP divided by Census population — is labelled as calculated on its page.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

The site is static files under `app/` with no build step and no network request: every script, stylesheet and byte of content is a file under `app/`. Charts are hand-drawn SVG from the same numbers shown in the tables.
