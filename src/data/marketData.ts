import { IndexItem, StockItem, CryptoItem, EconomicEvent, IndicatorRow, ChartDataPoint } from '../types';

export const INITIAL_INDICES: IndexItem[] = [
  {
    id: 'spx',
    symbol: 'SPX',
    name: 'S&P 500',
    region: 'US',
    price: 5893.62,
    changeValue: 22.84,
    changePercent: 0.39,
    badgeNumber: '500',
    badgeColor: 'error',
    sparkline: [5860, 5872, 5865, 5880, 5878, 5890, 5893.62],
    category: 'US stocks'
  },
  {
    id: 'ndx',
    symbol: 'NDX',
    name: 'Nasdaq 100',
    region: 'US',
    price: 20538.75,
    changeValue: 144.32,
    changePercent: 0.71,
    badgeNumber: '100',
    badgeColor: 'primary',
    sparkline: [20350, 20400, 20380, 20460, 20490, 20510, 20538.75],
    category: 'US stocks'
  },
  {
    id: 'dji',
    symbol: 'DJI',
    name: 'Dow 30',
    region: 'US',
    price: 43260.40,
    changeValue: -52.31,
    changePercent: -0.12,
    badgeNumber: '30',
    badgeColor: 'surface',
    sparkline: [43350, 43310, 43290, 43300, 43280, 43250, 43260.40],
    category: 'US stocks'
  },
  {
    id: 'rut',
    symbol: 'RUT',
    name: 'Russell 2000',
    region: 'US',
    price: 2245.10,
    changeValue: 18.25,
    changePercent: 0.82,
    badgeNumber: '2K',
    badgeColor: 'primary',
    sparkline: [2220, 2228, 2235, 2230, 2240, 2242, 2245.10],
    category: 'US stocks'
  },
  {
    id: 'ftse',
    symbol: 'UK100',
    name: 'FTSE 100',
    region: 'UK',
    price: 8240.50,
    changeValue: 34.10,
    changePercent: 0.41,
    badgeNumber: 'UK',
    badgeColor: 'primary',
    sparkline: [8200, 8215, 8210, 8230, 8225, 8238, 8240.50],
    category: 'World stocks'
  },
  {
    id: 'n225',
    symbol: 'NI225',
    name: 'Nikkei 225',
    region: 'JP',
    price: 38920.15,
    changeValue: -180.50,
    changePercent: -0.46,
    badgeNumber: '225',
    badgeColor: 'error',
    sparkline: [39150, 39080, 39000, 39020, 38950, 38900, 38920.15],
    category: 'World stocks'
  }
];

export const TOP_FEATURED_STOCKS: StockItem[] = [
  {
    symbol: 'NVDA',
    name: 'NVIDIA Corp.',
    price: 135.58,
    changePercent: 2.45,
    changeValue: 3.24,
    volume: '68.4M',
    logoUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBVw3iRVSc1lSk6iiqaz43Y4zC2zwTV_3sHeXf9iarybedP8st5ixY3-PGuM-1kppX--wVv1gtnhheA7TqE9xjSsKLwVJORjpnUbq-nHkCHZnMtTCkkdiKUJl9--oOVe0PJx_iXci7I7EfzmA73enF4PXoOSWWd61yyTPsNwP0wNajMsRZy6CJgLgIYVQTsXbmWqpdsue_wAF9veoW54pAwZuZVf4AkuXaaNBBoNkVHZZ3kBdawMt8L3w',
    sparkline: [131, 132, 130.5, 133, 134, 133.8, 135.58],
    technical: 'STRONG BUY',
    category: 'gainers',
    marketCap: '$3.32T',
    peRatio: 52.4,
    dayRange: { low: 131.2, high: 136.1 },
    yearRange: { low: 45.1, high: 140.7 }
  },
  {
    symbol: 'AAPL',
    name: 'Apple Inc.',
    price: 231.41,
    changePercent: 1.23,
    changeValue: 2.81,
    volume: '54.2M',
    logoUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCG9AmO2iG4jfBe15zjOPcQVg0756-noRQGbjL97uNj354j--qoiUvkt3lUUqAjM5uQe-TwHQqXWYYdb7bTzQNXTOZnIHimA-Bm2KlTjv3h1AY6HsKOrBNz7hm-41puzg0hFMTM9M7fpm7j7qA8s0jz1_7mGzeXeNjmWBLvkg0-r-HdQgkUHMpSioQbh2Q7f6Ms2KY7beWDqauOe8QUsaMhCK4gOn-gx1iw6Hwr5nF5pu8V_SxGizOSTg',
    sparkline: [228, 229, 228.5, 230, 230.2, 231, 231.41],
    technical: 'BUY',
    category: 'active',
    marketCap: '$3.52T',
    peRatio: 34.8,
    dayRange: { low: 228.1, high: 232.0 },
    yearRange: { low: 164.0, high: 237.2 }
  },
  {
    symbol: 'AMZN',
    name: 'Amazon.com Inc.',
    price: 189.07,
    changePercent: -0.45,
    changeValue: -0.85,
    volume: '41.9M',
    logoUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAJiYkS2Z845YPB-mojaaKJU8ejP_6n7HqHJ9cBDQrJrz4oGBn5sqCRi84_JgOOvJMAJ9u9qoXo-tqgdm8ZuswIeK-dKjW_E9EMyjQMTgUQqQetGojyjGRDClTQn7eg0l4BWXYOgyxnPpoIRoWXHPBfb_OA_3mK-XghOHG8ASPIpQnzSIEfjj5Lwdy8Hkapm9cj0OxuUzU0CdgSxS345SkwuXgX189eSKPEpy6XqFx9bszgoMyltauS0A',
    sparkline: [191, 190, 189.5, 190.2, 189.8, 188.9, 189.07],
    technical: 'NEUTRAL',
    category: 'active',
    marketCap: '$1.97T',
    peRatio: 43.1,
    dayRange: { low: 188.2, high: 191.5 },
    yearRange: { low: 118.3, high: 201.2 }
  }
];

export const MARKET_MOVERS: StockItem[] = [
  {
    symbol: 'TSLA',
    name: 'Tesla, Inc.',
    price: 220.89,
    changePercent: 4.12,
    changeValue: 8.74,
    volume: '112.4M',
    sparkline: [211, 214, 213, 217, 218, 220, 220.89],
    technical: 'STRONG BUY',
    category: 'active',
    marketCap: '$704B',
    peRatio: 64.2,
    dayRange: { low: 210.5, high: 222.1 },
    yearRange: { low: 138.8, high: 271.0 }
  },
  {
    symbol: 'AMD',
    name: 'Advanced Micro Devices',
    price: 156.20,
    changePercent: -1.45,
    changeValue: -2.30,
    volume: '89.1M',
    sparkline: [159, 158.5, 157, 158, 156.8, 155.9, 156.20],
    technical: 'NEUTRAL',
    category: 'active',
    marketCap: '$252B',
    peRatio: 115.0,
    dayRange: { low: 155.1, high: 159.8 },
    yearRange: { low: 93.1, high: 227.3 }
  },
  {
    symbol: 'MU',
    name: 'Micron Technology',
    price: 108.52,
    changePercent: 2.18,
    changeValue: 2.32,
    volume: '45.2M',
    sparkline: [105, 106, 106.8, 107, 107.5, 108.1, 108.52],
    technical: 'BUY',
    category: 'gainers',
    marketCap: '$120B',
    peRatio: 38.5,
    dayRange: { low: 105.4, high: 109.1 },
    yearRange: { low: 62.1, high: 157.5 }
  },
  {
    symbol: 'MSFT',
    name: 'Microsoft Corp.',
    price: 428.15,
    changePercent: 1.05,
    changeValue: 4.45,
    volume: '28.6M',
    sparkline: [422, 424, 423.5, 425, 426.2, 427.5, 428.15],
    technical: 'BUY',
    category: 'gainers',
    marketCap: '$3.18T',
    peRatio: 35.2,
    dayRange: { low: 422.0, high: 429.3 },
    yearRange: { low: 309.2, high: 468.35 }
  },
  {
    symbol: 'PLTR',
    name: 'Palantir Technologies',
    price: 44.80,
    changePercent: 5.66,
    changeValue: 2.40,
    volume: '78.3M',
    sparkline: [41.5, 42.0, 42.8, 43.5, 44.0, 44.5, 44.80],
    technical: 'STRONG BUY',
    category: 'gainers',
    marketCap: '$100B',
    peRatio: 98.2,
    dayRange: { low: 41.8, high: 45.2 },
    yearRange: { low: 14.5, high: 45.2 }
  },
  {
    symbol: 'INTC',
    name: 'Intel Corp.',
    price: 21.45,
    changePercent: -3.81,
    changeValue: -0.85,
    volume: '94.2M',
    sparkline: [22.4, 22.1, 22.0, 21.8, 21.6, 21.3, 21.45],
    technical: 'STRONG SELL',
    category: 'losers',
    marketCap: '$91.8B',
    peRatio: 28.1,
    dayRange: { low: 21.1, high: 22.5 },
    yearRange: { low: 18.5, high: 51.2 }
  },
  {
    symbol: 'SMCI',
    name: 'Super Micro Computer',
    price: 48.20,
    changePercent: -6.40,
    changeValue: -3.30,
    volume: '62.1M',
    sparkline: [52.1, 51.0, 50.2, 49.5, 48.8, 47.9, 48.20],
    technical: 'SELL',
    category: 'losers',
    marketCap: '$28.2B',
    peRatio: 18.4,
    dayRange: { low: 47.5, high: 52.8 },
    yearRange: { low: 22.6, high: 122.9 }
  }
];

export const CRYPTO_TRENDS: CryptoItem[] = [
  {
    id: 'btc',
    symbol: 'BTC',
    name: 'Bitcoin',
    tag: 'DIGITAL GOLD',
    price: 67892,
    changePercent: 1.5,
    badgeColor: '#F7931A',
    sparkline: [66400, 66800, 67100, 67000, 67400, 67650, 67892],
    marketCap: '$1.34T'
  },
  {
    id: 'eth',
    symbol: 'ETH',
    name: 'Ethereum',
    tag: 'SMART CONTRACT',
    price: 2641,
    changePercent: -0.8,
    badgeColor: '#627EEA',
    sparkline: [2680, 2670, 2650, 2660, 2645, 2638, 2641],
    marketCap: '$318B'
  },
  {
    id: 'usdt',
    symbol: 'USDT',
    name: 'Tether',
    tag: 'STABLECOIN',
    price: 1.00,
    changePercent: 0.0,
    badgeColor: '#26A17B',
    sparkline: [1.00, 1.00, 1.00, 1.00, 1.00, 1.00, 1.00],
    marketCap: '$120B'
  },
  {
    id: 'sol',
    symbol: 'SOL',
    name: 'Solana',
    tag: 'LAYER 1',
    price: 174.25,
    changePercent: 4.82,
    badgeColor: '#14F195',
    sparkline: [165.2, 167.0, 169.5, 171.0, 172.8, 173.9, 174.25],
    marketCap: '$81.5B'
  },
  {
    id: 'bnb',
    symbol: 'BNB',
    name: 'BNB Chain',
    tag: 'EXCHANGE TOKEN',
    price: 592.40,
    changePercent: 0.65,
    badgeColor: '#F3BA2F',
    sparkline: [588, 589, 590, 591, 590.5, 592, 592.40],
    marketCap: '$86.2B'
  }
];

export const ECONOMIC_EVENTS: EconomicEvent[] = [
  {
    id: 'ev-1',
    dateStr: 'TODAY • 14:30',
    timeStr: '14:30 EST',
    country: 'USD',
    title: 'Core CPI (MoM)',
    forecast: '0.3%',
    actual: '0.3%',
    previous: '0.2%',
    impact: 'high'
  },
  {
    id: 'ev-2',
    dateStr: 'TODAY • 16:00',
    timeStr: '16:00 EST',
    country: 'USD',
    title: 'Fed Chair Powell Speech',
    forecast: '—',
    actual: '—',
    previous: '—',
    impact: 'high'
  },
  {
    id: 'ev-3',
    dateStr: 'TOMORROW • 10:00',
    timeStr: '10:00 EST',
    country: 'EUR',
    title: 'German ZEW Sentiment',
    forecast: '12.5',
    actual: '—',
    previous: '11.2',
    impact: 'medium'
  },
  {
    id: 'ev-4',
    dateStr: 'TOMORROW • 14:30',
    timeStr: '14:30 EST',
    country: 'USD',
    title: 'Initial Jobless Claims',
    forecast: '220K',
    actual: '—',
    previous: '225K',
    impact: 'medium'
  },
  {
    id: 'ev-5',
    dateStr: 'FRI, JUL 25 • 08:30',
    timeStr: '08:30 EST',
    country: 'GBP',
    title: 'UK Retail Sales (MoM)',
    forecast: '0.5%',
    actual: '—',
    previous: '0.1%',
    impact: 'low'
  }
];

export const GLOBAL_INDICATORS: IndicatorRow[] = [
  {
    country: 'United States',
    flag: '🇺🇸',
    gdp: { value: '3.1%', type: 'up' },
    interestRate: { value: '5.50%', type: 'down' },
    inflation: { value: '3.4%', type: 'neutral' },
    unemployment: { value: '3.8%', type: 'up' }
  },
  {
    country: 'European Union',
    flag: '🇪🇺',
    gdp: { value: '0.4%', type: 'up' },
    interestRate: { value: '4.50%', type: 'down' },
    inflation: { value: '2.8%', type: 'neutral' },
    unemployment: { value: '6.5%', type: 'down' }
  },
  {
    country: 'Japan',
    flag: '🇯🇵',
    gdp: { value: '-0.2%', type: 'down' },
    interestRate: { value: '0.10%', type: 'up' },
    inflation: { value: '2.2%', type: 'up' },
    unemployment: { value: '2.6%', type: 'up' }
  },
  {
    country: 'United Kingdom',
    flag: '🇬🇧',
    gdp: { value: '0.7%', type: 'up' },
    interestRate: { value: '5.00%', type: 'down' },
    inflation: { value: '2.2%', type: 'neutral' },
    unemployment: { value: '4.2%', type: 'up' }
  },
  {
    country: 'China',
    flag: '🇨🇳',
    gdp: { value: '4.7%', type: 'up' },
    interestRate: { value: '3.35%', type: 'up' },
    inflation: { value: '0.2%', type: 'neutral' },
    unemployment: { value: '5.0%', type: 'neutral' }
  }
];

// Helper to generate simulated intraday history for Recharts
export function generateChartHistory(basePrice: number, points: number = 24): ChartDataPoint[] {
  const chartPoints: ChartDataPoint[] = [];
  let currentPrice = basePrice * 0.98;
  const now = new Date();

  for (let i = points; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 15 * 60 * 1000);
    const timeStr = time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const fluctuation = (Math.random() - 0.48) * (basePrice * 0.008);
    currentPrice = Math.max(1, currentPrice + fluctuation);
    chartPoints.push({
      time: timeStr,
      price: parseFloat(currentPrice.toFixed(2)),
      volume: Math.floor(Math.random() * 50000 + 10000)
    });
  }

  // Ensure last point matches exact current price
  if (chartPoints.length > 0) {
    chartPoints[chartPoints.length - 1].price = basePrice;
  }

  return chartPoints;
}
