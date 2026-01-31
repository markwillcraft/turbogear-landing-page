"use client";

import { motion } from "framer-motion";

const StarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

const testimonials = [
  {
    quote: "TurboGear replaced our entire cron job infrastructure. What used to take days now takes minutes to set up and deploy.",
    author: "Sarah Chen",
    role: "CTO at Flowbase",
    avatar: "SC"
  },
  {
    quote: "The developer experience is unmatched. Clean API, great docs, and the monitoring dashboard saves us hours every week.",
    author: "Marcus Johnson",
    role: "Lead Engineer at Streamline",
    avatar: "MJ"
  },
  {
    quote: "We migrated 200+ workflows from our legacy system in a weekend. The code-first approach makes everything so intuitive.",
    author: "Elena Rodriguez",
    role: "Platform Lead at DataSync",
    avatar: "ER"
  },
  {
    quote: "Finally, a workflow tool that feels like it was built by developers, for developers. No more YAML nightmares.",
    author: "James Park",
    role: "Senior SRE at CloudScale",
    avatar: "JP"
  },
  {
    quote: "The automatic retry and error handling alone has reduced our on-call incidents by 60%. Game changer for our team.",
    author: "Priya Sharma",
    role: "Engineering Manager at Nexus",
    avatar: "PS"
  },
  {
    quote: "Integrated with our existing stack in hours, not weeks. The built-in connectors for databases and APIs are fantastic.",
    author: "Alex Turner",
    role: "Founder at BuildFast",
    avatar: "AT"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 }
  }
};

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#14b8a6] text-sm font-semibold tracking-wide uppercase">Testimonials</span>
          <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold text-white">
            Loved by developers worldwide
          </h2>
          <p className="mt-4 text-lg text-[#a1a1aa] max-w-2xl mx-auto">
            Join thousands of teams who have transformed their automation workflows.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-[#18181b] border border-[#27272a] rounded-2xl p-6 hover:border-[#3f3f46] transition-colors duration-300"
            >
              <div className="flex gap-1 text-[#14b8a6] mb-4">
                {[...Array(5)].map((_, i) => (
                  <StarIcon key={i} />
                ))}
              </div>
              <p className="text-[#e4e4e7] leading-relaxed mb-6">&ldquo;{testimonial.quote}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#14b8a6]/10 text-[#14b8a6] flex items-center justify-center text-sm font-semibold">
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="text-white font-medium">{testimonial.author}</p>
                  <p className="text-[#71717a] text-sm">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
