import { motion } from 'framer-motion';

export default function Reveal({ children, delay = 0, className, as = 'div' }) {
  const M = motion[as];
  return (
    <M className={className} initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.8, delay, ease: [0.2, 0.7, 0.2, 1] }}>
      {children}
    </M>
  );
}
