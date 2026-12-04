import { useState, useEffect } from 'react';
import Navbar from '../components/layout/Navbar.jsx';
import Footer from '../components/layout/Footer.jsx';
import Hero from '../components/sections/Hero.jsx';
import FeaturedShamkha from '../components/sections/FeaturedShamkha.jsx';
import HomeStatsBand from '../components/sections/HomeStatsBand.jsx';
import HomeProjects from '../components/sections/HomeProjects.jsx';
import WhyUs from '../components/sections/WhyUs.jsx';
import HomeServices from '../components/sections/HomeServices.jsx';
import HomeContactCta from '../components/sections/HomeContactCta.jsx';
import FloatingWhatsApp from '../components/ui/FloatingWhatsApp.jsx';
import { fetchModels, fetchProjects, fetchSiteSettings, fetchUnits } from '../services/api.js';

export default function HomePage() {
  const [projects, setProjects] = useState([]);
  const [modelsCount, setModelsCount] = useState(null);
  const [unitsCount, setUnitsCount] = useState(null);
  const [availableUnitsCount, setAvailableUnitsCount] = useState(null);
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.allSettled([fetchProjects(), fetchSiteSettings(), fetchModels(), fetchUnits()])
      .then(([projRes, setRes, modelsRes, unitsRes]) => {
        if (projRes.status === 'fulfilled' && Array.isArray(projRes.value?.data)) {
          setProjects(projRes.value.data);
        }
        if (setRes.status === 'fulfilled' && setRes.value?.data) {
          setSettings(setRes.value.data);
        }
        if (modelsRes.status === 'fulfilled' && Array.isArray(modelsRes.value?.data)) {
          setModelsCount(modelsRes.value.data.length);
        }
        if (unitsRes.status === 'fulfilled' && Array.isArray(unitsRes.value?.data)) {
          const unitsList = unitsRes.value.data;
          setUnitsCount(unitsList.length);
          setAvailableUnitsCount(unitsList.filter((u) => u.status === 'available').length);
        }
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-maysar-cream text-maysar-deep flex flex-col font-sans" dir="rtl">
      <Navbar settings={settings} />

      {/* 1. Dark Green Hero (Band 1) */}
      <Hero settings={settings} />

      {/* 2. Cream: Zigzag Featured Shamkha + Gallery Crossfade */}
      <FeaturedShamkha settings={settings} />

      {/* 3. Sand: Real Stats Band (shows "—" for unknown figures) */}
      <HomeStatsBand
        projectsCount={projects.length}
        unitsCount={unitsCount}
        modelsCount={modelsCount}
        availableUnitsCount={availableUnitsCount}
        loading={loading}
      />

      {/* 4. Cream: Zigzag Projects Showcase */}
      <HomeProjects projects={projects} loading={loading} />

      {/* 5. Sand: Zigzag Pillars & Standards */}
      <WhyUs settings={settings} />

      {/* 6. Cream: Zigzag Services */}
      <HomeServices settings={settings} />

      {/* 7. Sand: Contact CTA */}
      <HomeContactCta settings={settings} />

      {/* 8. Dark Green Footer (Band 2) */}
      <Footer settings={settings} />
      <FloatingWhatsApp whatsappNumber={settings?.whatsappNumber} />
    </div>
  );
}
