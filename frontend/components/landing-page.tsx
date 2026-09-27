"use client";

import Link from "next/link";
import styles from "./landing-page.module.css";
import { LanguageToggle } from "@/components/language-toggle";
import { Wordmark } from "@/components/wordmark";
import { useI18n } from "@/lib/i18n";

type PortalLink = {
  href: string;
  label: { en: string; bn: string };
  description: { en: string; bn: string };
};

const PORTALS: readonly PortalLink[] = [
  {
    href: "/citizen",
    label: { en: "Citizen", bn: "নাগরিক" },
    description: {
      en: "Apply for legal aid, track your case, and receive notifications.",
      bn: "আইনি সহায়তার জন্য আবেদন করুন, মামলা ট্র্যাক করুন এবং বিজ্ঞপ্তি পান।",
    },
  },
  {
    href: "/dlo",
    label: { en: "DLO", bn: "ডিএলও" },
    description: {
      en: "District Legal Aid Officer — review applications and record decisions.",
      bn: "জেলা লিগ্যাল এইড কর্মকর্তা — আবেদন যাচাই ও সিদ্ধান্ত নথিভুক্ত করুন।",
    },
  },
  {
    href: "/dlo-stuff",
    label: { en: "DLO Staff", bn: "ডিএলও স্টাফ" },
    description: {
      en: "Office staff — intake, filing, scheduling, and records.",
      bn: "অফিস স্টাফ — গ্রহণ, ফাইলিং, সময়সূচী ও রেকর্ড।",
    },
  },
  {
    href: "/lawyer",
    label: { en: "Lawyer", bn: "আইনজীবী" },
    description: {
      en: "Panel lawyer — manage assigned cases and hearing reports.",
      bn: "প্যানেল আইনজীবী — নিয়োজিত মামলা ও শুনানির প্রতিবেদন পরিচালনা।",
    },
  },
  {
    href: "/mediator",
    label: { en: "Mediator", bn: "মধ্যস্থতাকারী" },
    description: {
      en: "Mediator — conduct mediation on assigned disputes.",
      bn: "মধ্যস্থতাকারী — নিয়োজিত বিরোধে মধ্যস্থতা পরিচালনা।",
    },
  },
  {
    href: "/udc",
    label: { en: "UDC", bn: "ইউডিসি" },
    description: {
      en: "Union Digital Centre — assist applicants and manage drafts.",
      bn: "ইউনিয়ন ডিজিটাল সেন্টার — আবেদনকারীদের সহায়তা ও খসড়া ব্যবস্থাপনা।",
    },
  },
  {
    href: "/device",
    label: { en: "Device", bn: "ডিভাইস" },
    description: {
      en: "Shared device sign-in for an assisted kiosk.",
      bn: "সহায়তামূলক কিয়স্কের জন্য শেয়ার্ড ডিভাইস প্রবেশ।",
    },
  },
];

export function LandingPage() {
  const { lang, t } = useI18n();
  const title = lang === "bn" ? "পোর্টাল নির্বাচন করুন" : "Choose a portal";
  const subtitle =
    lang === "bn"
      ? "আপনার ভূমিকা অনুযায়ী পোর্টালে প্রবেশ করুন।"
      : "Sign in to the portal that matches your role.";

  return (
    <main className={styles.page}>
      <div className={styles.shell}>
        <header className={styles.headerRow}>
          <Wordmark />
          <LanguageToggle />
        </header>

        <section className={styles.intro}>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.supporting}>{subtitle}</p>
        </section>

        <nav aria-label={lang === "bn" ? "পোর্টাল নির্বাচন" : "Portal selection"}>
          <ul className={styles.grid}>
            {PORTALS.map((portal) => (
              <li key={portal.href} className={styles.cell}>
                <Link href={portal.href} className={styles.card}>
                  <span className={styles.cardLabel}>{portal.label[lang]}</span>
                  <span className={styles.cardDesc}>{portal.description[lang]}</span>
                  <span className={styles.cardArrow} aria-hidden="true">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <footer className={styles.footer}>{t("footer")}</footer>
      </div>
    </main>
  );
}
