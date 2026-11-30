const dateFormatter = new Intl.DateTimeFormat("ru-RU", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
});

const amountFormatter = new Intl.NumberFormat("ru-RU", {
  style: "currency",
  currency: "RUB",
  maximumFractionDigits: 0,
});

export const formatExpenseDate = (date: string) =>
  dateFormatter.format(new Date(date));

export const formatExpenseAmount = (amount: number) =>
  amountFormatter.format(amount);