"use client";

import { ReactCompareSlider } from "react-compare-slider";
import { Scan } from "lucide-react";
import { FieDocumentOriginal } from "./FieDocumentOriginal";
import { FieDocumentRedacted } from "./FieDocumentRedacted";

const handle = (
  <div
    className="flex items-center h-full cursor-ew-resize"
    style={{ pointerEvents: "none" }}
  >
    <div className="w-2 h-full bg-white/90 shrink-0" style={{ boxShadow: "0 0 4px rgba(0,0,0,0.2)" }} />
    <div className="flex shrink-0 w-12 h-12 rounded-full bg-tli-green text-white items-center justify-center border-2 border-white shadow-md">
      <Scan className="w-5 h-5" strokeWidth={2.5} />
    </div>
    <div className="w-2 h-full bg-white/90 shrink-0" style={{ boxShadow: "0 0 4px rgba(0,0,0,0.2)" }} />
  </div>
);

export function BeforeAfterSlider() {
  return (
    <div className="w-full max-w-2xl mx-auto px-4 sm:px-6">
      {/* Floating labels */}
      <div className="relative flex justify-between items-center gap-4 text-sm font-medium text-gray-600 mb-2 px-1">
        <span className="bg-white/95 backdrop-blur px-3 py-1.5 rounded-md border border-gray-200 shadow-sm shrink-0">
          Manual Effort
        </span>
        <span className="bg-white/95 backdrop-blur px-3 py-1.5 rounded-md border border-gray-200 shadow-sm shrink-0">
          Redact AI (1.2 Seconds)
        </span>
      </div>

      <div className="rounded-xl overflow-hidden border border-gray-200 shadow-lg bg-gray-50">
        <ReactCompareSlider
          itemOne={<FieDocumentOriginal />}
          itemTwo={<FieDocumentRedacted />}
          handle={handle}
          position={50}
          onlyHandleDraggable={false}
          className="min-h-[280px] sm:min-h-[320px]"
        />
      </div>
    </div>
  );
}
