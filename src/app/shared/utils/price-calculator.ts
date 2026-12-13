export const BASE_TAX: number = 500;
export const BAGGAGE_PRICE: number = 2500;

export function calculateTotalPrice(
  basePrice: number,
  hasBaggage: boolean,
  ticketsCount: number = 1
): number {
  const baggageCost: number = hasBaggage ? BAGGAGE_PRICE : 0;
  return (basePrice + BASE_TAX + baggageCost) * ticketsCount;
}

export const getAverageFlightPrice = (prices: number[]): number => {
  if (prices.length === 0) return 0;
  const sum = prices.reduce((acc, price) => acc + price, 0);
  return Math.round(sum / prices.length);
};
