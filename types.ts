export interface MarketPair {
  id: string;
  base: string;
  quote: string;
  lastPrice: number;
  change24h: number;
  volume24h: number;
}

export enum OfferType {
  BUY = 'BUY',
  SELL = 'SELL'
}

export interface Offer {
  id: string;
  type: OfferType;
  price: number;
  amount: number;
  total: number;
  peerId: string;
  paymentMethod: string;
  reputation: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  text: string;
  timestamp: Date;
}

export enum AppView {
  MARKET = 'MARKET',
  WALLET = 'WALLET',
  SETTINGS = 'SETTINGS',
  TRADE = 'TRADE'
}