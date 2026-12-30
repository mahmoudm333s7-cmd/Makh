import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, TestTube } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { sec } from '../utils/motion';

const ExperienceSection = ({ data, lang }) => (
  <motion.section
    id="experience"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.08 }}
    variants={sec}
    className="scroll-mt-28 max-w-6xl mx-auto px-4 w-full"
  >
    <div className="grid md:grid-cols-2 gap-10">
      {/* Education */}
      <div>
        <SectionHeader title={data.education.title} accent="teal" lang={lang} />
        <div className="flex flex-col gap-6">
          {data.education.items.map((ed, i) => (
            <div key={i} className="glass-panel p-6 border-teal-theme hover:border-teal-theme-strong transition-all duration-300">
              <GraduationCap className="w-8 h-8 accent-teal mb-4" aria-hidden="true" />
              <h3 className="text-xl font-bold ink-primary mb-1">{ed.degree}</h3>
              <p className="accent-teal font-medium mb-2">{ed.institution}</p>
              <p className="ink-muted text-sm mb-4">{ed.location}</p>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs font-mono pill-sky px-2.5 py-1 rounded">{ed.date}</span>
                <span className="text-xs font-mono pill-teal px-2.5 py-1 rounded">{ed.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Experience */}
      <div>
        <SectionHeader title={data.experience.title} accent="sky" lang={lang} />
        <div className="flex flex-col gap-6">
          {data.experience.items.map((ex, i) => (
            <div key={i} className="glass-panel p-6 border-sky-theme hover:border-sky-theme-strong transition-all duration-300">
              <TestTube className="w-8 h-8 accent-sky mb-4" aria-hidden="true" />
              <h3 className="text-xl font-bold ink-primary mb-1">{ex.title}</h3>
              <p className="accent-sky font-medium mb-2">{ex.location}</p>
              {ex.date && <p className="ink-muted text-sm mb-4 font-mono">{ex.date}</p>}
              <p className="ink-secondary text-sm leading-relaxed">{ex.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </motion.section>
);

export default ExperienceSection;
