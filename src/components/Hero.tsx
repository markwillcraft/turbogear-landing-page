"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const ArrowRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

const PlayIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <polygon points="5 3 19 12 5 21 5 3" />
  </svg>
);

const GithubIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
  </svg>
);

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#14b8a6]/5 via-transparent to-transparent" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `linear-gradient(#27272a 1px, transparent 1px), linear-gradient(90deg, #27272a 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}
      />

      {/* Glow effect */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#14b8a6]/20 rounded-full blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 bg-[#14b8a6]/10 border border-[#14b8a6]/20 rounded-full px-4 py-2 mb-8"
        >
          <span className="text-[#14b8a6] text-sm font-medium">New Release</span>
          <span className="text-[#a1a1aa] text-sm">v2.0 is now available</span>
          <ArrowRightIcon />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
        >
          Automate your workflows
          <br />
          <span className="text-[#14b8a6]">with clean code</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-lg sm:text-xl text-[#a1a1aa] max-w-2xl mx-auto mb-10"
        >
          Build workflows, background jobs, and event-driven pipelines with readable code.
          Ship faster without the infrastructure complexity.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <Link
            href="#"
            className="inline-flex items-center gap-2 bg-[#14b8a6] hover:bg-[#0d9488] text-[#09090b] px-8 py-4 rounded-full text-base font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-[#14b8a6]/25"
          >
            Start Building Free
            <ArrowRightIcon />
          </Link>
          <Link
            href="#"
            className="inline-flex items-center gap-2 bg-transparent border border-[#27272a] hover:border-[#3f3f46] text-white px-8 py-4 rounded-full text-base font-semibold transition-all duration-200"
          >
            <PlayIcon />
            Watch Demo
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-[#71717a]"
        >
          <div className="flex items-center gap-2">
            <GithubIcon />
            <span>12k+ Stars on GitHub</span>
          </div>
          <div className="hidden sm:block w-px h-4 bg-[#27272a]" />
          <span>Trusted by 5,000+ developers</span>
          <div className="hidden sm:block w-px h-4 bg-[#27272a]" />
          <span>99.9% Uptime</span>
        </motion.div>

        {/* Code preview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-20 max-w-4xl mx-auto"
        >
          <div className="bg-[#18181b] border border-[#27272a] rounded-2xl overflow-hidden shadow-2xl">
            <div className="flex items-center gap-2 px-4 py-3 bg-[#0f0f11] border-b border-[#27272a]">
              <div className="w-3 h-3 rounded-full bg-[#ef4444]" />
              <div className="w-3 h-3 rounded-full bg-[#eab308]" />
              <div className="w-3 h-3 rounded-full bg-[#22c55e]" />
              <span className="ml-4 text-xs text-[#71717a] font-mono">workflow.ts</span>
            </div>
            <pre className="p-6 text-left overflow-x-auto">
              <code className="text-sm font-mono">
                <span className="text-[#c084fc]">import</span>{" "}
                <span className="text-white">{"{ TurboGear }"}</span>{" "}
                <span className="text-[#c084fc]">from</span>{" "}
                <span className="text-[#22c55e]">&apos;turbogear&apos;</span>
                <span className="text-[#71717a]">;</span>
                {"\n\n"}
                <span className="text-[#c084fc]">const</span>{" "}
                <span className="text-[#60a5fa]">workflow</span>{" "}
                <span className="text-white">=</span>{" "}
                <span className="text-[#fbbf24]">TurboGear</span>
                <span className="text-white">.</span>
                <span className="text-[#60a5fa]">create</span>
                <span className="text-white">(</span>
                <span className="text-[#22c55e]">&apos;sync-users&apos;</span>
                <span className="text-white">)</span>
                {"\n"}
                <span className="text-white">{"  ."}</span>
                <span className="text-[#60a5fa]">trigger</span>
                <span className="text-white">(</span>
                <span className="text-[#22c55e]">&apos;cron&apos;</span>
                <span className="text-white">,</span>{" "}
                <span className="text-[#22c55e]">&apos;0 * * * *&apos;</span>
                <span className="text-white">)</span>
                {"\n"}
                <span className="text-white">{"  ."}</span>
                <span className="text-[#60a5fa]">step</span>
                <span className="text-white">(</span>
                <span className="text-[#22c55e]">&apos;fetch&apos;</span>
                <span className="text-white">,</span>{" "}
                <span className="text-[#c084fc]">async</span>{" "}
                <span className="text-white">() =&gt;</span>{" "}
                <span className="text-[#fbbf24]">fetchUsers</span>
                <span className="text-white">())</span>
                {"\n"}
                <span className="text-white">{"  ."}</span>
                <span className="text-[#60a5fa]">step</span>
                <span className="text-white">(</span>
                <span className="text-[#22c55e]">&apos;sync&apos;</span>
                <span className="text-white">,</span>{" "}
                <span className="text-[#c084fc]">async</span>{" "}
                <span className="text-white">(</span>
                <span className="text-[#f97316]">users</span>
                <span className="text-white">) =&gt;</span>{" "}
                <span className="text-[#fbbf24]">syncToDatabase</span>
                <span className="text-white">(</span>
                <span className="text-[#f97316]">users</span>
                <span className="text-white">))</span>
                {"\n"}
                <span className="text-white">{"  ."}</span>
                <span className="text-[#60a5fa]">onError</span>
                <span className="text-white">(</span>
                <span className="text-[#fbbf24]">notifySlack</span>
                <span className="text-white">);</span>
              </code>
            </pre>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
