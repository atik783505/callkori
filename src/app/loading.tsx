export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: "var(--bg)" }}>
      <p className="text-sm font-semibold animate-pulse" style={{ color: "var(--muted)" }}>
        CallKori লোড হচ্ছে…
      </p>
    </div>
  );
}
