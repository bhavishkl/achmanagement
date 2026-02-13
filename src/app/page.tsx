import Link from "next/link";

export default function Home() {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Hospital Management System
        </h1>
        <p className="text-xl text-gray-600">
          OPD & IPD Registration and Billing Management
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
        <Link
          href="/opd/register"
          className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition border-t-4 border-blue-500"
        >
          <div className="text-center">
            <div className="text-4xl mb-4">🏥</div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              OPD Registration
            </h2>
            <p className="text-gray-600">
              Register outpatient department patients
            </p>
          </div>
        </Link>

        <Link
          href="/ipd/register"
          className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition border-t-4 border-green-500"
        >
          <div className="text-center">
            <div className="text-4xl mb-4">🛏️</div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              IPD Registration
            </h2>
            <p className="text-gray-600">
              Register inpatient department patients
            </p>
          </div>
        </Link>

        <Link
          href="/patients"
          className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition border-t-4 border-purple-500"
        >
          <div className="text-center">
            <div className="text-4xl mb-4">👥</div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Patient Records
            </h2>
            <p className="text-gray-600">
              View and manage patient information
            </p>
          </div>
        </Link>

        <Link
          href="/billing"
          className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition border-t-4 border-orange-500"
        >
          <div className="text-center">
            <div className="text-4xl mb-4">💰</div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Billing
            </h2>
            <p className="text-gray-600">
              Manage bills and payments
            </p>
          </div>
        </Link>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mt-12">
        <h3 className="text-lg font-semibold text-blue-900 mb-2">
          Quick Start Guide
        </h3>
        <ul className="list-disc list-inside text-blue-800 space-y-1">
          <li>Register patients through OPD or IPD registration</li>
          <li>Create itemized bills with rates and quantities</li>
          <li>Record advance payments that auto-adjust to final bills</li>
          <li>Generate draft bills and finalize when ready</li>
        </ul>
      </div>
    </div>
  );
}
