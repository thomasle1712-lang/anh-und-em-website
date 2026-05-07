import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { InstagramIcon } from "./InstagramIcon";

const INSTAGRAM_URL = "https://www.instagram.com/anh.em.kitchen/";

export function Footer() {
  const t = useTranslations("footer");
  const nav = useTranslations("nav");

  const links = [
    { href: "/" as const, label: nav("home") },
    { href: "/speisekarte" as const, label: nav("menu") },
    { href: "/ueber-uns" as const, label: nav("about") },
    { href: "/kontakt" as const, label: nav("contact") },
  ];

  return (
    <footer className="border-t border-cream/10 bg-charcoal text-cream/70">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-12">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <span className="font-display text-3xl font-semibold tracking-wide text-cream">
              Anh
              <span className="mx-0.5 text-amber">&amp;</span>
              Em
            </span>
            <p className="mt-1 font-body text-[10px] font-medium uppercase tracking-[0.25em] text-cream/40">
              Vietnamese Kitchen
            </p>
            <p className="mt-6 max-w-xs font-body text-sm leading-relaxed text-cream/50">
              {t("desc")}
            </p>

            {/* Social */}
            <div className="mt-6 flex items-center gap-4">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-10 w-10 items-center justify-center border border-cream/15 transition-all duration-300 hover:border-amber/50 hover:bg-amber/10"
                aria-label="Instagram"
              >
                <InstagramIcon className="h-5 w-5 text-cream/50 transition-colors duration-300 group-hover:text-amber" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-6 font-body text-[11px] font-semibold uppercase tracking-[0.2em] text-cream/40">
              {t("nav_label")}
            </h4>
            <nav className="flex flex-col gap-3">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-body text-sm text-cream/50 transition-colors hover:text-amber"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h4 className="mb-6 font-body text-[11px] font-semibold uppercase tracking-[0.2em] text-cream/40">
              {t("contact_label")}
            </h4>
            <div className="space-y-3 font-body text-sm text-cream/50">
              <p>Hauptstraße 42</p>
              <p>91301 Forchheim</p>
              <p className="pt-2">
                <a href="tel:+4991912345678" className="transition-colors hover:text-amber">
                  09191 / 123 456 78
                </a>
              </p>
              <p>
                <a href="mailto:hallo@anhemkitchen.de" className="transition-colors hover:text-amber">
                  hallo@anhemkitchen.de
                </a>
              </p>
            </div>

            {/* Instagram text link */}
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 font-body text-sm text-cream/50 transition-colors hover:text-amber"
            >
              <InstagramIcon className="h-4 w-4" />
              @anh.em.kitchen
            </a>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-cream/10 pt-8 md:flex-row">
          <p className="font-body text-xs text-cream/30">
            &copy; {new Date().getFullYear()} Anh&amp;Em Vietnamese Kitchen.{" "}
            {t("rights")}
          </p>
          <div className="flex gap-6">
            <Link href="/" className="font-body text-xs text-cream/30 transition-colors hover:text-cream/60">
              {t("imprint")}
            </Link>
            <Link href="/" className="font-body text-xs text-cream/30 transition-colors hover:text-cream/60">
              {t("privacy")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
