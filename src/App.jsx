import Header from './components/Header.jsx';
import CurtainOverlay from './components/CurtainOverlay.jsx';
import Hero from './components/Hero.jsx';
import Service from './components/Service.jsx';
import Philosophy from './components/Philosophy.jsx';
import Greeting from './components/Greeting.jsx';
import Staff from './components/Staff.jsx';
import Notice from './components/Notice.jsx';
import MedicalPartners from './components/MedicalPartners.jsx';
import Access from './components/Access.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

import { useCurtainNav } from './hooks/useCurtainNav.js';

export default function App() {
  const { phase, navigateTo, handlePanelTransitionEnd } = useCurtainNav();

  return (
    <div className="page">
      <CurtainOverlay
        phase={phase}
        onTransitionEnd={handlePanelTransitionEnd}
      />

      <div className="page-frame">
        <Header onNavigate={navigateTo} />

        <main>
          <Hero onNavigate={navigateTo} />
          <Service />
          <Philosophy />
          <Greeting />
          <Staff />
          <Notice />
          <MedicalPartners />
          <Access />
          <Contact />
        </main>

        <Footer />
      </div>
    </div>
  );
}
