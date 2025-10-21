import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
    try {
        const { order_id } = await request.json();

        if (!order_id) {
            return NextResponse.json({
                status: 400,
                message: "Invalid request data"
            }, { status: 400 })
        }

        const data = await prisma.transaction.findUnique({
            where: {
                order_id
            }
        })

        if (!data) {
            return NextResponse.json({
                status: 404,
                message: "Transaction not found"
            }, { status: 404 })
        }

        return NextResponse.json({
            status: 200,
            message: "Transaction found",
            data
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