import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Stats from '../components/Stats';
import About from '../components/About';
import ModernFarming from '../components/ModernFarming';
import SmartSolutions from '../components/SmartSolutions';
import Innovation from '../components/Innovation';
import FeaturesBar from '../components/FeaturesBar';
import Journey from '../components/Journey';
import HowItWorks from '../components/HowItWorks';
import Reliable from '../components/Reliable';
import EcoFriendly from '../components/EcoFriendly';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#fcfdfa] font-sans text-gray-900 overflow-x-hidden pt-2">
      <Navbar />
      <Hero />

      <Stats />
      <About />
      <ModernFarming />
      <Innovation />
      <SmartSolutions />
      {/* <FeaturesBar /> */}
      <Journey />
      <HowItWorks />

      <Reliable />
      <EcoFriendly />
      <Footer />
    </main>
  );
}
