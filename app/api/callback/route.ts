import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
    try {
        const { transaction_status, order_id } = await request.json();

        await prisma.transaction.update({
            where: {
                order_id
            },
            data: {
                status: transaction_status
            }
        })

        return NextResponse.json({
            status: 200,
            message: "OK"
        }, { status: 200 })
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