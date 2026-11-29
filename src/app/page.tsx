import About from '@/components/About';
import BackToTop from '@/components/BackToTop';
import { DomainProvider } from '@/components/DomainContext';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import Navbar from '@/components/Navbar';
import Pricing from '@/components/Pricing';
import ProjectForm from '@/components/ProjectForm';
import ScrollContainer from '@/components/ScrollContainer';
import Services from '@/components/Services';
import Solutions from '@/components/Solutions';

export default function HomePage() {
  return (
    <DomainProvider>
      <div className="h-screen flex flex-col overflow-hidden">
        <Navbar />
        <ScrollContainer>
          <main>
            <Hero />
            <About />
            <Services />
            <Solutions />
            <Pricing />
            <ProjectForm />
          </main>
          <Footer />
        </ScrollContainer>
      </div>
      <BackToTop />
    </DomainProvider>
  );
}
