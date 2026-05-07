"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { InstagramIcon } from "@/components/InstagramIcon";

const INSTAGRAM_URL = "https://www.instagram.com/anh.em.kitchen/";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export default function HomePage() {
  const t = useTranslations();
  const highlights = [
    { title: t("highlights.pho_title"), desc: t("highlights.pho_desc"), accent: "bg-amber/10", icon: "🍜" },
    { title: t("highlights.goi_title"), desc: t("highlights.goi_desc"), accent: "bg-herb/10", icon: "🥢" },
    { title: t("highlights.family_title"), desc: t("highlights.family_desc"), accent: "bg-terracotta/10", icon: "👨‍👩‍👧‍👦" },
  ];

  const testimonials = t.raw("testimonials.items") as Array<{ name: string; text: string }>;

  return (
    <>
      {/* ─── Hero ─── */}
      <section className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-charcoal via-charcoal-light to-charcoal" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(196,30,42,0.15),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(90,114,71,0.1),transparent_60%)]" />
        <div className="absolute right-[10%] top-[15%] h-72 w-72 rounded-full bg-amber/5 blur-3xl" />
        <div className="absolute bottom-[20%] left-[5%] h-48 w-48 rounded-full bg-herb/5 blur-2xl" />

        <div className="relative z-10 px-6 text-center">
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="font-body text-[11px] font-semibold uppercase tracking-[0.35em] text-amber-light">
            {t("hero.welcome")}
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }} className="mt-6 font-display text-7xl font-light tracking-wide text-cream sm:text-8xl lg:text-9xl">
            Anh{" "}
            <span className="inline-block text-amber transition-transform duration-700 hover:rotate-12 hover:scale-110">&amp;</span>{" "}
            Em
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.7 }} className="mt-3 font-body text-[11px] font-medium uppercase tracking-[0.4em] text-cream/40">
            {t("hero.subtitle")}
          </motion.p>
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.9 }} className="mx-auto mt-8 max-w-lg font-body text-base leading-relaxed text-cream/50">
            {t("hero.desc")}<br />{t("hero.desc2")}
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.1 }} className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link href="/speisekarte" className="border border-amber bg-amber px-8 py-3.5 font-body text-xs font-semibold uppercase tracking-[0.2em] text-cream transition-all duration-300 hover:bg-amber-dark hover:border-amber-dark">
              {t("hero.cta_menu")}
            </Link>
            <Link href="/kontakt#reservieren" className="border border-cream/25 px-8 py-3.5 font-body text-xs font-semibold uppercase tracking-[0.2em] text-cream/70 transition-all duration-300 hover:border-cream/60 hover:text-cream">
              {t("hero.cta_reserve")}
            </Link>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8, duration: 1 }} className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }} className="h-10 w-[1px] bg-gradient-to-b from-cream/0 via-cream/30 to-cream/0" />
        </motion.div>
      </section>

      {/* ─── Highlights ─── */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(196,30,42,0.06),transparent_60%)]" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-12">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="text-center">
            <motion.p custom={0} variants={fadeUp} className="font-body text-[11px] font-semibold uppercase tracking-[0.3em] text-amber">{t("highlights.label")}</motion.p>
            <motion.h2 custom={1} variants={fadeUp} className="mt-4 font-display text-4xl font-light tracking-wide text-cream sm:text-5xl lg:text-6xl">{t("highlights.title")}</motion.h2>
            <motion.p custom={2} variants={fadeUp} className="mx-auto mt-6 max-w-xl font-body text-base leading-relaxed text-cream/50">{t("highlights.desc")}</motion.p>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }} className="mt-16 grid gap-8 md:grid-cols-3">
            {highlights.map((item, i) => (
              <motion.div key={item.title} custom={i + 3} variants={fadeUp} className="group relative overflow-hidden border border-border bg-charcoal-light/50 p-8 transition-all duration-500 hover:border-amber/30 hover:shadow-[0_8px_30px_rgba(196,30,42,0.08)]">
                <div className={`mb-6 flex h-16 w-16 items-center justify-center text-3xl ${item.accent} transition-transform duration-500 group-hover:scale-110`}>{item.icon}</div>
                <h3 className="font-display text-2xl font-medium text-cream">{item.title}</h3>
                <p className="mt-3 font-body text-sm leading-relaxed text-cream/50">{item.desc}</p>
                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-amber transition-all duration-700 group-hover:w-full" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── About Teaser ─── */}
      <section className="relative overflow-hidden py-24 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal-light/30 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-12">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="grid items-center gap-16 lg:grid-cols-2">
            <motion.div custom={0} variants={fadeUp} className="relative">
              <div className="aspect-[4/5] w-full bg-gradient-to-br from-charcoal-light via-amber/5 to-herb/5 border border-border" />
              <div className="absolute -bottom-4 -right-4 h-24 w-24 border border-amber/20 bg-amber/5" />
              <div className="absolute -top-4 -left-4 h-16 w-16 border border-herb/20 bg-herb/5" />
              <p className="absolute inset-0 flex items-center justify-center font-body text-xs uppercase tracking-[0.2em] text-cream/30">{t("about_teaser.photo_label")}</p>
            </motion.div>
            <div>
              <motion.p custom={1} variants={fadeUp} className="font-body text-[11px] font-semibold uppercase tracking-[0.3em] text-amber">{t("about_teaser.label")}</motion.p>
              <motion.h2 custom={2} variants={fadeUp} className="mt-4 font-display text-4xl font-light tracking-wide text-cream lg:text-5xl">
                {t("about_teaser.title_line1")}<br />{t("about_teaser.title_line2")}
              </motion.h2>
              <motion.p custom={3} variants={fadeUp} className="mt-6 font-body text-base leading-[1.8] text-cream/50">{t("about_teaser.p1")}</motion.p>
              <motion.p custom={4} variants={fadeUp} className="mt-4 font-body text-base leading-[1.8] text-cream/50">{t("about_teaser.p2")}</motion.p>
              <motion.div custom={5} variants={fadeUp}>
                <Link href="/ueber-uns" className="mt-8 inline-flex items-center gap-2 font-body text-sm font-semibold uppercase tracking-[0.15em] text-cream transition-colors hover:text-amber">
                  {t("about_teaser.link")} <span>→</span>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── Testimonials ─── */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(90,114,71,0.06),transparent_60%)]" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-12">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="text-center">
            <motion.p custom={0} variants={fadeUp} className="font-body text-[11px] font-semibold uppercase tracking-[0.3em] text-amber">{t("testimonials.label")}</motion.p>
            <motion.h2 custom={1} variants={fadeUp} className="mt-4 font-display text-4xl font-light tracking-wide text-cream sm:text-5xl">{t("testimonials.title")}</motion.h2>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }} className="mt-16 grid gap-8 md:grid-cols-3">
            {testimonials.map((item, i) => (
              <motion.blockquote key={item.name} custom={i + 2} variants={fadeUp} className="border border-border bg-charcoal-light/50 p-8">
                <div className="mb-4 flex gap-0.5 text-amber">
                  {Array.from({ length: 5 }).map((_, j) => (<span key={j} className="text-sm">★</span>))}
                </div>
                <p className="font-display text-lg font-light italic leading-relaxed text-cream/70">&ldquo;{item.text}&rdquo;</p>
                <p className="mt-6 font-body text-xs font-semibold uppercase tracking-[0.15em] text-cream/40">— {item.name}</p>
              </motion.blockquote>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── Instagram ─── */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal-light/20 to-transparent" />
        <div className="relative mx-auto max-w-3xl px-6 text-center lg:px-12">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <motion.p custom={0} variants={fadeUp} className="font-body text-[11px] font-semibold uppercase tracking-[0.3em] text-amber">{t("instagram.label")}</motion.p>
            <motion.h2 custom={1} variants={fadeUp} className="mt-4 font-display text-4xl font-light tracking-wide text-cream sm:text-5xl">{t("instagram.title")}</motion.h2>
            <motion.p custom={2} variants={fadeUp} className="mx-auto mt-6 max-w-lg font-body text-base text-cream/50">{t("instagram.desc")}</motion.p>

            {/* Instagram grid placeholder */}
            <motion.div custom={3} variants={fadeUp} className="mt-12 grid grid-cols-3 gap-3 sm:gap-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <a
                  key={i}
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative aspect-square overflow-hidden border border-border bg-charcoal-light/50 transition-all duration-500 hover:border-amber/30"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-amber/5 to-herb/5 transition-opacity duration-500 group-hover:opacity-0" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <InstagramIcon className="h-8 w-8 text-amber/70" />
                  </div>
                </a>
              ))}
            </motion.div>

            <motion.div custom={4} variants={fadeUp}>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-10 inline-flex items-center gap-3 border border-cream/25 px-8 py-3.5 font-body text-xs font-semibold uppercase tracking-[0.2em] text-cream/70 transition-all duration-300 hover:border-amber/50 hover:text-cream"
              >
                <InstagramIcon className="h-4 w-4" />
                @anh.em.kitchen
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="relative overflow-hidden py-24 lg:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(196,30,42,0.08),transparent_70%)]" />
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="relative z-10 mx-auto max-w-3xl px-6 text-center">
          <motion.h2 custom={0} variants={fadeUp} className="font-display text-4xl font-light tracking-wide text-cream sm:text-5xl lg:text-6xl">
            {t("cta.title_line1")} <br />{t("cta.title_line2")}
          </motion.h2>
          <motion.p custom={1} variants={fadeUp} className="mx-auto mt-6 max-w-lg font-body text-base text-cream/50">{t("cta.desc")}</motion.p>
          <motion.div custom={2} variants={fadeUp} className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link href="/kontakt#reservieren" className="border border-amber bg-amber px-8 py-3.5 font-body text-xs font-semibold uppercase tracking-[0.2em] text-cream transition-all duration-300 hover:bg-amber-dark hover:border-amber-dark">{t("cta.reserve")}</Link>
            <Link href="/speisekarte" className="border border-cream/25 px-8 py-3.5 font-body text-xs font-semibold uppercase tracking-[0.2em] text-cream/70 transition-all duration-300 hover:border-cream/60 hover:text-cream">{t("cta.menu")}</Link>
          </motion.div>
        </motion.div>
      </section>
    </>
  );
}
