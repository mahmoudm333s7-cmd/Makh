export const sec = {
  hidden: { opacity: 1, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1], staggerChildren: 0.06 },
  },
};

export const child = {
  hidden: { opacity: 1, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] },
  },
};

export const sectionToggleStyles = {
  tools: 'border-sky-400/35 bg-sky-500/10 text-sky-400 hover:bg-sky-500/20',
  projects: 'border-teal-400/35 bg-teal-500/10 text-teal-400 hover:bg-teal-500/20',
  research: 'border-sky-400/35 bg-sky-500/10 text-sky-400 hover:bg-sky-500/20',
  skills: 'border-teal-400/35 bg-teal-500/10 text-teal-400 hover:bg-teal-500/20',
  certificates: 'border-teal-400/35 bg-teal-500/10 text-teal-400 hover:bg-teal-500/20',
};
