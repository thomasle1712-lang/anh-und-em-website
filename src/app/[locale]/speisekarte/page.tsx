"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useTranslations } from "next-intl";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

type MenuItem = {
  key: string;
  nr: string;
  price: string;
  vegan?: boolean;
  spicy?: number;
};

const menuData: Record<string, MenuItem[]> = {
  soups: [
    { key: "sup_wan_tan", nr: "1", price: "5,60" },
    { key: "sup_tom_chua", nr: "2", price: "5,60", spicy: 1 },
    { key: "sup_mien_ga", nr: "3", price: "5,60" },
    { key: "sup_ga_chua", nr: "4", price: "5,50", spicy: 1 },
  ],
  salads: [
    { key: "goi_chay", nr: "5", price: "5,60", vegan: true },
    { key: "goi_mien_pha", nr: "6", price: "6,50" },
    { key: "goi_xoai_tom", nr: "7a", price: "6,50" },
    { key: "goi_xoai_ga", nr: "7b", price: "6,50" },
    { key: "goi_du_du", nr: "8", price: "6,50", spicy: 1 },
  ],
  streetfood: [
    { key: "cha_gio_chay", nr: "10", price: "4,80", vegan: true },
    { key: "cha_gio_vn", nr: "11", price: "5,50" },
    { key: "ga_sate", nr: "12a", price: "5,50" },
    { key: "tom_sate", nr: "12b", price: "6,50" },
    { key: "wan_tan_chien", nr: "13", price: "5,50", spicy: 1 },
    { key: "chao_tom", nr: "14", price: "5,50" },
    { key: "sui_mao_nuong", nr: "15", price: "5,50" },
    { key: "goi_cuon", nr: "16", price: "6,00" },
    { key: "cha_gio_chay_v", nr: "17", price: "5,50", vegan: true },
    { key: "goi_cuon_chay", nr: "19", price: "5,00", vegan: true },
  ],
  specialties: [
    { key: "bun_bo_nuong", nr: "20", price: "14,50", spicy: 1 },
    { key: "bun_cha_gio", nr: "21", price: "13,90", spicy: 1 },
    { key: "pho_bo", nr: "22", price: "13,90" },
    { key: "hu_tieu", nr: "23", price: "14,80", spicy: 1 },
    { key: "bun_bo_hue", nr: "24", price: "14,80", spicy: 2 },
  ],
  vegetarian: [
    { key: "hu_tieu_chay", nr: "25", price: "13,20", vegan: true },
    { key: "rau_xao_chay", nr: "27", price: "12,50", vegan: true },
    { key: "mi_xao_chay_v", nr: "32", price: "12,50", vegan: true },
    { key: "tofu_curry", nr: "34", price: "13,20", vegan: true, spicy: 1 },
  ],
  chicken: [
    { key: "ga_cari", nr: "50", price: "13,90", spicy: 1 },
    { key: "ga_chua_ngot", nr: "51", price: "13,90" },
    { key: "ga_thap_cam", nr: "52", price: "13,90" },
    { key: "mi_xao_ga", nr: "53", price: "13,90", spicy: 1 },
  ],
  pork: [
    { key: "heo_bat_bao", nr: "30", price: "14,50", spicy: 1 },
    { key: "heo_thap_cam", nr: "31", price: "14,50" },
  ],
  beef: [
    { key: "bo_bat_bao", nr: "40", price: "14,80", spicy: 1 },
    { key: "bo_thap_cam", nr: "41", price: "14,80" },
  ],
  duck: [
    { key: "vit_cari", nr: "60", price: "14,90", spicy: 1 },
    { key: "vit_chua_ngot", nr: "61", price: "14,90" },
    { key: "vit_dau_phong", nr: "62", price: "15,90", spicy: 1 },
    { key: "mi_vit", nr: "63", price: "14,90", spicy: 1 },
    { key: "vit_mango", nr: "64", price: "15,90" },
    { key: "vit_thap_cam", nr: "65", price: "14,90" },
    { key: "vit_bat_bao", nr: "66", price: "14,90", spicy: 1 },
  ],
  seafood: [
    { key: "chum_chep", nr: "70", price: "17,50", spicy: 1 },
    { key: "tom_chua_ngot", nr: "71", price: "17,90" },
    { key: "do_bien", nr: "73", price: "19,30", spicy: 1 },
  ],
  desserts: [
    { key: "chuoi_chien", nr: "80", price: "4,60" },
    { key: "chuoi_dua", nr: "81", price: "5,10" },
    { key: "dua_chien", nr: "83", price: "4,60" },
  ],
  lunch: [
    { key: "m_mi_xao_chay", nr: "M1", price: "9,80", vegan: true },
    { key: "m_mi_xao_ga", nr: "M2", price: "10,90", spicy: 1 },
    { key: "m_pho_xao_ga", nr: "M3", price: "10,90", spicy: 1 },
    { key: "m_com_chien_ga", nr: "M4", price: "10,90" },
    { key: "m_ga_cari", nr: "M5", price: "10,90", spicy: 1 },
    { key: "m_ga_chua_ngot", nr: "M6", price: "10,90" },
    { key: "m_ga_thap_cam", nr: "M7", price: "10,90" },
    { key: "m_ga_bat_bao", nr: "M8", price: "11,50", spicy: 1 },
    { key: "m_bo_thap_cam", nr: "M9", price: "11,50" },
    { key: "m_vit_thap_cam", nr: "M10", price: "12,50" },
    { key: "m_vit_cari", nr: "M11", price: "12,50", spicy: 1 },
    { key: "m_vit_bat_bao", nr: "M12", price: "12,50", spicy: 1 },
    { key: "m_vit_chua_ngot", nr: "M13", price: "12,50" },
  ],
};

const categoryOrder = [
  "lunch",
  "soups",
  "salads",
  "streetfood",
  "specialties",
  "vegetarian",
  "chicken",
  "pork",
  "beef",
  "duck",
  "seafood",
  "desserts",
];

export default function SpeisekartePage() {
  const t = useTranslations("menu_page");
  const [activeCategory, setActiveCategory] = useState(categoryOrder[0]);

  return (
    <>
      {/* ─── Hero ─── */}
      <section className="relative flex min-h-[50vh] items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-charcoal via-charcoal-light to-charcoal" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(196,30,42,0.1),transparent_70%)]" />
        <div className="absolute right-[15%] top-[20%] h-48 w-48 rounded-full bg-amber/5 blur-3xl" />
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className="relative z-10 text-center px-6">
          <p className="font-body text-[11px] font-semibold uppercase tracking-[0.35em] text-amber-light">{t("label")}</p>
          <h1 className="mt-4 font-display text-5xl font-light tracking-wide text-cream sm:text-6xl lg:text-7xl">{t("title")}</h1>
          <p className="mx-auto mt-4 max-w-md font-body text-sm text-cream/40">{t("allergy_note")}</p>
        </motion.div>
      </section>

      {/* ─── Menu ─── */}
      <section className="relative py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(196,30,42,0.04),transparent_50%)]" />
        <div className="relative mx-auto max-w-5xl px-6 lg:px-12">
          {/* Category tabs */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.6 }} className="mb-12 flex flex-wrap justify-center gap-2">
            {categoryOrder.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2.5 font-body text-[10px] font-semibold uppercase tracking-[0.15em] transition-all duration-300 sm:px-5 sm:text-xs ${
                  activeCategory === cat
                    ? "border border-amber bg-amber text-cream"
                    : "border border-border bg-charcoal-light/50 text-cream/50 hover:border-amber/30 hover:text-cream/80"
                }`}
              >
                {t(`categories.${cat}`)}
              </button>
            ))}
          </motion.div>

          {/* Lunch note */}
          <AnimatePresence mode="wait">
            {activeCategory === "lunch" && (
              <motion.p
                key="lunch-note"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mb-8 text-center font-body text-sm text-cream/40 italic"
              >
                {t("lunch_note")}
              </motion.p>
            )}
          </AnimatePresence>

          {/* Menu items */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0 }}
              className="space-y-1"
            >
              <h2 className="mb-8 text-center font-display text-3xl font-light tracking-wide text-cream">
                {t(`categories.${activeCategory}`)}
              </h2>
              {menuData[activeCategory].map((item, i) => (
                <motion.div key={item.key} custom={i} variants={fadeUp} className="group flex items-start justify-between border-b border-border/50 py-5 transition-colors hover:border-amber/30">
                  <div className="flex-1 pr-6">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-body text-xs font-bold text-amber/50 tabular-nums min-w-[2rem]">{item.nr}</span>
                      <h3 className="font-display text-lg font-medium text-cream sm:text-xl">{t(`items.${item.key}.name`)}</h3>
                      {item.vegan && (
                        <span className="inline-flex h-5 w-5 items-center justify-center bg-herb/20 font-body text-[9px] font-bold text-herb-light">V</span>
                      )}
                      {item.spicy && (
                        <span className="font-body text-xs text-terracotta">{"🌶".repeat(item.spicy)}</span>
                      )}
                    </div>
                    <p className="mt-1 pl-[2rem] font-body text-sm leading-relaxed text-cream/40">{t(`items.${item.key}.desc`)}</p>
                  </div>
                  <span className="flex-shrink-0 pt-0.5 font-display text-lg font-medium text-amber">{item.price} €</span>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Legend */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 font-body text-xs text-cream/40">
            <span className="flex items-center gap-1.5">
              <span className="inline-flex h-5 w-5 items-center justify-center bg-herb/20 text-[9px] font-bold text-herb-light">V</span>
              {t("vegan_label")}
            </span>
            <span className="flex items-center gap-1.5">🌶 {t("spicy_label")}</span>
          </div>

          {/* Allergen info */}
          <div className="mt-8 border-t border-border/50 pt-6">
            <p className="text-center font-body text-[11px] leading-relaxed text-cream/30">
              {t("allergen_note")}
            </p>
            <p className="mt-2 text-center font-body text-[10px] leading-relaxed text-cream/20">
              {t("allergens")}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
