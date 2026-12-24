export const sumOf = (items: { amount: number }[]) =>
  items.reduce((acc, item) => acc + item.amount, 0);
