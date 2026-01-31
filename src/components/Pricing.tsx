"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const CheckIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const plans = [
  {
    name: "Starter",
    description: "Perfect for side projects and small teams getting started.",
    price: "Free",
    period: "",
    features: [
      "Up to 1,000 executions/month",
      "5 active workflows",
      "Community support",
      "Basic analytics",
      "Standard integrations"
    ],
    cta: "Get Started Free",
    highlighted: false
  },
  {
    name: "Pro",
    description: "For growing teams who need more power and flexibility.",
    price: "$49",
    period: "/month",
    features: [
      "Up to 50,000 executions/month",
      "Unlimited workflows",
      "Priority support",
      "Advanced analytics",
      "All integrations",
      "Team collaboration",
      "Custom retry policies"
    ],
    cta: "Start Free Trial",
    highlighted: true
  },
  {
    name: "Enterprise",
    description: "For organizations with advanced security and scale needs.",
    price: "Custom",
    period: "",
    features: [
      "Unlimited executions",
      "Unlimited workflows",
      "Dedicated support",
      "Custom SLAs",
      "SSO & SAML",
      "On-premise deployment",
      "Audit logs",
      "Custom integrations"
    ],
    cta: "Contact Sales",
    highlighted: false
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 relative bg-[#0f0f11]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#14b8a6] text-sm font-semibold tracking-wide uppercase">Pricing</span>
          <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold text-white">
            Simple, transparent pricing
          </h2>
          <p className="mt-4 text-lg text-[#a1a1aa] max-w-2xl mx-auto">
            Start free and scale as you grow. No hidden fees, no surprises.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative rounded-2xl p-8 ${
                plan.highlighted
                  ? "bg-[#14b8a6]/10 border-2 border-[#14b8a6]"
                  : "bg-[#18181b] border border-[#27272a]"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-[#14b8a6] text-[#09090b] text-sm font-semibold px-4 py-1 rounded-full">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-xl font-semibold text-white mb-2">{plan.name}</h3>
                <p className="text-[#a1a1aa] text-sm">{plan.description}</p>
              </div>

              <div className="mb-8">
                <span className="text-4xl font-bold text-white">{plan.price}</span>
                <span className="text-[#a1a1aa]">{plan.period}</span>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-[#14b8a6] mt-0.5">
                      <CheckIcon />
                    </span>
                    <span className="text-[#e4e4e7] text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="#"
                className={`block w-full text-center py-3 rounded-full font-semibold transition-all duration-200 ${
                  plan.highlighted
                    ? "bg-[#14b8a6] hover:bg-[#0d9488] text-[#09090b]"
                    : "bg-[#27272a] hover:bg-[#3f3f46] text-white"
                }`}
              >
                {plan.cta}
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
