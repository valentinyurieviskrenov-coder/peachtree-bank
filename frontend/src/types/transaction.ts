export type Transaction = {
  id: number;
  from_account: string;
  to_account: string;
  amount: number;
  date: string;
  state: "sent" | "received" | "payed";
  type: "Card Payment" | "Online Transfer" | "Transaction";
};
