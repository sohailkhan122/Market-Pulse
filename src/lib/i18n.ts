export type Lang = "en" | "roman";

export const UI = {
  en: {
    kicker: "USD · Gold outlook desk",
    title: "Euro, gold, yen — live, with the data that actually moves them",
    intro:
      "Four separate market boards, a US macro dashboard for a dollar/gold view, short definitions, and the next official release dates. Prices refresh about every 2 seconds. Macro percentages refresh every minute so the landing page stays in sync when releases update.",
    prices: "Prices",
    macro: "Macro",
    waiting: "waiting",
    navMarkets: "Live markets",
    navOutlook: "USD / gold dashboard",
    navWhy: "What moves each",
    navDefs: "Definitions",
    navCal: "Release dates",
    navSources: "Primary sources",
    liveMarkets: "Live markets",
    whatMoves: "What moves this",
    outlook: "US-dollar / gold outlook dashboard",
    outlookIntro:
      "Nine series only. Update them after CPI, PCE, NFP, GDP, ISM and FOMC — not after every minor statistic.",
    latestPeriod: "Latest period",
    nextChange: "Next change",
    pending: "pending",
    whyTitle: "What moves each market",
    defsTitle: "Short definitions — and when they change",
    whenUpdates: "When it updates",
    calTitle: "Upcoming release dates",
    calIntro:
      "Official agency schedules. Today is 14 Dec 2026 — CPI and NFP for November are already out. The next high-impact cluster is PPI (15 Dec), ECB (17 Dec), BoJ (18 Dec), then PCE/GDP (23 Dec).",
    colDate: "Date",
    colRelease: "Release",
    colCovers: "Covers",
    colWhy: "Why it matters",
    colHits: "Hits",
    sourcesTitle: "Primary sources — how to read them",
    toggleOn: "Roman Urdu",
    toggleOff: "English",
    toggleHint: "Samajhne wala text",
    day: "Day",
    prev: "Prev",
    w52: "52w",
    implied: "implied",
  },
  roman: {
    kicker: "USD · Gold outlook desk",
    title: "Euro, gold, yen — live prices, aur woh data jo inhe actually move karta hai",
    intro:
      "Char alag market boards, dollar/gold ke liye US macro dashboard, short definitions, aur agli official release dates. Prices roughly har 2 second refresh hoti hain. Macro percentages har 1 minute refresh hoti hain taake jab data update ho to landing page bhi update ho jaye.",
    prices: "Prices",
    macro: "Macro",
    waiting: "wait",
    navMarkets: "Live markets",
    navOutlook: "USD / gold dashboard",
    navWhy: "Kis se kya hota hai",
    navDefs: "Definitions",
    navCal: "Release dates",
    navSources: "Asli sources",
    liveMarkets: "Live markets",
    whatMoves: "Ye kis se move hota hai",
    outlook: "US-dollar / gold outlook dashboard",
    outlookIntro:
      "Sirf yeh 9 series. Inhe CPI, PCE, NFP, GDP, ISM aur FOMC ke baad update karo — har chhoti statistic pe nahi.",
    latestPeriod: "Latest period",
    nextChange: "Agli tabdeeli",
    pending: "pending",
    whyTitle: "Har market ko kya move karta hai",
    defsTitle: "Short definitions — aur kab change hoti hain",
    whenUpdates: "Kab update hoti hai",
    calTitle: "Aane wali release dates",
    calIntro:
      "Official agency schedules. Aaj 14 Dec 2026 hai — November ka CPI aur NFP nikal chuka. Agli bari cluster: PPI (15 Dec), ECB (17 Dec), BoJ (18 Dec), phir PCE/GDP (23 Dec).",
    colDate: "Date",
    colRelease: "Release",
    colCovers: "Kis month/quarter ka",
    colWhy: "Kyun zaroori hai",
    colHits: "Kis pe asar",
    sourcesTitle: "Asli sources — kaise parhna hai",
    toggleOn: "Roman Urdu",
    toggleOff: "English",
    toggleHint: "Samajhne wala text",
    day: "Aaj ka range",
    prev: "Pichla",
    w52: "52w",
    implied: "implied",
  },
} as const;

export const MACRO_ROMAN: Record<
  string,
  { title: string; detail: string; nextUpdate: string; valueHints: Array<[string, string]> }
> = {
  cpi: {
    title: "1. CPI aur core CPI",
    detail:
      "Mahine-ba-mahine numbers upar value line mein hain. BLS ki seasonally adjusted tables parho. Bhara hua core print dollar aur real yields up karta hai, gold aksar girta hai.",
    nextUpdate: "13 Jan 2027, 8:30 a.m. ET — December 2026 CPI",
    valueHints: [
      ["Headline YoY", "Headline saalana"],
      ["Core YoY", "Core saalana"],
      ["MoM", "Mahana"],
    ],
  },
  pce: {
    title: "2. PCE inflation",
    detail:
      "Fed ka pasandeeda inflation gauge. Subah CPI market hilaata hai; FOMC statement mein PCE likha hota hai. Sirf ek print nahi — 2% target aur pichle 2 months se compare karo.",
    nextUpdate: "23 Dec 2026, 8:30 a.m. ET — November 2026 Personal Income and Outlays",
    valueHints: [
      ["Core PCE YoY", "Core PCE saalana"],
      ["PCE YoY", "PCE saalana"],
      ["MoM", "Mahana"],
    ],
  },
  jobs: {
    title: "3. Payrolls aur berrozgari",
    detail:
      "Employment Situation: naukriyan, unemployment, aur pichle 2 months ki revisions. Strong jobs = kam rate cuts. Agli official print 8 Jan 2027.",
    nextUpdate: "8 Jan 2027, 8:30 a.m. ET — December 2026 Employment Situation",
    valueHints: [
      ["Payrolls Δ", "Naukriyan Δ"],
      ["U-rate", "Berrozgari"],
    ],
  },
  ahe: {
    title: "4. Average hourly earnings (wages)",
    detail:
      "Wage ki speed. Tez wages services CPI ko chipkaya rakhti hain. Agar NFP strong ho lekin wages kam hui hon, market aksar NFP ko fade kar deta hai.",
    nextUpdate: "NFP wali hi subah — 8 Jan 2027",
    valueHints: [
      ["YoY", "saalana"],
      ["MoM", "mahana"],
    ],
  },
  gdp: {
    title: "5. GDP aur consumption",
    detail:
      "Asli personal consumption GDP prints ke darmiyan spending ka trend hai. Strong consumption Fed ko tight rehne deta hai; rukawat cut odds barhati hai.",
    nextUpdate: "23 Dec 2026 — Q3 2026 GDP third estimate (PCE ke sath)",
    valueHints: [["Real GDP", "Asli GDP"]],
  },
  pmi: {
    title: "6. ISM / PMI",
    detail:
      "50 = expansion. ISM manufacturing: pehla business day. ISM services: teesra business day. Agli manufacturing: 5 Jan 2027. Har hour poll mat karo — release ke baad update karo.",
    nextUpdate: "5 Jan 2027 10:00 ET manufacturing · 7 Jan 2027 10:00 ET services",
    valueHints: [
      ["ISM Manufacturing", "ISM factory PMI"],
      ["ISM calendar live; wait for the print", "ISM calendar live hai; print ka intezar"],
    ],
  },
  y2: {
    title: "7. 2-saal Treasury yield",
    detail:
      "Market ka near-term Fed path. CPI, NFP aur FOMC par 10-year se zyada jump karta hai.",
    nextUpdate: "Market hours; bari US release par 8:30 a.m. ET pe reprice",
    valueHints: [["See live rates strip", "Upar live rates dekho"]],
  },
  y10: {
    title: "8. 10-saal nominal aur real yields",
    detail:
      "Gold nominal 10-year se zyada real (TIPS) 10-year ko follow karta hai. Real yields up = gold ke liye negative.",
    nextUpdate: "Daily close; inflation aur FOMC dinon par bari jump",
    valueHints: [
      ["Nominal", "Nominal"],
      ["Real", "Asli (real)"],
    ],
  },
  path: {
    title: "9. Policy-rate ka expected path",
    detail:
      "Har Fed-speak headline scrape mat karo. FOMC (agli decision 27 Jan 2027) aur CPI/NFP/PCE ke baad update karo. Dot plot meetings: Mar, Jun, Sep, Nov 2027. Front fed-funds futures live rates strip par hain.",
    nextUpdate: "27 Jan 2027 FOMC · 17 Mar 2027 FOMC + SEP",
    valueHints: [
      [
        "Read 2-year yield + fed-funds futures + next FOMC",
        "2-saal yield + fed-funds futures + agli FOMC dekho",
      ],
    ],
  },
};

export const DEFINITIONS_ROMAN = [
  {
    term: "Inflation",
    short:
      "Waqt ke sath prices barhna, is liye har dollar (ya euro/yen) kam cheez khareedta hai. Central banks ise slow karne ke liye rates barhati hain, kam hone par cuts karti hain.",
    howItMoves:
      "Expectation se zyada inflation aksar USD aur real yields up karti hai, gold aur EUR dabaati hai. Kam inflation ulta karti hai.",
    when: "Har mahine measure hoti hai (CPI, HICP, PCE), GDP deflator se quarterly confirm.",
  },
  {
    term: "CPI",
    short:
      "Consumer Price Index — shopper ki basket: kiraya, khana, energy, goods, services. Headline mein food/energy shamil; core unhe nikaal deti hai.",
    howItMoves:
      "Core CPI sticky inflation ka pehla market read hai. Bhara hua core CPI → kam Fed cuts → strong USD, kamzor gold.",
    when: "BLS, aksar 10–14 tarikh, 8:30 a.m. ET, pichle mahine ka data.",
  },
  {
    term: "Core CPI",
    short:
      "Food aur energy ke baghair CPI. Food/energy jump karte rehte hain; core woh trend hai jise Fed policy ke liye dekhti hai.",
    howItMoves: "Core mahine-ba-mahine mein 0.1 point ka surprise 2-saal yields ko reprice kar sakta hai.",
    when: "Headline CPI ke sath hi release.",
  },
  {
    term: "PCE inflation",
    short:
      "Personal Consumption Expenditures price index. Fed ka official target. Log jab sasta saman lete hain to weights badal jaate hain, is liye aksar CPI se thora neeche chalti hai.",
    howItMoves:
      "Core PCE surprise FOMC statement ke liye CPI se zyada matter karta hai, lekin din par CPI pehle aata hai aur market zyada hilaata hai.",
    when: "BEA Personal Income and Outlays, mahine ke end ke qareeb, aksar GDP estimate wali subah.",
  },
  {
    term: "PPI",
    short:
      "Producer Price Index — factory/wholesale prices. Goods CPI ka hint, services inflation ki poori tasveer nahi.",
    howItMoves: "Bhara hua PPI bhare hue CPI se pehle aa sakta hai. Kam hua PPI goods-inflation ka darr kam karta hai.",
    when: "BLS, aksar CPI ke 1–2 din baad, 8:30 a.m. ET.",
  },
  {
    term: "NFP / Payrolls",
    short:
      "Nonfarm payrolls: farming ke bahar net jobs. Unemployment aur average hourly earnings ke sath Employment Situation report mein aata hai.",
    howItMoves:
      "Aksar EUR/USD, USD/JPY aur gold ka sab se bara 15-minute move. Strong jobs → Fed tight → USD up, gold down.",
    when: "Aksar mahine ka pehla Friday, 8:30 a.m. ET. Agli: 8 Jan 2027 (December 2026 data).",
  },
  {
    term: "Unemployment rate",
    short:
      "Labour force ka hissa jo jobless hai aur dhoond raha hai. Payrolls girain aur yeh rate barhe to slowdown clear hota hai.",
    howItMoves: "Berrozgari jump cut odds barhati hai — aksar USD kamzor, gold support.",
    when: "NFP wali hi report.",
  },
  {
    term: "Average hourly earnings",
    short:
      "Wage growth. Tez wages services inflation sticky rakhti hain; slow wages rate cuts ka darwaza kholti hain.",
    howItMoves: "Market strong NFP ko fade kar sakta hai agar wages kam hui hon — aur ulta bhi.",
    when: "NFP wali hi report.",
  },
  {
    term: "GDP",
    short:
      "Gross Domestic Product — economy ka size. Dollar/gold outlook ke liye real GDP growth aur consumption (PCE) dekho.",
    howItMoves:
      "Strong GDP dollar support karta hai agar Fed tight reh sakti hai. Kamzor GDP + high inflation = stagflation, USD aur gold dono ke liye messy.",
    when: "BEA teen dafa quarter: advance, second, third. Aksar monthly PCE ke sath.",
  },
  {
    term: "PMI (ISM / S&P Global)",
    short:
      "Purchasing Managers' Index. Factory ya services ka survey. 50 expansion aur contraction ki line hai.",
    howItMoves: "50 se tez girna yields neeche kheenchta hai, gold up ho sakta hai. Rebound USD support karta hai.",
    when: "ISM manufacturing: pehla business day, 10:00 a.m. ET. ISM services: teesra. S&P flash PMI ~21–24 tarikh.",
  },
  {
    term: "2-year Treasury yield",
    short: "Market ka near-term Fed path. CPI/NFP/FOMC par 10-year se zyada hilta hai.",
    howItMoves: "2-saal yield up = tight policy priced = strong USD, kamzor gold.",
    when: "Har market din trade. Bari US release par 8:30 a.m. ET jump.",
  },
  {
    term: "10-year nominal vs real yield",
    short:
      "Nominal 10-year quoted Treasury yield hai. Real yield = yeh minus expected inflation (TIPS / DFII10). Gold real yields ko nominal se zyada follow karta hai.",
    howItMoves: "High real yields gold hold karna mehnga banaati hain. Girti real yields gold-positive.",
    when: "Daily market prices. Inflation aur FOMC dinon par hard reprice.",
  },
  {
    term: "Policy-rate path",
    short:
      "Market sochta hai agle 12–18 mahine Fed (ya ECB/BoJ) rates kahan rakhegi. Fed-funds futures, 2-saal yield, aur FOMC dot plot (saal mein 4 dafa) se parho.",
    howItMoves: "Zyada cuts ka path USD kamzor, gold strong. Higher-for-longer ulta.",
    when: "Futures mein continuously. Official update FOMC par, khas tor par SEP meetings (Mar, Jun, Sep, Nov 2027).",
  },
  {
    term: "Retail sales",
    short: "Census Bureau: shop spending. GDP prints ke darmiyan consumption ka check.",
    howItMoves: "Strong sales USD support agar matlab Fed ko cut ki zaroorat nahi. Kamzor sales ulta.",
    when: "Mahine ke beech, Census Bureau. Month-on-month aur revisions parho.",
  },
];

export const DRIVERS_ROMAN = [
  {
    id: "eur",
    pair: "EUR / USD",
    title: "Euro",
    summary:
      "Rate-differential pair: Fed vs ECB. US data aksar dominate karti hai kyun ke dollar zyadatar FX trades ki ek side hota hai.",
    drivers: [
      {
        name: "US CPI, core CPI, PCE",
        effect: "Bhara hua US inflation USD strong → EUR/USD girta hai. Kam hua inflation EUR/USD up.",
      },
      {
        name: "NFP, unemployment, wages",
        effect:
          "Strong US jobs = kam Fed cuts = dollar up, euro down. Kamzor jobs ulta. Aksar sab se bara EUR/USD burst.",
      },
      {
        name: "FOMC vs ECB",
        effect: "Hawkish Fed ya dovish ECB EUR/USD neeche. Dovish Fed ya hawkish ECB up.",
      },
      {
        name: "Euro-area HICP aur GDP / PMIs",
        effect: "Bhara hua euro inflation ya strong euro activity EUR support, khas ECB meeting se pehle.",
      },
      {
        name: "Risk mood",
        effect: "Global darr mein dollar aksar jeetta hai, chahe US data kamzor ho (safe-haven).",
      },
    ],
    read: "BLS/BEA/Eurostat release kholo, consensus se compare karo, phir 2-saal US vs German yields dekho.",
  },
  {
    id: "gold",
    pair: "XAU / USD",
    title: "Gold",
    summary:
      "Gold dollar mein price hota hai aur real yields se compete karta hai. Print par simple inflation hedge nahi — real-rate + dollar story, plus geopolitics.",
    drivers: [
      {
        name: "US real yields (10-saal TIPS)",
        effect: "Real yields up → gold hold karna mehnga → price down. Real yields down → gold up.",
      },
      {
        name: "Fed path / 2-saal yield",
        effect: "Bhara hua CPI ya hawkish FOMC yields up, gold aksar girta. Dovish repricing gold up.",
      },
      {
        name: "US dollar (DXY)",
        effect: "Strong dollar non-US buyers ke liye gold mehnga. Gold aur DXY aksar ulta chalte hain.",
      },
      {
        name: "NFP aur CPI surprises",
        effect: "History mein sab se baray 15-minute gold ranges. Direction surprise follow karti hai, raw number nahi.",
      },
      {
        name: "Central-bank buying, geopolitics, ETF flows",
        effect: "Ek data print ko override kar sakte hain. Overlay samjho, daily driver nahi.",
      },
    ],
    read: "US release ke baad pehle 2-saal, 10-saal real yield, aur DXY check karo — phir gold move 'done' mat kaho.",
  },
  {
    id: "jpy",
    pair: "USD / JPY",
    title: "Japanese yen",
    summary:
      "USD/JPY carry pair hai: US yields minus Japan yields. Aksar din US data move karti hai; BoJ meetings aur Tokyo CPI Japan walay din.",
    drivers: [
      {
        name: "US yields (khas 2-saal aur 10-saal)",
        effect: "High US yields → USD/JPY up (yen kamzor). Low US yields → yen strong.",
      },
      {
        name: "NFP aur US CPI",
        effect: "In prints par USD/JPY aksar majors mein sab se bara pip range rakhta hai.",
      },
      {
        name: "Bank of Japan policy",
        effect: "Hike / hawkish Outlook JPY strong (USD/JPY down). Dovish hold carry trade zinda rakhta hai.",
      },
      {
        name: "Japan CPI / Tokyo CPI aur wage talks",
        effect: "Bhara hua Japan inflation BoJ tight karne ke odds barhati hai, JPY support.",
      },
      {
        name: "Risk-off / intervention baat",
        effect: "Yen classic funding currency. Tez risk-off ya MOF intervention USD/JPY palat sakta hai.",
      },
    ],
    read: "Pehle move ko US 10-year se map karo. Agar yields nahi hili, BoJ headlines dekho.",
  },
  {
    id: "jpe",
    pair: "EUR / JPY",
    title: "Euro–yen (JPE)",
    summary:
      "EUR/JPY = euro ki taqat minus yen ki taqat. Europe Japan se mazboot dikhe ya global risk-on ho (carry) to yeh up jati hai.",
    drivers: [
      {
        name: "ECB vs BoJ rate gap",
        effect: "Hawkish ECB + patient BoJ EUR/JPY up. Ulta ho to pair compress.",
      },
      {
        name: "Euro-area HICP, GDP, PMIs",
        effect: "Strong euro data euro-leg support karta hai, chahe USD shant ho.",
      },
      {
        name: "Global risk appetite",
        effect: "EUR/JPY risk barometer. Risk-on → up; risk-off → neeche kyun ke yen wapas khareeda jata hai.",
      },
      {
        name: "US data (indirect)",
        effect: "Aisa US shock jo global yields gira de, JPY ko EUR se zyada strong kar sakta hai — EUR/JPY girti hai.",
      },
    ],
    read: "Move split karo: EUR/USD hila, USD/JPY hila, ya dono? Us se pata chalta hai kaunsi central bank trade ho rahi hai.",
  },
];

export const SOURCES_ROMAN: Record<string, { region: string; how: string }> = {
  "United States — GDP and PCE inflation": {
    region: "United States — GDP aur PCE inflation",
    how: "Release kholo, headline aur component tables dekho, quarterly/monthly change compare karo, revisions note karo.",
  },
  "United States — CPI, PPI and employment": {
    region: "United States — CPI, PPI aur employment",
    how: "Release tables aur technical notes use karo. Seasonally adjusted aur unadjusted values alag rakho.",
  },
  "United States — retail sales and other Census data": {
    region: "United States — retail sales aur baqi Census data",
    how: "Month-on-month changes, category breakdowns aur revisions check karo.",
  },
  "Euro area — inflation and activity": {
    region: "Euro area — inflation aur activity",
    how: "Euro-area aggregates aur country breakdowns use karo. Release calendar aur methodology check karo.",
  },
  "United Kingdom — inflation, labour and GDP": {
    region: "United Kingdom — inflation, labour aur GDP",
    how: "Latest statistical bulletin aur data tables use karo.",
  },
  "Global comparisons": {
    region: "Global muqabla",
    how: "Cross-country comparison aur lamba context ke liye faida — agli CPI print ke liye nahi.",
  },
};

export const CALENDAR_WHY_ROMAN: Record<string, string> = {
  "2026-12-15|US Producer Price Index":
    "Pipeline inflation. Bhara hua PPI aksar CPI/PCE expectations mein jaata hai aur dollar up karta hai.",
  "2026-12-16|Employer Costs for Employee Compensation":
    "Wage aur benefit costs. Sticky wages rate-cut odds kam rakhti hain.",
  "2026-12-17|US Import and Export Price Indexes":
    "Imported goods ki prices. Kamzor dollar ya mehngi imports baad mein CPI feed kar sakti hain.",
  "2026-12-17|ECB Governing Council":
    "Euro-area rates set. Hawkish ECB EUR support; dovish ECB EUR kamzor, gold up ho sakta hai.",
  "2026-12-18|Bank of Japan MPM":
    "USD/JPY aur EUR/JPY ka Japan-specific asal driver. Hike ya hawkish tone aksar JPY strong.",
  "2026-12-23|PCE inflation + Personal Income/Outlays":
    "Fed ka pasandeeda inflation gauge. Core PCE surprise poora dollar/gold/rate path reprice karta hai.",
  "2026-12-23|GDP (third estimate)":
    "Growth aur consumption revisions. Strong GDP USD support; kamzor GDP cut odds barhata hai.",
  "2027-01-05|ISM Manufacturing PMI":
    "Factory cycle. 50 se upar = expansion. Bari miss growth aur rate expectations hilaati hai.",
  "2027-01-06|Euro area HICP flash":
    "Euro-area headline inflation. Bhara hua HICP ECB pricing se EUR support; kam hua HICP ulta.",
  "2027-01-07|ISM Services PMI":
    "Services US economy ka zyada hissa. Yahan surprise aksar manufacturing se zyada yields hilaata hai.",
  "2027-01-08|Employment Situation (NFP)":
    "Aksar sab se bara USD/JPY aur gold mover. Strong jobs = kam Fed cuts = strong USD, kamzor gold.",
  "2027-01-13|US CPI and core CPI":
    "Sab se dekhi gayi inflation print. Bhara hua core CPI real yields up, gold daba; kam hua CPI ulta.",
  "2027-01-14|US PPI":
    "Wholesale prices. CPI ke baad goods inflation kitni tikti hai, uska check.",
  "2027-01-22|Bank of Japan MPM (Outlook Report)":
    "Outlook meetings JPY ko routine se zyada hilaati hain kyun ke inflation/growth forecast update hota hai.",
  "2027-01-27|FOMC decision":
    "Federal funds rate set. Statement + press conference 2-saal yields, gold, har USD pair reprice.",
  "2027-01-28|PCE / Personal Income and GDP":
    "Confirm karta hai CPI ka message Fed ke preferred gauge mein gaya ya nahi, plus Q4 growth ka pehla nazar.",
  "2027-02-04|ECB Governing Council":
    "2027 ki pehli ECB decision. EUR aur EUR/JPY rate path par hilte hain, sirf 25bp move par nahi.",
  "2027-02-05|Employment Situation (NFP)":
    "Jobs, unemployment aur average hourly earnings ek sath.",
  "2027-02-11|US CPI":
    "2027 ki pehli inflation print. Core month-on-month dekho.",
  "2027-03-17|FOMC + Summary of Economic Projections":
    "Dot plot meeting. Yahan policy rates ka path update hota hai, sirf current rate nahi.",
};

export const RATE_NAMES_ROMAN: Record<string, string> = {
  dxy: "US Dollar Index",
  ust2: "2-saal Treasury yield",
  ust10: "10-saal Treasury yield",
  ff: "Fed funds futures (front)",
};

export const SPOT_NAMES_ROMAN: Record<string, string> = {
  eur: "EUR / USD",
  gold: "Gold (XAU / USD)",
  jpy: "USD / JPY",
  jpe: "EUR / JPY",
};

export function romanizeValue(id: string, value: string) {
  const hints = MACRO_ROMAN[id]?.valueHints ?? [];
  let out = value;
  for (const [en, roman] of hints) out = out.split(en).join(roman);
  return out;
}
