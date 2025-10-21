import { prisma } from "@/lib/prisma";
import { generateId } from "@/lib/utils";
import { Result } from "@/types/types";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
    try {
        const { product, username, method, price } = await request.json();

        if (!product || !username || !method || !price) {
            return NextResponse.json({
                status: 400,
                message: "Invalid request data"
            }, { status: 400 })
        }

        const url = process.env.APP_ENV === "local" ? process.env.NEXT_PUBLIC_SANDBOX_URL : process.env.NEXT_PUBLIC_PRODUCTION_URL;
        const auth: string = Buffer.from(`${process.env.NEXT_PUBLIC_SERVER_KEY}:`).toString("base64");

        const isBank = ["bni", "bri", "bca"].includes(method);
        const isQris = method === "qris";
        const isCstore = ["indomaret", "alfamart"].includes(method);

        const payment_type = isBank
            ? "bank_transfer"
            : isQris
            ? "qris"
            : isCstore
            ? "cstore"
            : "";

        const payment_params = isBank
            ? { bank_transfer: { bank: method } }
            : isQris
            ? { qris: { acquirer: "gopay" } }
            : isCstore
            ? { cstore: { store: method } }
            : {};

        const response = await fetch(`${url}/v2/charge`, {
            method: "POST",
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
                'Authorization': `Basic ${auth}`
            },
            body: JSON.stringify({
                transaction_details: {
                    order_id: generateId().toString(),
                    gross_amount: Number.parseInt(price)
                },
                item_details: [
                {
                    id: `Item-${product}`,
                    price: Number.parseInt(price),
                    quantity: 1,
                    name: product
                }
                ],
                customer_details: {
                    first_name: username.replace(/\./g, "").replace(/\s+/g, "_")
                },
                payment_type,
                ...payment_params
            })
        });

        const result: Result = await response.json();

        let payment_code: string | null = null;

        if (Array.isArray(result.va_numbers)) {
            const matchedVA = result.va_numbers.find(va => va.bank === method);
            payment_code = matchedVA?.va_number ?? null;
        }

        if (!payment_code && result.payment_code) {
            payment_code = result.payment_code;
        }

        await prisma.transaction.create({
            data: {
                order_id: result.order_id,
                transaction_id: result.transaction_id,
                username: username,
                product: product,
                amount: Number.parseInt(result.gross_amount),
                method: method,
                qr_url: result.actions ? result.actions.find(action => action.name === "generate-qr-code")?.url : null,
                payment_code: payment_code,
                status: result.transaction_status,
                expired_time: result.expiry_time
            }
        })

        return NextResponse.json(result, { status: 201 })
    } catch (error: unknown) {
        if (error instanceof Error) {
            return NextResponse.json({
                status: 500,
                message: error.message || "An error occurred"
            })
        } else {
            return NextResponse.json({
                status: 500,
                message: "An unknown error occurred"
            })
        }
    }
}