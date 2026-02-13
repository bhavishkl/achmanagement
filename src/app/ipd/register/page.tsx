import { redirect } from "next/navigation";
import Link from "next/link";
import { db } from "@/db";
import { patients, ipdRegistrations, patientAttenders } from "@/db/schema";

async function registerIPDPatient(formData: FormData) {
  "use server";

  // Generate registration number
  const registrationNo = `IPD${Date.now()}`;

  // Insert patient
  const [patient] = await db
    .insert(patients)
    .values({
      registrationNo,
      name: formData.get("name") as string,
      sex: formData.get("sex") as string,
      age: parseInt(formData.get("age") as string),
      contactNo: formData.get("contactNo") as string,
      address: formData.get("address") as string,
    })
    .returning();

  // Insert IPD registration
  const admissionDateTime = formData.get("admissionDateTime") as string;
  const [ipdReg] = await db
    .insert(ipdRegistrations)
    .values({
      patientId: patient.id,
      hospitalName: formData.get("hospitalName") as string,
      doctorName: formData.get("doctorName") as string,
      wardName: formData.get("wardName") as string,
      admissionDate: new Date(admissionDateTime),
    })
    .returning();

  // Insert attender information if provided
  const attenderName = formData.get("attenderName") as string;
  if (attenderName) {
    await db.insert(patientAttenders).values({
      patientId: patient.id,
      registrationId: ipdReg.id,
      registrationType: "IPD",
      attenderName,
      relationship: formData.get("relationship") as string,
      contactNo: formData.get("attenderContactNo") as string,
    });
  }

  redirect(`/patients/${patient.id}`);
}

export default function IPDRegisterPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">
        IPD Patient Registration
      </h1>

      <form action={registerIPDPatient} className="space-y-8">
        {/* Patient Information */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Patient Information
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Patient Name *
              </label>
              <input
                type="text"
                name="name"
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Sex *
              </label>
              <select
                name="sex"
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="">Select</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Age *
              </label>
              <input
                type="number"
                name="age"
                required
                min="0"
                max="150"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Contact Number *
              </label>
              <input
                type="tel"
                name="contactNo"
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Address *
              </label>
              <textarea
                name="address"
                required
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
          </div>
        </div>

        {/* Hospital & Admission Information */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Hospital & Admission Information
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Hospital Name *
              </label>
              <input
                type="text"
                name="hospitalName"
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Doctor Name *
              </label>
              <input
                type="text"
                name="doctorName"
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Ward Name *
              </label>
              <input
                type="text"
                name="wardName"
                required
                placeholder="e.g., General Ward, ICU, Private Room"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Admission Date & Time *
              </label>
              <input
                type="datetime-local"
                name="admissionDateTime"
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
          </div>
        </div>

        {/* Attender Information */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Patient Attender Information (Optional)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Attender Name
              </label>
              <input
                type="text"
                name="attenderName"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Relationship with Patient
              </label>
              <input
                type="text"
                name="relationship"
                placeholder="e.g., Father, Mother, Spouse"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Attender Contact Number
              </label>
              <input
                type="tel"
                name="attenderContactNo"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end space-x-4">
          <Link
            href="/"
            className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition"
          >
            Cancel
          </Link>
          <button
            type="submit"
            className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition"
          >
            Register Patient
          </button>
        </div>
      </form>
    </div>
  );
}
