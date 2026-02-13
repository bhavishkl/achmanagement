import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hospital Management System",
  description: "OPD and IPD Registration & Billing System",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-gray-50">
        <nav className="bg-blue-600 text-white shadow-lg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <Link href="/" className="text-xl font-bold">
                Hospital Management System
              </Link>
              <div className="flex space-x-4">
                <Link
                  href="/opd/register"
                  className="px-4 py-2 rounded hover:bg-blue-700 transition"
                >
                  OPD Registration
                </Link>
                <Link
                  href="/ipd/register"
                  className="px-4 py-2 rounded hover:bg-blue-700 transition"
                >
                  IPD Registration
                </Link>
                <Link
                  href="/patients"
                  className="px-4 py-2 rounded hover:bg-blue-700 transition"
                >
                  Patients
                </Link>
                <Link
                  href="/billing"
                  className="px-4 py-2 rounded hover:bg-blue-700 transition"
                >
                  Billing
                </Link>
              </div>
            </div>
          </div>
        </nav>
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>
      </body>
    </html>
  );
}
