"use client";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 px-5 text-center" style={{ background: "var(--bg)" }}>
      <h1 className="font-black text-3xl" style={{ color: "var(--text)" }}>কিছু একটা ভুল হয়েছে</h1>
      <p className="text-sm" style={{ color: "var(--muted)" }}>Something went wrong. Please try again.</p>
      <button onClick={reset} className="btn-primary px-6 py-3 text-sm">আবার চেষ্টা করুন</button>
    </div>
  );
}
