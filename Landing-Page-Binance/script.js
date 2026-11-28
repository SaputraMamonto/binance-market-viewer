'use strict';

/* ===== Pengaturan ===== */
const BASE = 'https://data-api.binance.vision/api/v3';
const QUOTE = 'USDT';           // hanya pasangan USDT agar mata uang harga seragam
const AUTO_REFRESH_MS = 60000;   // pembaruan otomatis tiap 60 detik (ticker/24hr berukuran besar)
const MANUAL_COOLDOWN_MS = 5000; // jeda minimal antar klik Refresh

/* ===== Pemetaan lokal: kode aset -> nama coin =====
   Kode aset (BTC, ETH, ...) diambil dari symbol Binance tanpa akhiran USDT dan TIDAK diubah.
   Jika belum ada di daftar, tabel menampilkan kode asetnya secara utuh. Hanya isi nama yang sudah pasti. */
const coinNames = {
  '1000SATS': '1000SATS',
  '1INCH': '1inch',
  '1MBABYDOGE': 'Baby Doge Coin',
  A: 'Vaulta',
  AAVE: 'Aave',
  ACA: 'Acala',
  ACH: 'Alchemy Pay',
  ACM: 'AC Milan Fan Token',
  ACX: 'Across Protocol',
  ADA: 'Cardano',
  AERGO: 'Aergo',
  AEVO: 'Aevo',
  AGIX: 'SingularityNET',
  AGLD: 'Adventure Gold',
  AI: 'Sleepless AI',
  AI16Z: 'ai16z',
  AIXBT: 'aixbt by Virtuals',
  AKRO: 'Akropolis',
  ALCX: 'Alchemix',
  ALGO: 'Algorand',
  ALICE: 'MyNeighborAlice',
  ALPHA: 'Stella',
  ALPINE: 'Alpine F1 Team Fan Token',
  ALT: 'AltLayer',
  AMP: 'Amp',
  ANIME: 'Animecoin',
  ANKR: 'Ankr',
  ANT: 'Aragon',
  APE: 'ApeCoin',
  API3: 'API3',
  APT: 'Aptos',
  AR: 'Arweave',
  ARB: 'Arbitrum',
  ARDR: 'Ardor',
  ARK: 'Ark',
  ARKM: 'Arkham',
  ARPA: 'ARPA',
  ARS: 'Argentine Peso',
  ASR: 'AS Roma Fan Token',
  ASTER: 'Aster',
  ASTR: 'Astar',
  ATA: 'Automata Network',
  ATM: 'Atletico Madrid Fan Token',
  ATOM: 'Cosmos',
  AUCTION: 'Bounce',
  AUD: 'Australian Dollar',
  AUDIO: 'Audius',
  AVA: 'Travala.com',
  AVAX: 'Avalanche',
  AVNT: 'Avantis',
  AXL: 'Axelar',
  AXS: 'Axie Infinity',
  BABY: 'Babylon',
  BADGER: 'Badger DAO',
  BAKE: 'BakeryToken',
  BAL: 'Balancer',
  BANANA: 'Banana Gun',
  BANANAS31: 'Banana For Scale',
  BAND: 'Band Protocol',
  BANK: 'Lorenzo Protocol',
  BAR: 'FC Barcelona Fan Token',
  BARD: 'Lombard',
  BAT: 'Basic Attention Token',
  BB: 'BounceBit',
  BCH: 'Bitcoin Cash',
  BEAMX: 'Beam',
  BEL: 'Bella Protocol',
  BERA: 'Berachain',
  BETA: 'Beta Finance',
  BETH: 'Binance Beacon ETH',
  BICO: 'Biconomy',
  BIFI: 'Beefy',
  BIGTIME: 'Big Time',
  BIO: 'Bio Protocol',
  BLUR: 'Blur',
  BLZ: 'Bluzelle',
  BMT: 'Bubblemaps',
  BNB: 'BNB',
  BNSOL: 'Binance Staked SOL',
  BNT: 'Bancor',
  BNX: 'BinaryX',
  BOME: 'BOOK OF MEME',
  BONK: 'Bonk',
  BRL: 'Brazilian Real',
  BSW: 'Biswap',
  BTC: 'Bitcoin',
  BTS: 'BitShares',
  BTTC: 'BitTorrent',
  BURGER: 'Burger Swap',
  BUSD: 'Binance USD',
  C98: 'Coin98',
  CAKE: 'PancakeSwap',
  CATI: 'Catizen',
  CELO: 'Celo',
  CELR: 'Celer Network',
  CETUS: 'Cetus Protocol',
  CFX: 'Conflux',
  CHESS: 'Tranchess',
  CHR: 'Chromia',
  CHZ: 'Chiliz',
  CITY: 'Manchester City Fan Token',
  CKB: 'Nervos Network',
  CLV: 'Clover Finance',
  COMP: 'Compound',
  COOKIE: 'Cookie DAO',
  COP: 'Colombian Peso',
  COS: 'Contentos',
  COTI: 'COTI',
  COW: 'CoW Protocol',
  CRV: 'Curve DAO',
  CTK: 'Shentu',
  CTSI: 'Cartesi',
  CTXC: 'Cortex',
  CVC: 'Civic',
  CVP: 'PowerPool',
  CVX: 'Convex Finance',
  CYBER: 'CyberConnect',
  CZK: 'Czech Koruna',
  D: 'Dar Open Network',
  DAI: 'Dai',
  DASH: 'Dash',
  DATA: 'Streamr',
  DCR: 'Decred',
  DEGO: 'Dego Finance',
  DENT: 'Dent',
  DEXE: 'DeXe',
  DF: 'dForce',
  DGB: 'DigiByte',
  DIA: 'DIA',
  DNT: 'district0x',
  DOCK: 'Dock',
  DODO: 'DODO',
  DOGE: 'Dogecoin',
  DOGS: 'Dogs',
  DOLO: 'Dolomite',
  DOT: 'Polkadot',
  DUSK: 'Dusk',
  DYDX: 'dYdX',
  DYM: 'Dymension',
  EDU: 'Open Campus',
  EGLD: 'MultiversX',
  EIGEN: 'EigenLayer',
  ELF: 'aelf',
  ENA: 'Ethena',
  ENJ: 'Enjin Coin',
  ENS: 'Ethereum Name Service',
  ENSO: 'Enso',
  EOS: 'EOS',
  EPIC: 'Epic Cash',
  ERA: 'Caldera',
  ETC: 'Ethereum Classic',
  ETH: 'Ethereum',
  ETHFI: 'Ether.fi',
  EUL: 'Euler',
  EUR: 'Euro',
  FARM: 'Harvest Finance',
  FDUSD: 'First Digital USD',
  FET: 'Fetch.ai',
  FF: 'Falcon Finance',
  FIDA: 'Bonfida',
  FIL: 'Filecoin',
  FIO: 'FIO Protocol',
  FIS: 'Stafi',
  FLM: 'Flamingo',
  FLOKI: 'Floki',
  FLOW: 'Flow',
  FLUX: 'Flux',
  FOR: 'ForTube',
  FORM: 'Four',
  FORTH: 'Ampleforth Governance Token',
  FRONT: 'Frontier',
  FTM: 'Fantom',
  FTT: 'FTX Token',
  FUN: 'FUNToken',
  FXS: 'Frax Share',
  G: 'Gravity',
  GALA: 'Gala',
  GAS: 'Gas',
  GBP: 'British Pound',
  GHST: 'Aavegotchi',
  GLM: 'Golem',
  GLMR: 'Moonbeam',
  GMT: 'STEPN',
  GMX: 'GMX',
  GNO: 'Gnosis',
  GNS: 'Gains Network',
  GOAT: 'Goatseus Maximus',
  GPS: 'GoPlus Security',
  GRASS: 'Grass',
  GRT: 'The Graph',
  GTC: 'Gitcoin',
  GTO: 'Gifto',
  GUN: 'GUNZ',
  HARD: 'Kava Lend',
  HBAR: 'Hedera',
  HEMI: 'Hemi',
  HFT: 'Hashflow',
  HIFI: 'Hifi Finance',
  HIGH: 'Highstreet',
  HIVE: 'Hive',
  HMSTR: 'Hamster Kombat',
  HOME: 'Defi App',
  HOOK: 'Hooked Protocol',
  HOT: 'Holo',
  HUMA: 'Huma Finance',
  HYPE: 'Hyperliquid',
  HYPER: 'Hyperlane',
  ICP: 'Internet Computer',
  ICX: 'ICON',
  ID: 'SPACE ID',
  IDEX: 'IDEX',
  ILV: 'Illuvium',
  IMX: 'Immutable',
  INIT: 'Initia',
  INJ: 'Injective',
  IO: 'io.net',
  IOST: 'IOST',
  IOTA: 'IOTA',
  IOTX: 'IoTeX',
  IP: 'Story',
  IQ: 'IQ',
  IRIS: 'IRISnet',
  JASMY: 'JasmyCoin',
  JOE: 'JOE',
  JPY: 'Japanese Yen',
  JST: 'JUST',
  JTO: 'Jito',
  JUP: 'Jupiter',
  JUV: 'Juventus Fan Token',
  KAIA: 'Kaia',
  KAITO: 'Kaito',
  KAVA: 'Kava',
  KDA: 'Kadena',
  KERNEL: 'KernelDAO',
  KEY: 'SelfKey',
  KMD: 'Komodo',
  KNC: 'Kyber Network',
  KSM: 'Kusama',
  LA: 'Lagrange',
  LAYER: 'Solayer',
  LAZIO: 'Lazio Fan Token',
  LDO: 'Lido DAO',
  LEVER: 'LeverFi',
  LINA: 'Linear',
  LINEA: 'Linea',
  LINK: 'Chainlink',
  LISTA: 'Lista DAO',
  LIT: 'Litentry',
  LOKA: 'League of Kingdoms',
  LPT: 'Livepeer',
  LQTY: 'Liquity',
  LRC: 'Loopring',
  LSK: 'Lisk',
  LTC: 'Litecoin',
  LTO: 'LTO Network',
  LUMIA: 'Lumia',
  LUNA: 'Terra',
  LUNC: 'Terra Luna Classic',
  MAGIC: 'Magic',
  MANA: 'Decentraland',
  MANTA: 'Manta Network',
  MASK: 'Mask Network',
  MATIC: 'Polygon',
  MAV: 'Maverick Protocol',
  MBL: 'MovieBloc',
  MBOX: 'MOBOX',
  MC: 'Merit Circle',
  MDT: 'Measurable Data Token',
  MDX: 'Mdex',
  ME: 'Magic Eden',
  MELANIA: 'Melania Meme',
  MEME: 'Memecoin',
  METIS: 'Metis',
  MEW: 'cat in a dogs world',
  MINA: 'Mina',
  MIRA: 'Mira',
  MITO: 'Mitosis',
  MKR: 'Maker',
  MLN: 'Enzyme',
  MOODENG: 'Moo Deng',
  MORPHO: 'Morpho',
  MOVE: 'Movement',
  MOVR: 'Moonriver',
  MTL: 'Metal DAO',
  MUBARAK: 'Mubarak',
  MXN: 'Mexican Peso',
  NEAR: 'NEAR Protocol',
  NEBL: 'Neblio',
  NEIRO: 'Neiro',
  NEO: 'Neo',
  NEWT: 'Newton Protocol',
  NEXO: 'Nexo',
  NFP: 'NFPrompt',
  NGN: 'Nigerian Naira',
  NIL: 'Nillion',
  NKN: 'NKN',
  NMR: 'Numeraire',
  NOT: 'Notcoin',
  NTRN: 'Neutron',
  NULS: 'Nuls',
  OCEAN: 'Ocean Protocol',
  OG: 'OG Fan Token',
  OGN: 'Origin Protocol',
  OM: 'MANTRA',
  OMG: 'OMG Network',
  ONDO: 'Ondo',
  ONE: 'Harmony',
  ONG: 'Ontology Gas',
  ONT: 'Ontology',
  OP: 'Optimism',
  OPEN: 'OpenLedger',
  ORDI: 'ORDI',
  ORN: 'Orion Protocol',
  OSMO: 'Osmosis',
  OXT: 'Orchid',
  PARTI: 'Particle Network',
  PAXG: 'PAX Gold',
  PENDLE: 'Pendle',
  PENGU: 'Pudgy Penguins',
  PEOPLE: 'ConstitutionDAO',
  PEPE: 'Pepe',
  PERP: 'Perpetual Protocol',
  PHA: 'Phala Network',
  PHB: 'Phoenix',
  PIVX: 'PIVX',
  PIXEL: 'Pixels',
  PLA: 'PlayDapp',
  PLN: 'Polish Zloty',
  PLUME: 'Plume',
  PNT: 'pNetwork',
  PNUT: 'Peanut the Squirrel',
  POL: 'Polygon',
  POLS: 'Polkastarter',
  POLYX: 'Polymesh',
  POND: 'Marlin',
  POPCAT: 'Popcat',
  PORTAL: 'Portal',
  PORTO: 'FC Porto Fan Token',
  POWR: 'Powerledger',
  PROM: 'Prom',
  PROVE: 'Succinct',
  PSG: 'Paris Saint-Germain Fan Token',
  PUMP: 'Pump.fun',
  PUNDIX: 'Pundi X',
  PYR: 'Vulcan Forged',
  PYTH: 'Pyth Network',
  QI: 'BENQI',
  QKC: 'QuarkChain',
  QNT: 'Quant',
  QTUM: 'Qtum',
  QUICK: 'Quickswap',
  RAD: 'Radworks',
  RAMP: 'RAMP',
  RARE: 'SuperRare',
  RAY: 'Raydium',
  RDNT: 'Radiant Capital',
  REEF: 'Reef',
  REI: 'REI Network',
  REN: 'Ren',
  RENDER: 'Render',
  REQ: 'Request',
  RESOLV: 'Resolv',
  REZ: 'Renzo',
  RIF: 'Rootstock Infrastructure Framework',
  RLC: 'iExec RLC',
  RNDR: 'Render',
  RON: 'Romanian Leu',
  ROSE: 'Oasis Network',
  RPL: 'Rocket Pool',
  RSR: 'Reserve Rights',
  RUNE: 'THORChain',
  RVN: 'Ravencoin',
  S: 'Sonic',
  SAGA: 'Saga',
  SAHARA: 'Sahara AI',
  SAND: 'The Sandbox',
  SANTOS: 'Santos FC Fan Token',
  SC: 'Siacoin',
  SCR: 'Scroll',
  SCRT: 'Secret',
  SD: 'Stader',
  SEI: 'Sei',
  SFP: 'SafePal',
  SHELL: 'MyShell',
  SHIB: 'Shiba Inu',
  SIGN: 'Sign',
  SKL: 'SKALE',
  SLP: 'Smooth Love Potion',
  SNT: 'Status',
  SNX: 'Synthetix',
  SOL: 'Solana',
  SOLV: 'Solv Protocol',
  SOMI: 'Somnia',
  SOPH: 'Sophon',
  SPELL: 'Spell Token',
  SPK: 'Spark',
  SSV: 'ssv.network',
  STEEM: 'Steem',
  STG: 'Stargate Finance',
  STMX: 'StormX',
  STORJ: 'Storj',
  STPT: 'STP',
  STRAX: 'Stratis',
  STRK: 'Starknet',
  STX: 'Stacks',
  SUI: 'Sui',
  SUN: 'Sun',
  SUPER: 'SuperVerse',
  SUSHI: 'SushiSwap',
  SXP: 'Solar',
  SXT: 'Space and Time',
  SYN: 'Synapse',
  SYRUP: 'Maple Finance',
  SYS: 'Syscoin',
  T: 'Threshold',
  TAO: 'Bittensor',
  TFUEL: 'Theta Fuel',
  THE: 'Thena',
  THETA: 'Theta Network',
  TIA: 'Celestia',
  TKO: 'Tokocrypto',
  TLM: 'Alien Worlds',
  TNSR: 'Tensor',
  TOKEN: 'TokenFi',
  TON: 'Toncoin',
  TORN: 'Tornado Cash',
  TOWNS: 'Towns',
  TRB: 'Tellor',
  TREE: 'Treehouse',
  TRIBE: 'Tribe',
  TROY: 'Troy',
  TRU: 'TrueFi',
  TRUMP: 'Official Trump',
  TRX: 'TRON',
  TRY: 'Turkish Lira',
  TURBO: 'Turbo',
  TUSD: 'TrueUSD',
  TUT: 'Tutorial',
  TVK: 'Terra Virtua Kolect',
  TWT: 'Trust Wallet Token',
  UAH: 'Ukrainian Hryvnia',
  UMA: 'UMA',
  UNFI: 'Unifi Protocol DAO',
  UNI: 'Uniswap',
  USD1: 'USD1',
  USDC: 'USDC',
  USDE: 'Ethena USDe',
  USDP: 'Pax Dollar',
  USDT: 'Tether',
  USTC: 'TerraClassicUSD',
  USUAL: 'Usual',
  UTK: 'xMoney',
  VANA: 'Vana',
  VANRY: 'Vanar Chain',
  VELODROME: 'Velodrome Finance',
  VET: 'VeChain',
  VIB: 'Viberate',
  VIC: 'Viction',
  VIDT: 'VIDT DAO',
  VINE: 'Vine',
  VIRTUAL: 'Virtuals Protocol',
  VITE: 'VITE',
  VOXEL: 'Voxies',
  VTHO: 'VeThor Token',
  W: 'Wormhole',
  WAL: 'Walrus',
  WAN: 'Wanchain',
  WAVES: 'Waves',
  WAXP: 'WAX',
  WBETH: 'Wrapped Beacon ETH',
  WBTC: 'Wrapped Bitcoin',
  WCT: 'WalletConnect',
  WIF: 'dogwifhat',
  WIN: 'WINkLink',
  WING: 'Wing',
  WLD: 'Worldcoin',
  WLFI: 'World Liberty Financial',
  WNXM: 'Wrapped NXM',
  WOO: 'WOO',
  WRX: 'WazirX',
  WTC: 'Waltonchain',
  XAI: 'Xai',
  XAUT: 'Tether Gold',
  XEC: 'eCash',
  XEM: 'NEM',
  XLM: 'Stellar',
  XMR: 'Monero',
  XNO: 'Nano',
  XPL: 'Plasma',
  XRP: 'XRP',
  XTZ: 'Tezos',
  XVG: 'Verge',
  XVS: 'Venus',
  YB: 'Yield Basis',
  YFI: 'yearn.finance',
  YFII: 'DFI.money',
  YGG: 'Yield Guild Games',
  ZAR: 'South African Rand',
  ZEC: 'Zcash',
  ZEN: 'Horizen',
  ZIL: 'Zilliqa',
  ZK: 'ZKsync',
  ZKC: 'Boundless',
  ZKJ: 'Polyhedra Network',
  ZORA: 'Zora',
  ZRO: 'LayerZero',
  ZRX: '0x'
};

// Token berleverage Binance (AAVEUP, AAVEDOWN, BTCBULL, ...) adalah produk berbeda dari aset dasarnya.
const LEVERAGED = { UP: 'Up', DOWN: 'Down', BULL: 'Bull', BEAR: 'Bear' };
// Catatan: BCC dan BCH adalah dua kode aset berbeda; BCC tidak dipetakan ke BCH kecuali identitasnya divalidasi.
function nameOf(base) {
  if (coinNames[base]) return coinNames[base];
  for (const [suffix, label] of Object.entries(LEVERAGED)) {
    if (base.length > suffix.length && base.endsWith(suffix)) {
      const root = base.slice(0, -suffix.length);
      if (coinNames[root]) return `${coinNames[root]} ${label} (Leveraged)`;
    }
  }
  return base; // fallback: kode aset utuh
}

/* ===== State ===== */
const state = {
  all: [],          // seluruh data gabungan (satu baris per coin, pasangan USDT)
  search: '',
  sort: 'name',
  busy: false,
  trading: null,    // Map symbol -> baseAsset dari exchangeInfo (TRADING + USDT)
  tradingAt: 0,
  excluded: 0,      // jumlah pasangan yang disembunyikan (harga 0/tidak valid)
  loadedOnce: false
};

const $ = (id) => document.getElementById(id);

/* ===== Helper format ===== */
const compact = new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 2 });

// Jumlah desimal mengikuti nilai aset (2-8 angka):
//   >= 100  -> 2 desimal           (67,250.40)
//   >= 1    -> 4 desimal           (12.3456)
//   < 1     -> 4 angka penting     (0.4523 / 0.05210 / 0.00001234), maksimal 8 desimal
function decimalsFor(price) {
  if (price >= 100 || price === 0) return 2;
  if (price >= 1) return 4;
  return Math.min(8, Math.max(2, Math.ceil(-Math.log10(price)) + 3));
}
const fmtNum = (n, d) => n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
const sign = (n) => (n > 0 ? '+' : '');
const escapeHTML = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ===== Ambil & gabungkan data ===== */
async function fetchJSON(path) {
  const res = await fetch(`${BASE}/${path}`);
  if (!res.ok) throw new Error(res.status === 429 || res.status === 418 ? 'Terlalu banyak permintaan ke Binance' : `HTTP ${res.status}`);
  return res.json();
}

// Ubah nilai API menjadi angka. Nilai kosong/tidak valid -> null (bukan 0, agar tidak tampil sebagai data palsu).
const num = (v) => {
  if (v === null || v === undefined || v === '') return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
};
const positive = (v) => (v !== null && v > 0 ? v : null);

// Gabungkan tiga API berdasarkan field "symbol":
//   ticker/price -> Last Price, ticker/24hr -> statistik 24 jam, exchangeInfo -> status & jenis pasangan.
// `trading` = Map symbol -> baseAsset, hanya berisi pasangan status TRADING dengan quoteAsset USDT.
// Pasangan hanya tampil jika SEMUA pemeriksaan lolos; tidak ada nilai yang diganti dengan angka buatan.
// Kode aset dipakai apa adanya: mis. BCC tidak pernah dianggap BCH (lihat nameOf).
function mergeData(prices, stats, trading) {
  const statBySymbol = new Map(stats.map((s) => [s.symbol, s]));
  const seen = new Set();
  const rows = [];
  const excluded = [];
  const reasons = {};
  const skip = (symbol, why) => { excluded.push(symbol); reasons[why] = (reasons[why] || 0) + 1; };
  for (const p of prices) {
    if (!p || typeof p.symbol !== 'string' || !p.symbol.endsWith(QUOTE) || seen.has(p.symbol)) continue;
    seen.add(p.symbol);
    const base = trading.get(p.symbol);                       // A. status TRADING + quoteAsset USDT
    if (!base) { skip(p.symbol, 'tidak TRADING'); continue; }
    const price = positive(num(p.price));                     // B. harga angka valid dan > 0
    if (price === null) { skip(p.symbol, 'harga 0/tidak valid'); continue; }
    const s = statBySymbol.get(p.symbol);                     // C. statistik 24 jam untuk symbol yang sama
    if (!s) { skip(p.symbol, 'statistik 24 jam tidak ada'); continue; }
    const last = positive(num(s.lastPrice));
    const high = positive(num(s.highPrice));
    const low = positive(num(s.lowPrice));
    const change = num(s.priceChange);
    const pct = num(s.priceChangePercent);
    if (last === null || high === null || low === null || change === null || pct === null) { skip(p.symbol, 'statistik 24 jam tidak valid'); continue; }
    const volume = positive(num(s.quoteVolume));              // tanpa perdagangan 24 jam -> disembunyikan
    if (volume === null) { skip(p.symbol, 'tanpa perdagangan 24 jam'); continue; }
    rows.push({
      symbol: p.symbol,                 // misalnya BTCUSDT (dipakai untuk mencocokkan ketiga API)
      base,                             // baseAsset dari exchangeInfo, tidak diubah
      name: nameOf(base),
      price, change, pct, high, low,
      volume,                           // nilai perdagangan dalam USDT
      hasStats: true
    });
  }
  mergeData.excluded = excluded;
  mergeData.reasons = reasons;
  return rows;
}

// exchangeInfo berukuran besar dan jarang berubah: disimpan sementara dan diperbarui tiap 10 menit.
const INFO_TTL_MS = 10 * 60 * 1000;
async function getTradingSymbols() {
  if (state.trading && Date.now() - state.tradingAt < INFO_TTL_MS) return state.trading;
  try {
    let info;
    try { info = await fetchJSON('exchangeInfo?symbolStatus=TRADING'); }
    catch (e) { info = await fetchJSON('exchangeInfo'); }      // cadangan jika parameter ditolak
    const map = new Map();
    for (const x of info.symbols || []) {
      if (x.status === 'TRADING' && x.quoteAsset === QUOTE) map.set(x.symbol, x.baseAsset);
    }
    if (!map.size) throw new Error('exchangeInfo tidak berisi pasangan USDT yang aktif');
    state.trading = map;
    state.tradingAt = Date.now();
    return map;
  } catch (err) {
    if (state.trading) return state.trading;                   // pakai data lama bila gagal
    throw err;                                                 // tanpa exchangeInfo, status tidak bisa divalidasi
  }
}

async function loadMarket() {
  if (state.busy) return;
  state.busy = true;
  $('refreshBtn').disabled = true;
  $('refreshBtn').textContent = 'Memuat…';
  try {
    // Ketiga API dipanggil bersamaan
    const [prices, stats, trading] = await Promise.all([fetchJSON('ticker/price'), fetchJSON('ticker/24hr'), getTradingSymbols()]);
    state.all = mergeData(prices, stats, trading);
    state.excluded = mergeData.excluded.length;
    if (!state.reported) {
      state.reported = true;
      if (mergeData.excluded.length) console.info(`[Market] ${mergeData.excluded.length} pasangan USDT disembunyikan:`, mergeData.reasons, mergeData.excluded.join(', '));
      const unmapped = state.all.filter((r) => r.name === r.base && !coinNames[r.base]).map((r) => r.base);
      console.info(`[Coin Name] ${state.all.length - unmapped.length} dari ${state.all.length} coin sudah punya nama; ${unmapped.length} belum:`, unmapped.join(', '));
    }
    state.loadedOnce = true;
    $('error').hidden = true;
    $('updated').textContent = `Terakhir diperbarui ${new Date().toLocaleTimeString('id-ID')} · otomatis tiap ${AUTO_REFRESH_MS / 1000} detik`;
    renderOverview();
    renderTable();
  } catch (err) {
    $('errorText').textContent = `Gagal memuat data Binance (${err.message}). ${state.loadedOnce ? 'Data lama tetap ditampilkan.' : 'Periksa koneksi internet lalu coba lagi.'}`;
    $('error').hidden = false;
    if (!state.loadedOnce) {
      $('tbody').innerHTML = '<tr><td colspan="8" class="state">Data belum bisa ditampilkan.</td></tr>';
      $('updated').textContent = 'Gagal memuat data';
    }
  } finally {
    state.busy = false;
    $('refreshBtn').textContent = 'Refresh Market';
    setTimeout(() => { if (!state.busy) $('refreshBtn').disabled = false; }, MANUAL_COOLDOWN_MS);
  }
}

/* ===== Ringkasan ===== */
function renderOverview() {
  const rows = state.all;
  const loaded = rows.filter((r) => r.hasStats);
  $('ovTotal').textContent = rows.length.toLocaleString('en-US');
  $('ovUp').textContent = loaded.filter((r) => r.pct > 0).length.toLocaleString('en-US');
  $('ovDown').textContent = loaded.filter((r) => r.pct < 0).length.toLocaleString('en-US');
  $('ovLoaded').textContent = state.excluded.toLocaleString('en-US');
}

/* ===== Cari & urutkan ===== */
const collator = new Intl.Collator('en', { sensitivity: 'base', numeric: true });
// Nama berawalan huruf tampil lebih dulu; nama berawalan angka/simbol (0G, 1000CAT, ...) selalu di bagian akhir
const startsWithLetter = (s) => /^[A-Za-z]/.test(s) ? 0 : 1;
const SORTERS = {
  default: () => 0, // urutan asli dari Binance (sort bersifat stabil)
  name: (a, b) => startsWithLetter(a.name) - startsWithLetter(b.name) || collator.compare(a.name, b.name) || collator.compare(a.symbol, b.symbol),
  nameDesc: (a, b) => startsWithLetter(a.name) - startsWithLetter(b.name) || collator.compare(b.name, a.name) || collator.compare(b.symbol, a.symbol),
  priceDesc: (a, b) => b.price - a.price,
  priceAsc: (a, b) => a.price - b.price,
  gain: (a, b) => (b.pct ?? -Infinity) - (a.pct ?? -Infinity),
  loss: (a, b) => (a.pct ?? Infinity) - (b.pct ?? Infinity),
  volume: (a, b) => (b.volume ?? -1) - (a.volume ?? -1)
};

function getVisibleRows() {
  // Baca langsung dari elemen form agar selalu sinkron (termasuk saat browser memulihkan isian setelah reload)
  const term = $('searchInput').value.trim().toUpperCase();
  const sorter = SORTERS[$('sortSelect').value] || SORTERS.name;
  return state.all
    .filter((r) => !term || r.name.toUpperCase().includes(term) || r.base.includes(term) || r.symbol.includes(term))
    .sort(sorter);
}

/* ===== Tabel ===== */
const dash = '–';
function rowHTML(r, i) {
  const d = decimalsFor(r.price); // semua angka satu baris memakai jumlah desimal yang sama
  const cls = r.pct > 0 ? 'up' : r.pct < 0 ? 'down' : '';
  // Nilai null (tidak tersedia) ditampilkan sebagai tanda strip, bukan 0
  const cell = (v, fmt, extra = '') => `<td class="num ${extra}">${v === null ? dash : fmt(v)}</td>`;
  const volume = r.volume === null
    ? '<td class="num"><span class="na" title="Volume 24 jam nol atau tidak tersedia">Tidak tersedia</span></td>'
    : `<td class="num">${compact.format(r.volume)}</td>`;
  const name = escapeHTML(r.name);
  return `<tr data-symbol="${r.symbol}"><td class="num">${i + 1}</td><td class="coin" title="${name}">${name}</td><td class="num">${fmtNum(r.price, d)}</td>`
    + cell(r.change, (v) => sign(v) + fmtNum(v, d), `col-change ${cls}`)
    + cell(r.pct, (v) => `${sign(v)}${fmtNum(v, 2)}%`, cls)
    + cell(r.high, (v) => fmtNum(v, d), 'col-hl')
    + cell(r.low, (v) => fmtNum(v, d), 'col-hl')
    + volume + '</tr>';
}

function renderTable() {
  const rows = getVisibleRows();
  $('resultInfo').textContent = `Menampilkan ${rows.length.toLocaleString('en-US')} dari ${state.all.length.toLocaleString('en-US')} coin${state.excluded ? ` · ${state.excluded.toLocaleString('en-US')} pasangan disembunyikan (tidak aktif, harga 0, atau tanpa perdagangan 24 jam)` : ''}`;
  $('tbody').innerHTML = rows.length
    ? rows.map(rowHTML).join('')
    : '<tr><td colspan="8" class="state">Tidak ada coin yang cocok. Ubah kata kunci pencarian.</td></tr>';
  $('tbody').closest('.table-wrap').scrollTop = 0;
}

/* ===== Event ===== */
let searchTimer;
$('searchInput').addEventListener('input', (e) => {
  clearTimeout(searchTimer); // tunda sebentar agar tidak render ulang di tiap ketikan
  searchTimer = setTimeout(() => { if (state.loadedOnce) renderTable(); }, 150);
});
['change', 'input'].forEach((evt) =>
  $('sortSelect').addEventListener(evt, () => { if (state.loadedOnce) renderTable(); })
);
$('refreshBtn').addEventListener('click', loadMarket);
$('retryBtn').addEventListener('click', loadMarket);

/* ===== Mulai ===== */
loadMarket();
setInterval(() => { if (!document.hidden) loadMarket(); }, AUTO_REFRESH_MS);