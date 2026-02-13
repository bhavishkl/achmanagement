import { db } from "@/db";
import {
  patients,
  opdRegistrations,
  ipdRegistrations,
  patientAttenders,
  bills,
} from "@/db/schema";
import { eq } from "drizzle-orm";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function PatientProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const patientId = parseInt(id);

  // Fetch patient details
  const [patient] = await db
    .select()
    .from(patients)
    .where(eq(patients.id, patientId));

  if (!patient) {
    notFound();
  }

  // Fetch OPD registrations
  const opdRegs = await db
    .select()
    .from(opdRegistrations)
    .where(eq(opdRegistrations.patientId, patientId));

  // Fetch IPD registrations
  const ipdRegs = await db
    .select()
    .from(ipdRegistrations)
    .where(eq(ipdRegistrations.patientId, patientId));

  // Fetch attenders
  const attenders = await db
    .select()
    .from(patientAttenders)
    .where(eq(patientAttenders.patientId, patientId));

  // Fetch bills
  const patientBills = await db
    .select()
    .from(bills)
    .where(eq(bills.patientId, patientId));

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Patient Profile</h1>
        <Link
          href="/patients"
          className="px-4 py-2 text-blue-600 hover:text-blue-800"
        >
          ← Back to Patients
        </Link>
      </div>

      {/* Patient Information */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Patient Information
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <p className="text-sm text-gray-600">Registration No.</p>
            <p className="font-semibold text-gray-900">
              {patient.registrationNo}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Name</p>
            <p className="font-semibold text-gray-900">{patient.name}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Sex</p>
            <p className="font-semibold text-gray-900">{patient.sex}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Age</p>
            <p className="font-semibold text-gray-900">{patient.age} years</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Contact Number</p>
            <p className="font-semibold text-gray-900">{patient.contactNo}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Registration Date</p>
            <p className="font-semibold text-gray-900">
              {patient.createdAt?.toLocaleDateString()}
            </p>
          </div>
          <div className="md:col-span-2 lg:col-span-3">
            <p className="text-sm text-gray-600">Address</p>
            <p className="font-semibold text-gray-900">{patient.address}</p>
          </div>
        </div>
      </div>

      {/* OPD Registrations */}
      {opdRegs.length > 0 && (
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            OPD Registrations
          </h2>
          <div className="space-y-4">
            {opdRegs.map((reg) => (
              <div
                key={reg.id}
                className="border border-gray-200 rounded-lg p-4"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Hospital</p>
                    <p className="font-semibold text-gray-900">
                      {reg.hospitalName}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Doctor</p>
                    <p className="font-semibold text-gray-900">
                      {reg.doctorName}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Registration Date</p>
                    <p className="font-semibold text-gray-900">
                      {reg.registrationDate?.toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* IPD Registrations */}
      {ipdRegs.length > 0 && (
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            IPD Registrations
          </h2>
          <div className="space-y-4">
            {ipdRegs.map((reg) => (
              <div
                key={reg.id}
                className="border border-gray-200 rounded-lg p-4"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Hospital</p>
                    <p className="font-semibold text-gray-900">
                      {reg.hospitalName}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Doctor</p>
                    <p className="font-semibold text-gray-900">
                      {reg.doctorName}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Ward</p>
                    <p className="font-semibold text-gray-900">
                      {reg.wardName}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Admission Date</p>
                    <p className="font-semibold text-gray-900">
                      {reg.admissionDate?.toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Attender Information */}
      {attenders.length > 0 && (
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Patient Attenders
          </h2>
          <div className="space-y-4">
            {attenders.map((attender) => (
              <div
                key={attender.id}
                className="border border-gray-200 rounded-lg p-4"
              >
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Attender Name</p>
                    <p className="font-semibold text-gray-900">
                      {attender.attenderName}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Relationship</p>
                    <p className="font-semibold text-gray-900">
                      {attender.relationship}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Contact Number</p>
                    <p className="font-semibold text-gray-900">
                      {attender.contactNo}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Registration Type</p>
                    <p className="font-semibold text-gray-900">
                      {attender.registrationType}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Bills */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-900">Bills</h2>
          <Link
            href={`/billing/create?patientId=${patientId}`}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
          >
            Create New Bill
          </Link>
        </div>
        {patientBills.length > 0 ? (
          <div className="space-y-4">
            {patientBills.map((bill) => (
              <Link
                key={bill.id}
                href={`/billing/${bill.id}`}
                className="block border border-gray-200 rounded-lg p-4 hover:border-blue-500 transition"
              >
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Bill ID</p>
                    <p className="font-semibold text-gray-900">#{bill.id}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Type</p>
                    <p className="font-semibold text-gray-900">
                      {bill.registrationType}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Status</p>
                    <span
                      className={`inline-block px-2 py-1 text-xs font-semibold rounded ${
                        bill.billType === "final"
                          ? "bg-green-100 text-green-800"
                          : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {bill.billType.toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Total Amount</p>
                    <p className="font-semibold text-gray-900">
                      ₹{bill.totalAmount.toFixed(2)}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Balance</p>
                    <p className="font-semibold text-gray-900">
                      ₹{bill.balanceAmount.toFixed(2)}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-gray-600">No bills created yet.</p>
        )}
      </div>
    </div>
  );
}
