"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { useTranslations } from "next-intl";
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

export default function KontaktPage() {
  const t = useTranslations("contact_page");
  const [formState, setFormState] = useState({ name: "", email: "", phone: "", date: "", time: "", guests: "2", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const hours = t.raw("hours") as Array<{ day: string; time: string }>;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      {/* ─── Hero ─── */}
      <section className="relative flex min-h-[50vh] items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-charcoal via-charcoal-light to-charcoal" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(196,30,42,0.1),transparent_70%)]" />
        <div className="absolute right-[20%] bottom-[20%] h-40 w-40 rounded-full bg-amber/5 blur-3xl" />
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className="relative z-10 text-center px-6">
          <p className="font-body text-[11px] font-semibold uppercase tracking-[0.35em] text-amber-light">{t("label")}</p>
          <h1 className="mt-4 font-display text-5xl font-light tracking-wide text-cream sm:text-6xl lg:text-7xl">{t("title")}</h1>
        </motion.div>
      </section>

      {/* ─── Content ─── */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(90,114,71,0.05),transparent_60%)]" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-12">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="grid gap-16 lg:grid-cols-2">
            {/* Left — Info */}
            <div>
              <motion.p custom={0} variants={fadeUp} className="font-body text-[11px] font-semibold uppercase tracking-[0.3em] text-amber">{t("find_us_label")}</motion.p>
              <motion.h2 custom={1} variants={fadeUp} className="mt-4 font-display text-4xl font-light tracking-wide text-cream">{t("find_us_title")}</motion.h2>

              <motion.div custom={2} variants={fadeUp} className="mt-10 space-y-6">
                <div>
                  <h3 className="font-body text-xs font-semibold uppercase tracking-[0.15em] text-cream/40">{t("address_label")}</h3>
                  <p className="mt-2 font-body text-base text-cream/70">Hauptstraße 42<br />91301 Forchheim</p>
                </div>
                <div>
                  <h3 className="font-body text-xs font-semibold uppercase tracking-[0.15em] text-cream/40">{t("phone_label")}</h3>
                  <a href="tel:+4991912345678" className="mt-2 inline-block font-body text-base text-cream/70 transition-colors hover:text-amber">09191 / 123 456 78</a>
                </div>
                <div>
                  <h3 className="font-body text-xs font-semibold uppercase tracking-[0.15em] text-cream/40">{t("email_label")}</h3>
                  <a href="mailto:hallo@anhemkitchen.de" className="mt-2 inline-block font-body text-base text-cream/70 transition-colors hover:text-amber">hallo@anhemkitchen.de</a>
                </div>
              </motion.div>

              <motion.div custom={3} variants={fadeUp} className="mt-12">
                <h3 className="font-body text-xs font-semibold uppercase tracking-[0.15em] text-cream/40">{t("hours_label")}</h3>
                <div className="mt-4 space-y-3">
                  {hours.map((h) => (
                    <div key={h.day} className="flex justify-between border-b border-border/50 pb-3">
                      <span className="font-body text-sm text-cream/70">{h.day}</span>
                      <span className={`font-body text-sm ${h.time === t("closed") ? "text-terracotta" : "text-cream/50"}`}>{h.time}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Social Media */}
              <motion.div custom={4} variants={fadeUp} className="mt-12">
                <h3 className="font-body text-xs font-semibold uppercase tracking-[0.15em] text-cream/40">{t("social_label")}</h3>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-3 border border-border bg-charcoal-light/50 px-6 py-4 transition-all duration-300 hover:border-amber/30 hover:bg-charcoal-light"
                >
                  <InstagramIcon className="h-6 w-6 text-amber" />
                  <div>
                    <p className="font-body text-sm font-semibold text-cream">@anh.em.kitchen</p>
                    <p className="font-body text-xs text-cream/40">{t("social_cta")}</p>
                  </div>
                </a>
              </motion.div>

              <motion.div custom={5} variants={fadeUp} className="mt-12">
                <div className="aspect-[16/9] w-full bg-gradient-to-br from-charcoal-light via-amber/3 to-herb/5 border border-border flex items-center justify-center">
                  <p className="font-body text-xs uppercase tracking-[0.2em] text-cream/30">{t("map_label")}</p>
                </div>
              </motion.div>
            </div>

            {/* Right — Form */}
            <motion.div custom={2} variants={fadeUp} id="reservieren">
              <p className="font-body text-[11px] font-semibold uppercase tracking-[0.3em] text-amber">{t("reserve_label")}</p>
              <h2 className="mt-4 font-display text-4xl font-light tracking-wide text-cream">{t("reserve_title")}</h2>
              <p className="mt-4 font-body text-sm text-cream/50">{t("reserve_desc")}</p>

              {submitted ? (
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="mt-10 border border-herb/30 bg-herb/10 p-10 text-center">
                  <span className="text-4xl">✓</span>
                  <h3 className="mt-4 font-display text-2xl font-medium text-cream">{t("success_title")}</h3>
                  <p className="mt-2 font-body text-sm text-cream/50">{t("success_desc")}</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-10 space-y-6">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label className="block font-body text-xs font-semibold uppercase tracking-[0.1em] text-cream/40">{t("form.name")} *</label>
                      <input type="text" required value={formState.name} onChange={(e) => setFormState({ ...formState, name: e.target.value })} className="mt-2 w-full border border-border bg-charcoal-light/50 px-4 py-3 font-body text-sm text-cream outline-none transition-colors focus:border-amber placeholder:text-cream/20" />
                    </div>
                    <div>
                      <label className="block font-body text-xs font-semibold uppercase tracking-[0.1em] text-cream/40">{t("form.email")} *</label>
                      <input type="email" required value={formState.email} onChange={(e) => setFormState({ ...formState, email: e.target.value })} className="mt-2 w-full border border-border bg-charcoal-light/50 px-4 py-3 font-body text-sm text-cream outline-none transition-colors focus:border-amber placeholder:text-cream/20" />
                    </div>
                  </div>
                  <div>
                    <label className="block font-body text-xs font-semibold uppercase tracking-[0.1em] text-cream/40">{t("form.phone")}</label>
                    <input type="tel" value={formState.phone} onChange={(e) => setFormState({ ...formState, phone: e.target.value })} className="mt-2 w-full border border-border bg-charcoal-light/50 px-4 py-3 font-body text-sm text-cream outline-none transition-colors focus:border-amber placeholder:text-cream/20" />
                  </div>
                  <div className="grid gap-6 sm:grid-cols-3">
                    <div>
                      <label className="block font-body text-xs font-semibold uppercase tracking-[0.1em] text-cream/40">{t("form.date")} *</label>
                      <input type="date" required value={formState.date} onChange={(e) => setFormState({ ...formState, date: e.target.value })} className="mt-2 w-full border border-border bg-charcoal-light/50 px-4 py-3 font-body text-sm text-cream outline-none transition-colors focus:border-amber [color-scheme:dark]" />
                    </div>
                    <div>
                      <label className="block font-body text-xs font-semibold uppercase tracking-[0.1em] text-cream/40">{t("form.time")} *</label>
                      <input type="time" required value={formState.time} onChange={(e) => setFormState({ ...formState, time: e.target.value })} className="mt-2 w-full border border-border bg-charcoal-light/50 px-4 py-3 font-body text-sm text-cream outline-none transition-colors focus:border-amber [color-scheme:dark]" />
                    </div>
                    <div>
                      <label className="block font-body text-xs font-semibold uppercase tracking-[0.1em] text-cream/40">{t("form.guests")} *</label>
                      <select required value={formState.guests} onChange={(e) => setFormState({ ...formState, guests: e.target.value })} className="mt-2 w-full border border-border bg-charcoal-light/50 px-4 py-3 font-body text-sm text-cream outline-none transition-colors focus:border-amber">
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                          <option key={n} value={n} className="bg-charcoal text-cream">{n} {n === 1 ? t("form.person") : t("form.persons")}</option>
                        ))}
                        <option value="9+" className="bg-charcoal text-cream">9+ {t("form.persons")}</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block font-body text-xs font-semibold uppercase tracking-[0.1em] text-cream/40">{t("form.message")}</label>
                    <textarea rows={4} value={formState.message} onChange={(e) => setFormState({ ...formState, message: e.target.value })} placeholder={t("form.message_placeholder")} className="mt-2 w-full resize-none border border-border bg-charcoal-light/50 px-4 py-3 font-body text-sm text-cream outline-none transition-colors focus:border-amber placeholder:text-cream/20" />
                  </div>
                  <button type="submit" className="w-full border border-amber bg-amber px-8 py-4 font-body text-xs font-semibold uppercase tracking-[0.2em] text-cream transition-all duration-300 hover:bg-amber-dark hover:border-amber-dark">
                    {t("form.submit")}
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
