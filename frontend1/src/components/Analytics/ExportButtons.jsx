import React from "react";
import {
  FileSpreadsheet,
  FileText,
  Printer,
  Download,
} from "lucide-react";

const ExportButtons = () => {
  const handlePDF = () => {
    alert("PDF export will be available after backend integration.");
  };

  const handleExcel = () => {
    alert("Excel export will be available after backend integration.");
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6">
      {/* Header */}

      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">
            📄 Export Reports
          </h2>

          <p className="text-slate-500 mt-1">
            Download or print meeting analytics reports.
          </p>
        </div>

        <div className="bg-indigo-100 p-3 rounded-2xl">
          <Download className="text-indigo-600" size={28} />
        </div>
      </div>

      {/* Buttons */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

        {/* PDF */}

        <button
          onClick={handlePDF}
          className="bg-red-500 hover:bg-red-600 text-white rounded-2xl p-5 transition-all duration-300 hover:scale-105"
        >
          <div className="flex flex-col items-center">

            <FileText size={38} />

            <h3 className="text-lg font-semibold mt-3">
              Download PDF
            </h3>

            <p className="text-sm mt-1 opacity-90">
              Export complete analytics report
            </p>

          </div>
        </button>

        {/* Excel */}

        <button
          onClick={handleExcel}
          className="bg-green-600 hover:bg-green-700 text-white rounded-2xl p-5 transition-all duration-300 hover:scale-105"
        >
          <div className="flex flex-col items-center">

            <FileSpreadsheet size={38} />

            <h3 className="text-lg font-semibold mt-3">
              Download Excel
            </h3>

            <p className="text-sm mt-1 opacity-90">
              Export student analytics data
            </p>

          </div>
        </button>

        {/* Print */}

        <button
          onClick={handlePrint}
          className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl p-5 transition-all duration-300 hover:scale-105"
        >
          <div className="flex flex-col items-center">

            <Printer size={38} />

            <h3 className="text-lg font-semibold mt-3">
              Print Report
            </h3>

            <p className="text-sm mt-1 opacity-90">
              Print analytics summary
            </p>

          </div>
        </button>

      </div>

      {/* Footer */}

      <div className="mt-6 bg-slate-50 border border-slate-200 rounded-2xl p-4">
        <p className="text-sm text-slate-600">
          💡 <span className="font-semibold">Note:</span> PDF and Excel export
          will be enabled after backend integration with Flask APIs.
        </p>
      </div>
    </div>
  );
};

export default ExportButtons;