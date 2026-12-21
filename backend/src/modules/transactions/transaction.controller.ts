import type { Request, Response } from "express";
import { createTransactionSchema } from "./transaction.validation.js";
import * as service from "./transaction.service.js";

export function create(req: Request, res: Response) {
    const input = createTransactionSchema.parse(req.body);
    res.status(201).json(service.createTransaction(input));
}

export function list(req: Request, res: Response) {
    res.json(service.listTransactions());
}
//The controller sits between the internet (HTTP requests) and your business logic (the service). Its only job is to unpack the request, validate it, hand it to the service, and send back an HTTP respons .