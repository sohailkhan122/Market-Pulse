# Market Pulse

Next.js landing page for **EUR/USD**, **gold**, **USD/JPY** and **EUR/JPY**, plus a US dollar/gold macro dashboard.

## Run

```bash
cd market-pulse
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## What it does

- Live FX and gold prices (Yahoo Finance chart endpoint, polled every 20s). When a price changes, the landing cards flash and update.
- Nine-item USD/gold outlook: CPI/core CPI, PCE, payrolls/unemployment, average hourly earnings, GDP/consumption, ISM PMI, 2-year yield, 10-year nominal and real yields, policy-rate path.
- Short definitions (CPI, inflation, NFP, etc.) and the next official release date for each.
- Separate “what moves this” panels for euro, gold, yen and euro-yen.
- Primary-source links (BEA, BLS, Census, Eurostat, ONS, World Bank, IMF).

Macro series come from the BLS public API and FRED public CSV files. No API key is required for the default path. Update the dashboard after major releases rather than watching every statistic.
