import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ActivitiesAndServices } from './components/ActivitiesAndServices';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { StructuresShowcase } from './components/StructuresShowcase';
import type { StructureId } from './data/siteData';

export default function App() {
  const [selectedStructure, setSelectedStructure] = useState<StructureId>('ets-givers');
  const [prefilledSubject, setPrefilledSubject] = useState('');

  const scrollToContact = (structureId: StructureId = 'ets-givers', subject = '') => {
    setSelectedStructure(structureId);
    setPrefilledSubject(subject);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B1F3B]">
      <Navbar onContactClick={() => scrollToContact('ets-givers')} />

      <main className="flex-1">
        <Hero onSelectStructureContact={(id) => scrollToContact(id)} />
        <AboutSection />
        <StructuresShowcase onContactStructure={scrollToContact} />
        <ActivitiesAndServices />
        <ContactSection
          selectedStructure={selectedStructure}
          prefilledSubject={prefilledSubject}
          onChangeStructure={setSelectedStructure}
        />
      </main>

      <Footer />
    </div>
  );
}
