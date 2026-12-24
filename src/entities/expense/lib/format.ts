import dayjs from "dayjs";

const amountFormatter = new Intl.NumberFormat("ru-RU", {
  style: "currency",
  currency: "RUB",
  maximumFractionDigits: 0,
});

export const formatExpenseDate = (date: string) =>
  dayjs(date).format("DD.MM.YYYY");

export const formatExpenseAmount = (amount: number) =>
  amountFormatter.format(amount);
