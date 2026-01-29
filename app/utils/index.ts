export function expensiveProcessing(marketData: string) {
  console.log('🟡 expensiveProcessing called');

  for (let i = 0; i < 100000; i++) {
    marketData.split('').map((char) => char.charCodeAt(0) * Math.random());
  }

  return marketData;
}
