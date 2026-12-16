"use client";

export default function PrintResumeButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="fixed right-6 bottom-6 z-40 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_-10px_rgba(0,0,0,0.55)] transition duration-200 ease-out-quint hover:-translate-y-0.5 hover:bg-ink-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent print:hidden"
    >
      Print / Save as PDF
    </button>
  );
}
