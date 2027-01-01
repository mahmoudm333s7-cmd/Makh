import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Microscope } from 'lucide-react';
import SectionHeader from './SectionHeader';
import profileImg from '../assets/profile.jpg';
import { sec } from '../utils/motion';

const AboutSection = ({ data, lang }) => (
  <motion.section id="about" initial="hidden" whileInView="visible"
    viewport={{ once: true, amount: 0.08 }} variants={sec}
    className="scroll-mt-28 max-w-6xl mx-auto px-4 w-full">
    <SectionHeader title={data.about.title} accent="teal" lang={lang} />
    <div className="about-content glass-panel">
      <div className="about-copy">
      <p className="ink-primary about-intro">{data.about.content}</p>
      <div className="about-details">
        <div>
          <h3 className="accent-sky font-bold flex items-center gap-2"><Microscope size={18} aria-hidden="true" />{data.interests.title}</h3>
          <div className="about-interests">
            {data.interests.items.map(item => <span key={item} className="pill-teal">{item}</span>)}
          </div>
        </div>
        <div>
          <h3 className="accent-sky font-bold flex items-center gap-2"><Globe size={18} aria-hidden="true" />{data.languages.title}</h3>
          <div className="about-languages">
            {data.languages.items.map(item => <div key={item.code}><strong>{item.name}</strong><span>{item.level}</span></div>)}
          </div>
        </div>
      </div>
      </div>
      <figure className="about-portrait">
        <img src={profileImg} alt={lang === 'ar' ? 'صورة محمود خلف الله' : 'Portrait of Mahmoud KhalafAllah'} width="280" height="340" loading="lazy" />
      </figure>
    </div>
  </motion.section>
);

export default AboutSection;
