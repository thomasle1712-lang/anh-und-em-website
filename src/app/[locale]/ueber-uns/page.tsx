"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export default function UeberUnsPage() {
  const t = useTranslations("about_page");
  const values = t.raw("values") as Array<{ title: string; desc: string; icon: string }>;

  return (
    <>
      {/* ─── Hero ─── */}
      <section className="relative flex min-h-[50vh] items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-charcoal via-charcoal-light to-charcoal" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(90,114,71,0.12),transparent_70%)]" />
        <div className="absolute left-[10%] top-[25%] h-56 w-56 rounded-full bg-herb/5 blur-3xl" />
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className="relative z-10 text-center px-6">
          <p className="font-body text-[11px] font-semibold uppercase tracking-[0.35em] text-amber-light">{t("label")}</p>
          <h1 className="mt-4 font-display text-5xl font-light tracking-wide text-cream sm:text-6xl lg:text-7xl">{t("title")}</h1>
        </motion.div>
      </section>

      {/* ─── Story ─── */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(196,30,42,0.05),transparent_60%)]" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-12">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="grid items-center gap-16 lg:grid-cols-2">
            <div>
              <motion.p custom={0} variants={fadeUp} className="font-body text-[11px] font-semibold uppercase tracking-[0.3em] text-amber">{t("meaning_label")}</motion.p>
              <motion.h2 custom={1} variants={fadeUp} className="mt-4 font-display text-4xl font-light tracking-wide text-cream lg:text-5xl">{t("meaning_title")}</motion.h2>
              <motion.p custom={2} variants={fadeUp} className="mt-2 font-display text-xl font-light italic text-cream/40">{t("meaning_subtitle")}</motion.p>
              <motion.p custom={3} variants={fadeUp} className="mt-8 font-body text-base leading-[1.9] text-cream/50">{t("story_p1")}</motion.p>
              <motion.p custom={4} variants={fadeUp} className="mt-4 font-body text-base leading-[1.9] text-cream/50">{t("story_p2")}</motion.p>
              <motion.p custom={5} variants={fadeUp} className="mt-4 font-body text-base leading-[1.9] text-cream/50">{t("story_p3")}</motion.p>
            </div>
            <motion.div custom={1} variants={fadeUp} className="relative">
              <div className="aspect-[3/4] w-full bg-gradient-to-br from-charcoal-light via-herb/5 to-amber/5 border border-border" />
              <div className="absolute -bottom-6 -left-6 h-32 w-32 border border-amber/20 bg-amber/5" />
              <p className="absolute inset-0 flex items-center justify-center font-body text-xs uppercase tracking-[0.2em] text-cream/30">{t("photo_label")}</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ─── Values ─── */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal-light/30 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-12">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="text-center">
            <motion.p custom={0} variants={fadeUp} className="font-body text-[11px] font-semibold uppercase tracking-[0.3em] text-amber">{t("values_label")}</motion.p>
            <motion.h2 custom={1} variants={fadeUp} className="mt-4 font-display text-4xl font-light tracking-wide text-cream sm:text-5xl">{t("values_title")}</motion.h2>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }} className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <motion.div key={v.title} custom={i + 2} variants={fadeUp} className="group border border-border bg-charcoal-light/50 p-8 text-center transition-all duration-500 hover:border-amber/30">
                <span className="text-4xl">{v.icon}</span>
                <h3 className="mt-5 font-display text-xl font-medium text-cream">{v.title}</h3>
                <p className="mt-3 font-body text-sm leading-relaxed text-cream/50">{v.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── Philosophy ─── */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(90,114,71,0.06),transparent_60%)]" />
        <div className="relative mx-auto max-w-3xl px-6 text-center lg:px-12">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <motion.p custom={0} variants={fadeUp} className="font-body text-[11px] font-semibold uppercase tracking-[0.3em] text-amber">{t("philosophy_label")}</motion.p>
            <motion.h2 custom={1} variants={fadeUp} className="mt-4 font-display text-4xl font-light tracking-wide text-cream sm:text-5xl">{t("philosophy_title")}</motion.h2>
            <motion.p custom={2} variants={fadeUp} className="mt-8 font-body text-base leading-[1.9] text-cream/50">{t("philosophy_p1")}</motion.p>
            <motion.p custom={3} variants={fadeUp} className="mt-4 font-body text-base leading-[1.9] text-cream/50">{t("philosophy_p2")}</motion.p>
          </motion.div>
        </div>
      </section>
    </>
  );
}
