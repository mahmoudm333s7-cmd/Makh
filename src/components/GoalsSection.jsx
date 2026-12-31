import React from 'react';
import { motion } from 'framer-motion';
import { Target } from 'lucide-react';
import { sec, child } from '../utils/motion';

const GoalsSection = ({ data }) => (
  <motion.section
    id="goals"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.08 }}
    variants={sec}
    className="scroll-mt-28 max-w-6xl mx-auto px-4 w-full"
  >
    <motion.div
      variants={child}
      className="glass-panel p-7 md:p-9 border-sky-theme relative overflow-hidden flex flex-col md:flex-row gap-7 items-center"
    >
      <div className="absolute -top-16 -end-16 w-48 h-48 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="w-16 h-16 rounded-2xl bg-sky-soft flex items-center justify-center shrink-0 border border-sky-theme">
        <Target className="w-8 h-8 accent-sky" aria-hidden="true" />
      </div>
      <div className="w-full">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold ink-primary mb-4">
          {data.goals.title}
        </h2>
        <ul className="space-y-3">
          {data.goals.items.map((item, i) => (
            <li key={i} className="flex items-start gap-3 ink-secondary text-sm sm:text-base leading-relaxed">
              {data.goals.items.length > 1 && (
                <div className="w-6 h-6 rounded-full pill-teal flex items-center justify-center shrink-0 text-xs font-bold mt-0.5 tabular-nums">
                  {i + 1}
                </div>
              )}
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  </motion.section>
);

export default GoalsSection;
