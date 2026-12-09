import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = { title: "Privacy Policy — CallKori" };

export default function PrivacyPage() {
  return (
    <div style={{ background: "var(--bg)" }} className="min-h-screen">
      <Navbar />
      <main className="pt-28 pb-24 px-5 max-w-3xl mx-auto" style={{ color: "var(--text)" }}>
        <h1 className="font-black text-4xl mb-6">Privacy Policy</h1>
        <div className="space-y-4 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          <p><strong style={{ color: "var(--text)" }}>Account data.</strong> We store your name, email and a hashed password to run your account. Your email is never shown to other users in search or friend lists.</p>
          <p><strong style={{ color: "var(--text)" }}>Calls.</strong> Video and audio travel through Agora&apos;s real-time network. CallKori does not record calls.</p>
          <p><strong style={{ color: "var(--text)" }}>In-call chat.</strong> Chat messages are stored so participants can read them during the call and are automatically deleted after 24 hours.</p>
          <p><strong style={{ color: "var(--text)" }}>Rooms and invites.</strong> Invite links expire after 24 hours; ringing call invites expire after about a minute.</p>
          <p><strong style={{ color: "var(--text)" }}>Contact messages.</strong> Messages sent through the contact form are stored so we can reply.</p>
          <p>To ask about or delete your data, use the <a href="/contact" className="hover:underline" style={{ color: "var(--accent)" }}>contact page</a>.</p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
