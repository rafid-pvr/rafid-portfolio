import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import EnterGate from './components/EnterGate';
import Nav from './components/Nav';
import Hero from './components/Hero';
import DoorWall from './components/DoorWall';
import Story from './components/Story';
import Projects from './components/Projects';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Chat from './components/Chat';

export default function App({ skipIntro = false }) {
  const [entered, setEntered] = useState(skipIntro);
  const [hireOpen, setHireOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      {!entered && <EnterGate onEnter={() => setEntered(true)} />}
      <div className={`site ${entered ? 'is-in' : ''}`} aria-hidden={!entered}>
        <Nav onHire={() => setHireOpen(true)} />
        <main id="main">
          <Hero entered={entered} onHire={() => setHireOpen(true)} />
          <DoorWall />
          <Story />
          <Projects />
          <Resume />
          <Contact hireOpen={hireOpen} setHireOpen={setHireOpen} />
        </main>
        <Footer />
        <Chat />
      </div>
    </MotionConfig>
  );
}
