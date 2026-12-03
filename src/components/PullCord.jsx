import { motion, useAnimationControls } from 'framer-motion';

// A lamp cord hanging from the top: pull it (drag down or click) to switch light / dark.
export default function PullCord({ theme, onToggle }) {
  const controls = useAnimationControls();
  const pull = async () => {
    onToggle();
    await controls.start({ y: 34, transition: { duration: 0.15 } });
    controls.start({ y: 0, transition: { type: 'spring', stiffness: 420, damping: 9 } });
  };
  const next = theme === 'light' ? 'dark' : 'light';
  return (
    <motion.div
      className="cord"
      animate={controls}
      drag="y"
      dragConstraints={{ top: 0, bottom: 0 }}
      dragElastic={{ top: 0, bottom: 0.5 }}
      onDragEnd={(_, info) => { if (info.offset.y > 30) pull(); }}
    >
      <span className="cord-rope" aria-hidden="true" />
      <button className="cord-handle" onClick={pull} aria-label={`Switch to ${next} mode`} title={`Pull for ${next} mode`} />
      <span className="mono cord-tip" aria-hidden="true">Pull for {next}</span>
    </motion.div>
  );
}
