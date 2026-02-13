"use client";

export default function PrintButton() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <button
      onClick={handlePrint}
      className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition print:hidden"
    >
      🖨️ Print Bill
    </button>
  );
}
