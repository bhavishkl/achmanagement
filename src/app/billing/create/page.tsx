"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

interface BillItem {
  itemName: string;
  description: string;
  rate: number;
  quantity: number;
  amount: number;
}

export default function CreateBillPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const patientId = searchParams.get("patientId");

  const [registrationType, setRegistrationType] = useState<"OPD" | "IPD">(
    "OPD"
  );
  const [registrationId, setRegistrationId] = useState("");
  const [items, setItems] = useState<BillItem[]>([
    { itemName: "", description: "", rate: 0, quantity: 1, amount: 0 },
  ]);
  const [advancePaid, setAdvancePaid] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const addItem = () => {
    setItems([
      ...items,
      { itemName: "", description: "", rate: 0, quantity: 1, amount: 0 },
    ]);
  };

  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const updateItem = (index: number, field: keyof BillItem, value: string | number) => {
    const newItems = [...items];
    newItems[index] = { ...newItems[index], [field]: value };
    
    // Calculate amount when rate or quantity changes
    if (field === "rate" || field === "quantity") {
      newItems[index].amount = newItems[index].rate * newItems[index].quantity;
    }
    
    setItems(newItems);
  };

  const totalAmount = items.reduce((sum, item) => sum + item.amount, 0);
  const balanceAmount = totalAmount - advancePaid;

  const handleSubmit = async (billType: "draft" | "final") => {
    if (!patientId || !registrationId) {
      alert("Patient ID and Registration ID are required");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/billing/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientId: parseInt(patientId),
          registrationId: parseInt(registrationId),
          registrationType,
          billType,
          items,
          advancePaid,
          totalAmount,
          balanceAmount,
        }),
      });

      if (response.ok) {
        const { billId } = await response.json();
        router.push(`/billing/${billId}`);
      } else {
        alert("Failed to create bill");
      }
    } catch (error) {
      console.error("Error creating bill:", error);
      alert("Error creating bill");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Create New Bill</h1>

      {/* Bill Information */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Bill Information
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Patient ID *
            </label>
            <input
              type="text"
              value={patientId || ""}
              disabled
              className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Registration Type *
            </label>
            <select
              value={registrationType}
              onChange={(e) =>
                setRegistrationType(e.target.value as "OPD" | "IPD")
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="OPD">OPD</option>
              <option value="IPD">IPD</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Registration ID *
            </label>
            <input
              type="number"
              value={registrationId}
              onChange={(e) => setRegistrationId(e.target.value)}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Bill Items */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-900">
            Itemized Billing
          </h2>
          <button
            type="button"
            onClick={addItem}
            className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition"
          >
            + Add Item
          </button>
        </div>

        <div className="space-y-4">
          {items.map((item, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-lg p-4 space-y-3"
            >
              <div className="flex justify-between items-start">
                <h3 className="font-medium text-gray-900">Item {index + 1}</h3>
                {items.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeItem(index)}
                    className="text-red-600 hover:text-red-800"
                  >
                    Remove
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Item Name *
                  </label>
                  <input
                    type="text"
                    value={item.itemName}
                    onChange={(e) =>
                      updateItem(index, "itemName", e.target.value)
                    }
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Rate (₹) *
                  </label>
                  <input
                    type="number"
                    value={item.rate}
                    onChange={(e) =>
                      updateItem(index, "rate", parseFloat(e.target.value) || 0)
                    }
                    required
                    min="0"
                    step="0.01"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Quantity *
                  </label>
                  <input
                    type="number"
                    value={item.quantity}
                    onChange={(e) =>
                      updateItem(index, "quantity", parseInt(e.target.value) || 1)
                    }
                    required
                    min="1"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Amount (₹)
                  </label>
                  <input
                    type="number"
                    value={item.amount.toFixed(2)}
                    disabled
                    className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <input
                  type="text"
                  value={item.description}
                  onChange={(e) =>
                    updateItem(index, "description", e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Payment Summary */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Payment Summary
        </h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Advance Paid (₹)
            </label>
            <input
              type="number"
              value={advancePaid}
              onChange={(e) => setAdvancePaid(parseFloat(e.target.value) || 0)}
              min="0"
              step="0.01"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="border-t pt-4 space-y-2">
            <div className="flex justify-between text-lg">
              <span className="font-medium">Total Amount:</span>
              <span className="font-bold">₹{totalAmount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-lg">
              <span className="font-medium">Advance Paid:</span>
              <span className="font-bold text-green-600">
                -₹{advancePaid.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between text-xl border-t pt-2">
              <span className="font-bold">Balance Amount:</span>
              <span className="font-bold text-blue-600">
                ₹{balanceAmount.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-end space-x-4">
        <button
          type="button"
          onClick={() => router.back()}
          className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition"
          disabled={isSubmitting}
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={() => handleSubmit("draft")}
          className="px-6 py-2 bg-yellow-600 text-white rounded-md hover:bg-yellow-700 transition"
          disabled={isSubmitting}
        >
          Save as Draft
        </button>
        <button
          type="button"
          onClick={() => handleSubmit("final")}
          className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
          disabled={isSubmitting}
        >
          Create Final Bill
        </button>
      </div>
    </div>
  );
}
