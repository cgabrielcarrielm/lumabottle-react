import SiteHeader from "./components/SiteHeader.jsx";
import HeroSection from "./components/HeroSection.jsx";
import BenefitsSection from "./components/BenefitsSection.jsx";
import ContactForm from "./components/ContactForm.jsx";
import SiteFooter from "./components/SiteFooter.jsx";

export default function App() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <BenefitsSection />
        <ContactForm />
      </main>
      <SiteFooter />
    </>
  );
}
