export const DEFINITIONS = [
  {
    term: "Inflation",
    short:
      "Prices rising over time, so each dollar (or euro/yen) buys less. Central banks hike rates to slow it and cut rates when it is low.",
    howItMoves:
      "Higher-than-expected inflation usually lifts the USD and real yields and weighs on gold and EUR. Lower inflation does the reverse.",
    when: "Measured monthly (CPI, HICP, PCE) and confirmed in quarterly GDP deflators.",
  },
  {
    term: "CPI",
    short:
      "Consumer Price Index — the shopper's basket: rent, food, energy, goods, services. Headline includes food and energy; core strips them out.",
    howItMoves:
      "Core CPI is the market's first read on sticky inflation. High core CPI → fewer Fed cuts → stronger USD, weaker gold.",
    when: "BLS, usually around the 10th–14th of the month at 8:30 a.m. ET, covering the previous month.",
  },
  {
    term: "Core CPI",
    short:
      "CPI excluding food and energy. Food and energy jump around; core is the trend the Fed cares about for policy.",
    howItMoves: "A 0.1 percentage-point surprise in core month-on-month is enough to reprice 2-year yields.",
    when: "Same release as headline CPI.",
  },
  {
    term: "PCE inflation",
    short:
      "Personal Consumption Expenditures price index. The Fed's official target. It weights spending as people actually switch products, so it often runs a bit below CPI.",
    howItMoves:
      "Core PCE surprises matter more for the FOMC statement than CPI does, even though CPI hits first and moves markets more on the day.",
    when: "BEA Personal Income and Outlays, typically late month, often the same morning as a GDP estimate.",
  },
  {
    term: "PPI",
    short:
      "Producer Price Index — prices at the factory/wholesale gate. A leading hint for goods CPI, not a complete picture of services inflation.",
    howItMoves: "High PPI can front-run a high CPI. Low PPI eases goods-inflation fears.",
    when: "BLS, usually a day or two after CPI, 8:30 a.m. ET.",
  },
  {
    term: "NFP / Payrolls",
    short:
      "Nonfarm payrolls: net jobs added outside farming. Released with unemployment and average hourly earnings in the Employment Situation report.",
    howItMoves:
      "Typically the largest 15-minute mover of EUR/USD, USD/JPY and gold. Strong jobs → higher-for-longer Fed → USD up, gold down.",
    when: "First Friday of most months, 8:30 a.m. ET. Next: 8 Jan 2027 (December 2026 data).",
  },
  {
    term: "Unemployment rate",
    short:
      "Share of the labour force that is jobless and looking. A rising rate with falling payrolls is a clear slowdown signal.",
    howItMoves: "A jump in unemployment raises cut odds and usually weakens USD / supports gold.",
    when: "Same report as NFP.",
  },
  {
    term: "Average hourly earnings",
    short:
      "Wage growth. Fast wages keep services inflation sticky; slow wages open the door to rate cuts.",
    howItMoves: "Markets often fade a strong NFP if wages are soft, and vice versa.",
    when: "Same report as NFP.",
  },
  {
    term: "GDP",
    short:
      "Gross Domestic Product — the size of the economy. Watch real GDP growth and the consumption (PCE) component for a USD/gold outlook.",
    howItMoves:
      "Strong GDP supports the dollar if the Fed can stay tight. Weak GDP with high inflation is stagflation — messy for both USD and gold.",
    when: "BEA three times a quarter: advance, second, third estimate. Often paired with monthly PCE.",
  },
  {
    term: "PMI (ISM / S&P Global)",
    short:
      "Purchasing Managers' Index. Survey of factories or services. 50 is the line between expansion and contraction.",
    howItMoves: "A sharp drop below 50 pulls yields down and can lift gold. A rebound supports USD.",
    when: "ISM manufacturing: first business day, 10:00 a.m. ET. ISM services: third business day. S&P flash PMIs around the 21st–24th.",
  },
  {
    term: "2-year Treasury yield",
    short:
      "The market's near-term Fed path. It moves more on CPI/NFP/FOMC than the 10-year does.",
    howItMoves: "Rising 2-year = tighter policy priced in = stronger USD, weaker gold.",
    when: "Trades every market day. Jumps at 8:30 a.m. ET on major US releases.",
  },
  {
    term: "10-year nominal vs real yield",
    short:
      "Nominal 10-year is the quoted Treasury yield. Real yield is that yield minus expected inflation (TIPS / DFII10). Gold tracks real yields more than nominal yields.",
    howItMoves: "Higher real yields raise the opportunity cost of holding gold. Falling real yields are gold-positive.",
    when: "Daily market prices. Repriced hard on inflation and FOMC days.",
  },
  {
    term: "Policy-rate path",
    short:
      "Where markets think the Fed (or ECB/BoJ) will set rates over the next 12–18 months. Read from fed-funds futures, 2-year yields, and the FOMC dot plot (four times a year).",
    howItMoves: "A more-cuts path weakens USD and supports gold. A higher-for-longer path does the opposite.",
    when: "Continuously in futures. Officially updated at FOMC, especially SEP meetings (Mar, Jun, Sep, Nov 2027).",
  },
  {
    term: "Retail sales",
    short:
      "Census Bureau measure of shop spending. A check on consumption between GDP prints.",
    howItMoves: "Strong sales support USD if they mean the Fed need not cut. Weak sales do the reverse.",
    when: "Mid-month, Census Bureau. Read month-on-month and revisions.",
  },
];

export const ASSET_DRIVERS = [
  {
    id: "eur",
    pair: "EUR / USD",
    title: "Euro",
    summary:
      "A rate-differential pair: Fed vs ECB. US data usually dominates because the dollar is on one side of most FX trades.",
    drivers: [
      {
        name: "US CPI, core CPI, PCE",
        effect: "High US inflation strengthens USD → EUR/USD falls. Low inflation lifts EUR/USD.",
      },
      {
        name: "NFP, unemployment, wages",
        effect: "Strong US jobs = fewer Fed cuts = dollar up, euro down. Weak jobs reverse it. Typically the biggest EUR/USD burst.",
      },
      {
        name: "FOMC vs ECB",
        effect: "Hawkish Fed or dovish ECB pushes EUR/USD down. Dovish Fed or hawkish ECB pushes it up.",
      },
      {
        name: "Euro-area HICP and GDP / PMIs",
        effect: "High euro inflation or strong euro activity supports EUR, especially into an ECB meeting.",
      },
      {
        name: "Risk mood",
        effect: "In a global scare the dollar often wins even if US data is weak (safe-haven bid).",
      },
    ],
    read: "Open the BLS/BEA/Eurostat release, compare to consensus, then check 2-year US vs German yields.",
  },
  {
    id: "gold",
    pair: "XAU / USD",
    title: "Gold",
    summary:
      "Gold is priced in dollars and competes with real yields. It is not a simple inflation hedge on the print — it is a real-rate and dollar story, plus geopolitics.",
    drivers: [
      {
        name: "US real yields (10-year TIPS)",
        effect: "Rising real yields make gold more expensive to hold → price down. Falling real yields → gold up.",
      },
      {
        name: "Fed path / 2-year yield",
        effect: "High CPI or hawkish FOMC lifts yields and usually knocks gold. Dovish repricing lifts gold.",
      },
      {
        name: "US dollar (DXY)",
        effect: "A stronger dollar makes gold costlier for non-US buyers. Gold and DXY often move opposite.",
      },
      {
        name: "NFP and CPI surprises",
        effect: "Historically among the largest 15-minute gold ranges. Direction follows the rate surprise, not the raw number.",
      },
      {
        name: "Central-bank buying, geopolitics, ETF flows",
        effect: "Can overpower a single data print. Use them as overlay, not as the daily driver.",
      },
    ],
    read: "After a US release, check 2-year, 10-year real yield, and DXY before calling the gold move 'done'.",
  },
  {
    id: "jpy",
    pair: "USD / JPY",
    title: "Japanese yen",
    summary:
      "USD/JPY is a carry pair: US yields minus Japanese yields. US data moves it most days; BoJ meetings and Tokyo inflation move it on Japan days.",
    drivers: [
      {
        name: "US yields (especially 2-year and 10-year)",
        effect: "Higher US yields → USD/JPY up (yen weaker). Lower US yields → yen stronger.",
      },
      {
        name: "NFP and US CPI",
        effect: "USD/JPY often has the largest pip range of the majors on these prints.",
      },
      {
        name: "Bank of Japan policy",
        effect: "Hike / hawkish Outlook Report strengthens JPY (USD/JPY down). Dovish hold keeps the carry trade alive.",
      },
      {
        name: "Japan CPI / Tokyo CPI and wage talks",
        effect: "High Japan inflation raises odds the BoJ tightens, supporting JPY.",
      },
      {
        name: "Risk-off / intervention talk",
        effect: "Yen is a classic funding currency. Sharp risk-off or MOF intervention can reverse USD/JPY fast.",
      },
    ],
    read: "Map the move to US 10-year first. If yields did not move, look at BoJ headlines.",
  },
  {
    id: "jpe",
    pair: "EUR / JPY",
    title: "Euro–yen (JPE)",
    summary:
      "EUR/JPY is euro strength minus yen strength. It rises when Europe looks firmer than Japan or when global risk appetite is on (carry).",
    drivers: [
      {
        name: "ECB vs BoJ rate gap",
        effect: "Hawkish ECB + patient BoJ lifts EUR/JPY. The opposite compresses it.",
      },
      {
        name: "Euro-area HICP, GDP, PMIs",
        effect: "Strong euro data supports the euro leg even if USD is quiet.",
      },
      {
        name: "Global risk appetite",
        effect: "EUR/JPY is a risk barometer. Risk-on → higher; risk-off → lower as yen is bought back.",
      },
      {
        name: "US data (indirect)",
        effect: "A US shock that dumps global yields can strengthen JPY more than EUR, so EUR/JPY falls.",
      },
    ],
    read: "Split the move: did EUR/USD change, did USD/JPY change, or both? That tells you which central bank the market is trading.",
  },
];

export const PRIMARY_SOURCES = [
  {
    region: "United States — GDP and PCE inflation",
    agency: "Bureau of Economic Analysis",
    url: "https://www.bea.gov/",
    how: "Open the release, inspect headline and component tables, compare quarterly or monthly changes, note revisions.",
  },
  {
    region: "United States — CPI, PPI and employment",
    agency: "Bureau of Labor Statistics",
    url: "https://www.bls.gov/",
    how: "Use the release tables and technical notes. Distinguish seasonally adjusted from unadjusted values.",
  },
  {
    region: "United States — retail sales and other Census data",
    agency: "US Census Bureau",
    url: "https://www.census.gov/",
    how: "Check month-on-month changes, category breakdowns and revisions.",
  },
  {
    region: "Euro area — inflation and activity",
    agency: "Eurostat",
    url: "https://ec.europa.eu/eurostat",
    how: "Use euro-area aggregates and country breakdowns. Check the release calendar and methodology.",
  },
  {
    region: "United Kingdom — inflation, labour and GDP",
    agency: "Office for National Statistics",
    url: "https://www.ons.gov.uk/",
    how: "Use the latest statistical bulletin and data tables.",
  },
  {
    region: "Global comparisons",
    agency: "World Bank and IMF",
    url: "https://data.worldbank.org/",
    extra: "https://www.imf.org/en/Data",
    how: "Useful for cross-country comparisons and longer-term context, not for the next CPI print.",
  },
];
