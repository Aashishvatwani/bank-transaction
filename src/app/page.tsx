import Hero from "@/components/Hero";
import ReactionLab from "@/components/ReactionLab";
import PeriodicGallery from "@/components/PeriodicGallery";
import ChemistryPosts from "@/components/ChemistryPosts";
import BiochemistryLab from "@/components/BiochemistryLab";
import BatteryLab from "@/components/BatteryLab";
import EquationBalancer from "@/components/EquationBalancer";
import MoleculeBuilder from "@/components/MoleculeBuilder";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      {/* Hero Section - Element Reactive Landing */}
      <section id="hero">
        <Hero />
      </section>

      {/* Interactive Reaction Lab */}
      <section id="lab">
        <ReactionLab />
      </section>

      {/* Periodic Table Gallery */}
      <section id="gallery">
        <PeriodicGallery />
      </section>

      {/* Chemical Equation Balancer */}
      <section id="balancer">
        <EquationBalancer />
      </section>

      {/* Interactive Molecule Builder */}
      <section id="builder">
        <MoleculeBuilder />
      </section>

      {/* Chemistry Knowledge Posts */}
      <section id="posts">
        <ChemistryPosts />
      </section>

      {/* Biochemistry Live Lab */}
      <section id="bio">
        <BiochemistryLab />
      </section>

      {/* Battery Energy Lab */}
      <section id="battery">
        <BatteryLab />
      </section>

      {/* Footer Portal */}
      <Footer />
    </>
  );
}
