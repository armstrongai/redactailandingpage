"use client";

/**
 * Placeholder "Sensitive FIE Report" with highlighted PII (Names, DOBs) for the Before/After slider left side.
 */
export function FieDocumentOriginal() {
  return (
    <div className="w-full h-full min-h-[280px] sm:min-h-[320px] bg-white border border-gray-200 rounded-lg shadow-sm p-5 font-sans text-gray-800">
      <div className="text-xs text-gray-500 uppercase tracking-wider mb-3">
        Confidential — FERPA Protected
      </div>
      <h3 className="text-base font-semibold text-tli-green mb-4">
        Full Individual Evaluation (FIE) Report
      </h3>
      <div className="space-y-2 text-sm">
        <p>
          <span className="font-medium">Student Name:</span>{" "}
          <span className="bg-amber-200 px-1 rounded">Maria Rodriguez</span>
        </p>
        <p>
          <span className="font-medium">DOB:</span>{" "}
          <span className="bg-amber-200 px-1 rounded">08/14/2012</span>
        </p>
        <p>
          <span className="font-medium">Student ID:</span>{" "}
          <span className="bg-amber-200 px-1 rounded">#847291</span>
        </p>
        <p>
          <span className="font-medium">Address:</span>{" "}
          <span className="bg-amber-200 px-1 rounded">452 Oak Lane, Houston TX 77042</span>
        </p>
        <p className="pt-2 text-gray-600">
          Evaluation date: 01/15/2025. This report contains personally identifiable
          information and must be redacted before sharing with third-party tools.
        </p>
      </div>
    </div>
  );
}
