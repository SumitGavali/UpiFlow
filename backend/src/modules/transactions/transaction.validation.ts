import {z} from "zod";

export const createTransactionSchema = z.object({
    orderId : z.string().min(1),
    amount : z.number().int().positive(),
})

export type CreateTransactionInput = z.infer<typeof createTransactionSchema>;