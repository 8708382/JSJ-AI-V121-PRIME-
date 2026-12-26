export class MarketIntel {
  getPrice(symbol: 'BTC' | 'ETH' | 'JSJ' | 'GOOG'): number {
    const basePrices = { BTC: 98450.75, ETH: 3125.40, JSJ: 3.50, GOOG: 178.65 };
    return basePrices[symbol] || 100.00;
  }
}
