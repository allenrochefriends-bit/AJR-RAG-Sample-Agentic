export type MarketCategory = 
  | 'US stocks' 
  | 'World stocks' 
  | 'Crypto' 
  | 'Futures' 
  | 'Forex' 
  | 'Government bonds' 
  | 'Economy';

export interface IndexItem {
  id: string;
  symbol: string;
  name: string;
  region: string;
  price: number;
  changeValue: number;
  changePercent: number;
  badgeNumber: string;
  badgeColor: 'error' | 'primary' | 'surface'; // e.g. 500 red, 100 blue, 30 gray
  sparkline: number[];
  category: MarketCategory;
}

export interface StockItem {
  symbol: string;
  name: string;
  price: number;
  changePercent: number;
  changeValue: number;
  volume: string;
  logoUrl?: string;
  sparkline: number[];
  technical: 'STRONG BUY' | 'BUY' | 'NEUTRAL' | 'SELL' | 'STRONG SELL';
  category: 'active' | 'gainers' | 'losers';
  marketCap?: string;
  peRatio?: number;
  dayRange?: { low: number; high: number };
  yearRange?: { low: number; high: number };
}

export interface CryptoItem {
  id: string;
  symbol: string;
  name: string;
  tag: string;
  price: number;
  changePercent: number;
  badgeColor: string;
  sparkline: number[];
  marketCap: string;
}

export interface EconomicEvent {
  id: string;
  dateStr: string;
  timeStr: string;
  country: string;
  title: string;
  forecast: string;
  actual: string;
  previous: string;
  impact: 'high' | 'medium' | 'low';
}

export interface IndicatorRow {
  country: string;
  flag: string;
  gdp: { value: string; type: 'up' | 'down' | 'neutral' };
  interestRate: { value: string; type: 'up' | 'down' | 'neutral' };
  inflation: { value: string; type: 'up' | 'down' | 'neutral' };
  unemployment: { value: string; type: 'up' | 'down' | 'neutral' };
}

export interface ChartDataPoint {
  time: string;
  price: number;
  volume?: number;
}
