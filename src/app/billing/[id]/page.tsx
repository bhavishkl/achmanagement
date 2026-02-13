import { db } from "@/db";
import {
  bills,
  billItems,
  patients,
  advancePayments,
} from "@/db/schema";
import { eq } from "drizzle-orm";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import PrintButton from "./PrintButton";

async function addAdvancePayment(formData: FormData) {
  "use server";

  const billId = parseInt(formData.get("billId") as string);
  const amount = parseFloat(formData.get("amount") as string);
  const paymentMethod = formData.get("paymentMethod") as string;
  const notes = formData.get("notes") as string;

  // Add advance payment
  await db.insert(advancePayments).values({
    billId,
    amount,
    paymentMethod,
    notes: notes || null,
  });

  // Update bill totals
  const [bill] = await db.select().from(bills).where(eq(bills.id, billId));
  const newAdvancePaid = bill.advancePaid + amount;
  const newBalanceAmount = bill.totalAmount - newAdvancePaid;

  await db
    .update(bills)
    .set({
      advancePaid: newAdvancePaid,
      balanceAmount: newBalanceAmount,
    })
    .where(eq(bills.id, billId));

  redirect(`/billing/${billId}`);
}

async function finalizeBill(formData: FormData) {
  "use server";

  const billId = parseInt(formData.get("billId") as string);

  await db
    .update(bills)
    .set({
      billType: "final",
      finalizedAt: new Date(),
    })
    .where(eq(bills.id, billId));

  redirect(`/billing/${billId}`);
}

export default async function BillDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const billId = parseInt(id);

  // Fetch bill
  const [bill] = await db.select().from(bills).where(eq(bills.id, billId));

  if (!bill) {
    notFound();
  }

  // Fetch patient
  const [patient] = await db
    .select()
    .from(patients)
    .where(eq(patients.id, bill.patientId));

  // Fetch bill items
  const items = await db
    .select()
    .from(billItems)
    .where(eq(billItems.billId, billId));

  // Fetch advance payments
  const payments = await db
    .select()
    .from(advancePayments)
    .where(eq(advancePayments.billId, billId));

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex justify-between items-center print:hidden">
        <h1 className="text-3xl font-bold text-gray-900">Bill Details</h1>
        <div className="flex items-center space-x-4">
          <PrintButton />
          <Link
            href={`/patients/${patient.id}`}
            className="px-4 py-2 text-blue-600 hover:text-blue-800"
          >
            View Patient
          </Link>
          <Link
            href="/billing"
            className="px-4 py-2 text-blue-600 hover:text-blue-800"
          >
            All Bills
          </Link>
        </div>
      </div>

      {/* Bill Header */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              Bill #{bill.id}
            </h2>
            <p className="text-gray-600">
              Created: {bill.createdAt?.toLocaleString()}
            </p>
            {bill.finalizedAt && (
              <p className="text-gray-600">
                Finalized: {bill.finalizedAt.toLocaleString()}
              </p>
            )}
          </div>
          <span
            className={`px-4 py-2 text-sm font-semibold rounded ${
              bill.billType === "final"
                ? "bg-green-100 text-green-800"
                : "bg-yellow-100 text-yellow-800"
            }`}
          >
            {bill.billType.toUpperCase()}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t pt-4">
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">
              Patient Information
            </h3>
            <p className="text-gray-700">
              <span className="font-medium">Name:</span> {patient.name}
            </p>
            <p className="text-gray-700">
              <span className="font-medium">Registration No:</span>{" "}
              {patient.registrationNo}
            </p>
            <p className="text-gray-700">
              <span className="font-medium">Contact:</span> {patient.contactNo}
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">
              Bill Information
            </h3>
            <p className="text-gray-700">
              <span className="font-medium">Registration Type:</span>{" "}
              {bill.registrationType}
            </p>
            <p className="text-gray-700">
              <span className="font-medium">Registration ID:</span>{" "}
              {bill.registrationId}
            </p>
          </div>
        </div>
      </div>

      {/* Bill Items */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Itemized Bill
        </h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Item Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Description
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">
                  Rate
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">
                  Quantity
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">
                  Amount
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {items.map((item) => (
                <tr key={item.id}>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">
                    {item.itemName}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700">
                    {item.description || "-"}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900 text-right">
                    ₹{item.rate.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900 text-right">
                    {item.quantity}
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900 text-right">
                    ₹{item.amount.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot className="bg-gray-50">
              <tr>
                <td
                  colSpan={4}
                  className="px-6 py-4 text-right text-sm font-bold text-gray-900"
                >
                  Total Amount:
                </td>
                <td className="px-6 py-4 text-right text-sm font-bold text-gray-900">
                  ₹{bill.totalAmount.toFixed(2)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      {/* Payment Summary */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Payment Summary
        </h2>
        <div className="space-y-3 text-lg">
          <div className="flex justify-between">
            <span className="font-medium">Total Amount:</span>
            <span className="font-bold">₹{bill.totalAmount.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium">Advance Paid:</span>
            <span className="font-bold text-green-600">
              -₹{bill.advancePaid.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between border-t pt-3">
            <span className="font-bold">Balance Amount:</span>
            <span
              className={`font-bold text-xl ${
                bill.balanceAmount > 0 ? "text-red-600" : "text-green-600"
              }`}
            >
              ₹{bill.balanceAmount.toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      {/* Advance Payments History */}
      {payments.length > 0 && (
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Payment History
          </h2>
          <div className="space-y-3">
            {payments.map((payment) => (
              <div
                key={payment.id}
                className="border border-gray-200 rounded-lg p-4"
              >
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Amount</p>
                    <p className="font-semibold text-gray-900">
                      ₹{payment.amount.toFixed(2)}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Payment Method</p>
                    <p className="font-semibold text-gray-900">
                      {payment.paymentMethod}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Date</p>
                    <p className="font-semibold text-gray-900">
                      {payment.paymentDate?.toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Notes</p>
                    <p className="font-semibold text-gray-900">
                      {payment.notes || "-"}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add Advance Payment Form */}
      {bill.balanceAmount > 0 && (
        <div className="bg-white p-6 rounded-lg shadow-md print:hidden">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Add Advance Payment
          </h2>
          <form action={addAdvancePayment} className="space-y-4">
            <input type="hidden" name="billId" value={bill.id} />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Amount (₹) *
                </label>
                <input
                  type="number"
                  name="amount"
                  required
                  min="0.01"
                  max={bill.balanceAmount}
                  step="0.01"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Payment Method *
                </label>
                <select
                  name="paymentMethod"
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select</option>
                  <option value="Cash">Cash</option>
                  <option value="Card">Card</option>
                  <option value="UPI">UPI</option>
                  <option value="Bank Transfer">Bank Transfer</option>
                  <option value="Cheque">Cheque</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Notes
                </label>
                <input
                  type="text"
                  name="notes"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <button
              type="submit"
              className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition"
            >
              Add Payment
            </button>
          </form>
        </div>
      )}

      {/* Finalize Bill */}
      {bill.billType === "draft" && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 print:hidden">
          <h3 className="text-lg font-semibold text-yellow-900 mb-2">
            Draft Bill
          </h3>
          <p className="text-yellow-800 mb-4">
            This bill is currently in draft status. Finalize it to make it
            official.
          </p>
          <form action={finalizeBill}>
            <input type="hidden" name="billId" value={bill.id} />
            <button
              type="submit"
              className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
            >
              Finalize Bill
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
