import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = { title: "Terms of Service — CallKori" };

export default function TermsPage() {
  return (
    <div style={{ background: "var(--bg)" }} className="min-h-screen">
      <Navbar />
      <main className="pt-28 pb-24 px-5 max-w-3xl mx-auto" style={{ color: "var(--text)" }}>
        <h1 className="font-black text-4xl mb-6">Terms of Service</h1>
        <div className="space-y-4 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          <p>CallKori is a free video calling service. By creating an account you agree to use it lawfully and respectfully.</p>
          <p><strong style={{ color: "var(--text)" }}>Acceptable use.</strong> Do not harass other users, send spam call invites, or attempt to join calls you were not invited to. Accounts that abuse the service may be removed.</p>
          <p><strong style={{ color: "var(--text)" }}>Invite links.</strong> Anyone with your invite link can join that room while the link is valid (24 hours). Share links only with people you trust.</p>
          <p><strong style={{ color: "var(--text)" }}>Availability.</strong> CallKori is provided &quot;as is&quot; without guarantees of uptime or call quality. Features may change as the product develops.</p>
          <p><strong style={{ color: "var(--text)" }}>Paid plans.</strong> Pro and Business plans are not available yet. No payment is collected on this site today.</p>
          <p>Questions: use the <a href="/contact" className="hover:underline" style={{ color: "var(--accent)" }}>contact page</a>.</p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
