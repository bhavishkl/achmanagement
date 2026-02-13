import { NextResponse } from "next/server";
import { db } from "@/db";
import { bills, billItems } from "@/db/schema";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      patientId,
      registrationId,
      registrationType,
      billType,
      items,
      advancePaid,
      totalAmount,
      balanceAmount,
    } = body;

    // Create bill
    const [bill] = await db
      .insert(bills)
      .values({
        patientId,
        registrationId,
        registrationType,
        billType,
        totalAmount,
        advancePaid,
        balanceAmount,
        finalizedAt: billType === "final" ? new Date() : null,
      })
      .returning();

    // Create bill items
    for (const item of items) {
      await db.insert(billItems).values({
        billId: bill.id,
        itemName: item.itemName,
        description: item.description || null,
        rate: item.rate,
        quantity: item.quantity,
        amount: item.amount,
      });
    }

    return NextResponse.json({ billId: bill.id });
  } catch (error) {
    console.error("Error creating bill:", error);
    return NextResponse.json(
      { error: "Failed to create bill" },
      { status: 500 }
    );
  }
}
