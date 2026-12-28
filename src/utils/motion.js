export const sec = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1], staggerChildren: 0.08 },
  },
};

export const child = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
  },
};

export const sectionToggleStyles = {
  tools: 'border-sky-400/35 bg-sky-500/10 text-sky-400 hover:bg-sky-500/20',
  projects: 'border-teal-400/35 bg-teal-500/10 text-teal-400 hover:bg-teal-500/20',
  research: 'border-sky-400/35 bg-sky-500/10 text-sky-400 hover:bg-sky-500/20',
  skills: 'border-teal-400/35 bg-teal-500/10 text-teal-400 hover:bg-teal-500/20',
  certificates: 'border-teal-400/35 bg-teal-500/10 text-teal-400 hover:bg-teal-500/20',
};
