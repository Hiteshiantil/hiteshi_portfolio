import Hero from "../components/sections/Hero/Hero";
import AboutPreview from "../components/sections/AboutPreview/AboutPreview";
import SkillsPreview from "../components/sections/SkillsPreview/SkillsPreview";
import ExperiencePreview from "../components/sections/ExperiencePreview/ExperiencePreview";
import FeaturedProjects from "../components/sections/FeaturedProjects/FeaturedProjects";
import ContactCTA from "../components/sections/ContactCTA/ContactCTA";

function Home() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <SkillsPreview />
      <ExperiencePreview />
      <FeaturedProjects />
      <ContactCTA />
    </>
  );
}

export default Home;