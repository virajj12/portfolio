"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center mb-14"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4 flex items-center gap-3 text-center">
            <HelpCircle className="text-primary shrink-0" size={38} />
            Frequently Asked Questions
          </h2>
          <div className="h-1 w-20 bg-primary rounded-full mb-8" />
          <p className="text-lg text-muted-foreground max-w-2xl text-center text-balance">
            Quick answers about my background, technical stack, projects, and how to connect.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-4">
          {PORTFOLIO_DATA.faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.question}
                className="rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm overflow-hidden transition-colors hover:border-primary/40"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left"
                >
                  <h3 className="text-lg font-heading font-semibold text-foreground">
                    {faq.question}
                  </h3>
                  <ChevronDown
                    size={20}
                    className={cn(
                      "text-primary shrink-0 transition-transform duration-200",
                      isOpen && "rotate-180"
                    )}
                  />
                </button>
                <div
                  className={cn(
                    "px-6 text-muted-foreground leading-relaxed transition-all",
                    isOpen ? "pb-5 block" : "hidden"
                  )}
                >
                  <p>{faq.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
