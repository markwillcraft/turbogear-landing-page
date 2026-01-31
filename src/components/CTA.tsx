"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const ArrowRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

export default function CTA() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#14b8a6]/20 rounded-full blur-[150px]" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Ready to automate
            <br />
            <span className="text-[#14b8a6]">your workflows?</span>
          </h2>
          <p className="text-lg sm:text-xl text-[#a1a1aa] max-w-2xl mx-auto mb-10">
            Join thousands of developers who are shipping faster with TurboGear.
            Start building for free today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="#"
              className="inline-flex items-center gap-2 bg-[#14b8a6] hover:bg-[#0d9488] text-[#09090b] px-8 py-4 rounded-full text-base font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-[#14b8a6]/25"
            >
              Start Building Free
              <ArrowRightIcon />
            </Link>
            <Link
              href="#"
              className="inline-flex items-center gap-2 text-[#a1a1aa] hover:text-white transition-colors duration-200"
            >
              Talk to Sales
              <ArrowRightIcon />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
