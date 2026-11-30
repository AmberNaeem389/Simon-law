import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ArrowRight, Phone } from 'lucide-react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Results from './components/Results.jsx';
import Bench from './components/Bench.jsx';
import Practice from './components/Practice.jsx';
import Firm from './components/Firm.jsx';
import Attorneys from './components/Attorneys.jsx';
import Clients from './components/Clients.jsx';
import Recognition from './components/Recognition.jsx';
import Beyond from './components/Beyond.jsx';
import Referrals from './components/Referrals.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import VideoModal from './components/VideoModal.jsx';
import { firm } from './data/site.js';

/* Phone-first shortcut bar; hidden over the hero and the contact section. */
function MobileBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      const contact = document.getElementById('contact').getBoundingClientRect();
      setShow(window.scrollY > window.innerHeight * 0.9 && contact.top > window.innerHeight * 0.8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <div inert={!show} className={`fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-30 grid grid-cols-[auto_1fr] gap-2 rounded-full border border-bone/15 bg-oxblood-deep/90 p-1.5 shadow-2xl backdrop-blur-xl transition-[translate,opacity] duration-500 ease-out-soft sm:hidden ${show ? '' : 'translate-y-[150%] opacity-0'}`}>
      <a href={firm.tel} className="btn btn-icon-lead btn-ghost-light min-h-12!"><Phone aria-hidden="true" />Call</a>
      <a href="#contact" className="btn btn-copper min-h-12!">Free consultation <ArrowRight aria-hidden="true" /></a>
    </div>
  );
}

export default function App() {
  const [video, setVideo] = useState(null);
  const [caseType, setCaseType] = useState('');
  const closeVideo = useCallback(() => setVideo(null), []);

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="label fixed top-3 left-3 z-50 -translate-y-24 bg-copper px-5 py-3 text-ink focus:translate-y-0">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero onPlay={setVideo} />
        <Results />
        <Bench />
        <Practice />
        <Firm />
        <Attorneys />
        <Clients onPlay={setVideo} />
        <Recognition />
        <Beyond />
        <Referrals onRefer={() => setCaseType('Attorney Referral')} />
        <Contact caseType={caseType} setCaseType={setCaseType} />
      </main>
      <Footer />
      <MobileBar />
      <VideoModal video={video} onClose={closeVideo} />
    </MotionConfig>
  );
}
