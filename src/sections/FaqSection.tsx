"use client";

import React, { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/Button";
import { WHATSAPP_HREF } from "@/lib/constants";
import { trackWhatsAppClick } from "@/lib/analytics";
import { FAQ_ITEMS, type FaqBilingual, type FaqItem } from "@/data/faqData";

const FaqEntry: React.FC<{ question: string; answer: string; open: boolean; onToggle: () => void }> = ({
  question,
  answer,
  open,
  onToggle,
}) => {
  const reduce = useReducedMotion();
  const id = useId();
  const transition = { duration: reduce ? 0 : 0.3, ease: "easeInOut" as const };

  return (
    <div className="w-full border-b border-zinc-200 py-4 last:border-b-0 last:pb-0">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={onToggle}
        className="flex w-full cursor-pointer items-center justify-between gap-4 text-left font-poppins text-base font-semibold text-neutral-dark"
      >
        {question}
        <motion.span
          aria-hidden="true"
          className="shrink-0 text-primary"
          animate={{ rotate: open ? 180 : 0 }}
          transition={transition}
        >
          <ChevronDown className="size-5" />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={transition}
            className="overflow-hidden"
          >
            <p className="mt-3 whitespace-pre-line leading-relaxed text-justify text-neutral-muted">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const FaqSection: React.FC = () => {
  const { lang } = useLanguage();
  const reduce = useReducedMotion();
  const [openKey, setOpenKey] = useState<string | null>(FAQ_ITEMS[0]?.question.en ?? null);
  const pick = (v: FaqBilingual) => (lang === "en" ? v.en : v.id);
  const rise = { opacity: 0, y: reduce ? 0 : 24 };
  const riseIn = { opacity: 1, y: 0 };

  const groups = FAQ_ITEMS.reduce((acc, item) => {
    const key = item.stage.en;
    if (!acc.has(key)) acc.set(key, { stage: item.stage, items: [] as FaqItem[] });
    acc.get(key)!.items.push(item);
    return acc;
  }, new Map<string, { stage: FaqBilingual; items: FaqItem[] }>());

  return (
    <section
      id="faq"
      className="w-full max-w-360 px-6 md:px-16 lg:px-24 xl:px-36 py-16 flex flex-col justify-start items-start gap-8"
    >
      <motion.div
        className="self-stretch flex flex-col justify-start items-start gap-1"
        initial={rise}
        animate={riseIn}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <span className="text-primary/50 text-sm font-poppins">FAQ</span>
        <div className="self-stretch inline-flex justify-start items-center gap-3">
          <span
            style={{
              maskImage: 'url("/icons/assets/lyflineHeart.svg")',
              WebkitMaskImage: 'url("/icons/assets/lyflineHeart.svg")',
            }}
            className="size-6 bg-primary mask-contain mask-no-repeat mask-center shrink-0"
            aria-hidden="true"
          />
          <h1 className="text-primary text-3xl font-semibold font-poppins">
            {lang === "en" ? "Frequently Asked Questions" : "Pertanyaan yang Sering Diajukan"}
          </h1>
        </div>
      </motion.div>

      <div className="w-full grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6 items-start">
        <div className="w-full flex flex-col gap-6">
        {[...groups.values()].map((group, i) => (
          <motion.div
            key={group.stage.en}
            className="w-full p-6 bg-white rounded-3xl border border-gray-200 flex flex-col gap-2 shadow-[0px_2px_2px_0px_rgba(0,0,0,0.05)]"
            initial={rise}
            animate={riseIn}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.15 + i * 0.08 }}
          >
            <h2 className="mb-2 text-lg font-semibold font-poppins text-primary">{pick(group.stage)}</h2>
            {group.items.map((item) => (
              <FaqEntry
                key={item.question.en}
                question={pick(item.question)}
                answer={pick(item.answer)}
                open={openKey === item.question.en}
                onToggle={() => setOpenKey(openKey === item.question.en ? null : item.question.en)}
              />
            ))}
          </motion.div>
        ))}
        </div>

        <motion.aside
          className="w-full p-6 bg-white rounded-3xl border border-gray-200 flex flex-col items-start gap-4 shadow-[0px_2px_2px_0px_rgba(0,0,0,0.05)] lg:sticky lg:top-28"
          initial={rise}
          animate={riseIn}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.15 }}
        >
          <div className="p-4 bg-primary text-white rounded-2xl shrink-0">
            <span
              style={{
                maskImage: 'url("/icons/Message 18.svg")',
                WebkitMaskImage: 'url("/icons/Message 18.svg")',
              }}
              className="block size-6 bg-current mask-contain mask-no-repeat mask-center"
              aria-hidden="true"
            />
          </div>
          <h2 className="text-xl font-semibold font-poppins text-primary leading-tight">
            {lang === "en" ? "Still have a question?" : "Masih ada pertanyaan?"}
          </h2>
          <p className="text-base font-poppins leading-relaxed text-neutral-muted">
            {lang === "en"
              ? "The LYFLINE team replies on WhatsApp, including about your preferred doctor or hospital."
              : "Tim LYFLINE membalas lewat WhatsApp, termasuk untuk dokter dan rumah sakit pilihan Anda."}
          </p>
          <Link
            href={WHATSAPP_HREF}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick("faq", "contact_us")}
            className="w-full"
          >
            <Button
              variant="red"
              text={lang === "en" ? "Contact Us" : "Hubungi Kami"}
              rightIcon="Right 1"
              className="w-full cursor-pointer"
            />
          </Link>
          <a href="mailto:info@lyfline.id" className="text-sm font-poppins text-primary hover:underline">
            info@lyfline.id
          </a>
        </motion.aside>
      </div>
    </section>
  );
};
