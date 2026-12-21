import { randomUUID } from "node:crypto";
import type { CreateTransactionInput } from "./transaction.validation.js";

type Transaction = CreateTransactionInput & {
    id: string;
    createdAt: string;
    status: "pending" | "completed" | "failed";
};
// this created blueprint , with 3 server generated dfields 
const transactions: Transaction[] = []; //empty array to store transactions

export function createTransaction(input: CreateTransactionInput){
    const transaction: Transaction = {
        ...input,
        id: randomUUID(),
        createdAt: new Date().toISOString(),// Records the exact UTC timestamp in standard format
        status: "pending"
    };
    transactions.push(transaction);
    return transaction;
}
export function listTransactions() {
  return transactions;
}
//seperate function to get transaction