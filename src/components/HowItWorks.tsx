"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Define Your Workflow",
    description: "Write your automation logic using simple, chainable functions. No complex configs required.",
    code: `const workflow = TurboGear
  .create('daily-sync')
  .trigger('cron', '0 9 * * *')`
  },
  {
    number: "02",
    title: "Add Your Steps",
    description: "Chain together steps that execute in sequence. Each step receives data from the previous one.",
    code: `  .step('fetch', async () => {
    return await api.getUsers()
  })
  .step('process', async (users) => {
    return transform(users)
  })`
  },
  {
    number: "03",
    title: "Deploy & Monitor",
    description: "Push to production with a single command. Monitor execution in real-time from the dashboard.",
    code: `// Deploy with one command
$ turbo deploy

✓ Workflow deployed
✓ Next run: 9:00 AM UTC`
  }
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 relative bg-[#0f0f11]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#14b8a6] text-sm font-semibold tracking-wide uppercase">How It Works</span>
          <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold text-white">
            Three steps to automation
          </h2>
          <p className="mt-4 text-lg text-[#a1a1aa] max-w-2xl mx-auto">
            Get your first workflow running in under 5 minutes. No infrastructure setup needed.
          </p>
        </motion.div>

        <div className="space-y-16 lg:space-y-24">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`flex flex-col ${
                index % 2 === 1 ? "lg:flex-row-reverse" : "lg:flex-row"
              } items-center gap-12`}
            >
              <div className="flex-1 w-full">
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-5xl font-bold text-[#14b8a6]/20">{step.number}</span>
                  <div className="h-px flex-1 bg-gradient-to-r from-[#14b8a6]/20 to-transparent" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">{step.title}</h3>
                <p className="text-lg text-[#a1a1aa] leading-relaxed">{step.description}</p>
              </div>

              <div className="flex-1 w-full">
                <div className="bg-[#18181b] border border-[#27272a] rounded-2xl overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-[#0f0f11] border-b border-[#27272a]">
                    <div className="w-3 h-3 rounded-full bg-[#ef4444]" />
                    <div className="w-3 h-3 rounded-full bg-[#eab308]" />
                    <div className="w-3 h-3 rounded-full bg-[#22c55e]" />
                  </div>
                  <pre className="p-6 text-left overflow-x-auto">
                    <code className="text-sm font-mono text-[#a1a1aa]">
                      {step.code}
                    </code>
                  </pre>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
