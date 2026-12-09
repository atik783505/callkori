"use client";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroCTA from "@/components/HeroCTA";
import { useI18n } from "@/lib/i18n";
import { Video, Users, Link2, Shield, Zap, Monitor, ChevronRight, Check, Mic, MessageCircle, PhoneOff, Lock, UserCheck, Timer } from "lucide-react";

function Label({ children }: { children: React.ReactNode }) {
  return <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase mb-4"
    style={{ background: "var(--glow-a)", border: "1px solid var(--accent)", color: "var(--accent)" }}>{children}</div>;
}

function CallMock() {
  const tiles = [
    { n: "Samira", c: "linear-gradient(135deg,#0D9488,#10B981)" },
    { n: "Tanvir", c: "linear-gradient(135deg,#F59E0B,#F97316)" },
    { n: "Nusrat", c: "linear-gradient(135deg,#EC4899,#8B5CF6)" },
    { n: "Arif", c: "linear-gradient(135deg,#06B6D4,#0D9488)" },
  ];
  return (
    <div className="ck-card p-4 sm:p-5 float-anim" style={{ background: "var(--card)" }} aria-hidden="true">
      <div className="flex items-center justify-between mb-4">
        <span className="font-black" style={{ color: "var(--text)" }}>Meetora</span>
        <span className="text-[11px] font-bold px-2.5 py-1 rounded-full" style={{ background: "var(--glow-a)", color: "var(--green)", border: "1px solid var(--green)" }}>● LIVE · 12:34</span>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {tiles.map((t) => (
          <div key={t.n} className="rounded-2xl aspect-[4/3] flex flex-col items-center justify-center gap-2 text-white" style={{ background: t.c }}>
            <span className="w-11 h-11 rounded-full bg-white/25 flex items-center justify-center font-black text-lg">{t.n[0]}</span>
            <span className="text-xs font-semibold">{t.n}</span>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-center gap-3 mt-5">
        {[Mic, Video, MessageCircle, Monitor].map((Icon, i) => (
          <span key={i} className="w-11 h-11 rounded-full flex items-center justify-center" style={{ background: "var(--bg3)", border: "1px solid var(--border)", color: "var(--text)" }}><Icon size={17} /></span>
        ))}
        <span className="w-11 h-11 rounded-full flex items-center justify-center text-white" style={{ background: "var(--red)" }}><PhoneOff size={17} /></span>
      </div>
    </div>
  );
}

export default function HomePage() {
  const { t } = useI18n();
  const feats = [
    { icon: Video, color: "#0D9488", tk: "feat_hd", dk: "feat_hd_d" },
    { icon: Users, color: "#10B981", tk: "feat_friends", dk: "feat_friends_d" },
    { icon: Link2, color: "#F59E0B", tk: "feat_link", dk: "feat_link_d" },
    { icon: Monitor, color: "#06B6D4", tk: "feat_screen", dk: "feat_screen_d" },
    { icon: Zap, color: "#EC4899", tk: "feat_nc", dk: "feat_nc_d" },
    { icon: Shield, color: "#0D9488", tk: "feat_secure", dk: "feat_secure_d" },
  ] as const;
  const trust = [
    { icon: Lock, tk: "trust_1t", dk: "trust_1d" },
    { icon: UserCheck, tk: "trust_2t", dk: "trust_2d" },
    { icon: Timer, tk: "trust_3t", dk: "trust_3d" },
  ] as const;

  return (
    <div className="min-h-screen" style={{ background: "var(--bg)" }}>
      <Navbar />
      <section className="relative pt-32 pb-20 px-5 overflow-hidden">
        <div className="ck-glow-br" /><div className="ck-glow-tl" />
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
          <div className="fade-up">
            <div className="inline-flex px-4 py-1.5 rounded-full text-xs font-semibold mb-7"
              style={{ background: "var(--pill-bg)", border: "1px solid var(--pill-border)", color: "var(--muted2)" }}>{t("hero_badge")}</div>
            <h1 className="font-black leading-[1.05] mb-5" style={{ fontSize: "clamp(2.5rem,5.5vw,4rem)", color: "var(--text)" }}>
              {t("hero_h1a")}<br /><span className="grad-text">{t("hero_h1b")}</span>
            </h1>
            <p className="text-base sm:text-lg leading-relaxed mb-8 max-w-md" style={{ color: "var(--muted2)" }}>{t("hero_sub")}</p>
            <HeroCTA />
            <div className="flex flex-wrap gap-5 mt-7">
              {(["hero_free", "hero_nodl", "hero_enc"] as const).map((k) => (
                <span key={k} className="flex items-center gap-1.5 text-xs font-semibold" style={{ color: "var(--green)" }}><Check size={14} />{t(k)}</span>
              ))}
            </div>
          </div>
          <div className="fade-up" style={{ animationDelay: ".15s" }}><CallMock /></div>
        </div>
      </section>

      <section className="py-24 px-5" style={{ background: "var(--bg2)" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14"><Label>{t("feat_label")}</Label>
            <h2 className="font-black text-3xl sm:text-4xl mb-3" style={{ color: "var(--text)" }}>{t("feat_h")}</h2>
            <p style={{ color: "var(--muted)" }}>{t("feat_sub")}</p></div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {feats.map((f) => { const Icon = f.icon; return (
              <div key={f.tk} className="ck-card p-7" style={{ background: "var(--card)" }}>
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5" style={{ background: `${f.color}18`, border: `1px solid ${f.color}40` }}>
                  <Icon size={21} style={{ color: f.color }} /></div>
                <h3 className="font-bold mb-2" style={{ color: "var(--text)" }}>{t(f.tk)}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{t(f.dk)}</p>
              </div>); })}
          </div>
        </div>
      </section>

      <section className="py-24 px-5">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14"><Label>{t("how_label")}</Label>
            <h2 className="font-black text-3xl sm:text-4xl" style={{ color: "var(--text)" }}>{t("how_h")}</h2></div>
          <div className="grid md:grid-cols-3 gap-5">
            {([["1", "how_1t", "how_1d"], ["2", "how_2t", "how_2d"], ["3", "how_3t", "how_3d"]] as const).map(([n, tk, dk]) => (
              <div key={n} className="ck-card p-7" style={{ background: "var(--card)" }}>
                <div className="w-11 h-11 rounded-2xl flex items-center justify-center font-black text-white mb-5"
                  style={{ background: "linear-gradient(135deg,var(--accent),var(--accent2))" }}>{n}</div>
                <h3 className="font-bold mb-2" style={{ color: "var(--text)" }}>{t(tk)}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{t(dk)}</p>
              </div>))}
          </div>
        </div>
      </section>

      <section className="py-24 px-5" style={{ background: "var(--bg2)" }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14"><Label>{t("test_label")}</Label>
            <h2 className="font-black text-3xl sm:text-4xl" style={{ color: "var(--text)" }}>{t("test_h")}</h2></div>
          <div className="grid sm:grid-cols-3 gap-5">
            {trust.map((f) => { const Icon = f.icon; return (
              <div key={f.tk} className="ck-card p-7" style={{ background: "var(--card)" }}>
                <Icon size={24} className="mb-4" style={{ color: "var(--accent)" }} />
                <h3 className="font-bold mb-2" style={{ color: "var(--text)" }}>{t(f.tk)}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{t(f.dk)}</p>
              </div>); })}
          </div>
        </div>
      </section>

      <section className="py-28 px-5 relative overflow-hidden">
        <div className="ck-glow-br" style={{ opacity: 0.6 }} />
        <div className="max-w-2xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold mb-6"
            style={{ background: "var(--glow-a)", border: "1px solid var(--green)", color: "var(--green)" }}>
            <Check size={11} />{t("cta_badge")}</div>
          <h2 className="font-black mb-4" style={{ fontSize: "clamp(2rem,4vw,3rem)", color: "var(--text)" }}>{t("cta_h")}</h2>
          <p className="text-base mb-10" style={{ color: "var(--muted2)" }}>{t("cta_sub")}</p>
          <Link href="/login" className="btn-primary px-9 py-3.5 text-base inline-flex items-center gap-2">{t("cta_btn")}<ChevronRight size={18} /></Link>
        </div>
      </section>
      <Footer />
    </div>
  );
}
