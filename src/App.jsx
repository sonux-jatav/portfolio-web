import { useEffect, useState } from "react";
import AboutMeMain from "./components/aboutMeSection/AboutMeMain";
import ContactMeMain from "./components/contactMeSection/ContactMeMain";
import ExperienceMain from "./components/experienceSection/ExperienceMain";
import FooterMain from "./components/footer/FooterMain";
import HeroGradient from "./components/heroSection/HeroGradient";
import HeroMain from "./components/heroSection/HeroMain";
import JobsPage from "./components/jobsSection/JobsPage";
import NavbarMain from "./components/navbar/NavbarMain";
import ProjectsMain from "./components/projectsSection/ProjectsMain";
import SkillsMain from "./components/skillsSection/SkillsMain";
import SubSkills from "./components/skillsSection/SubSkills";
import SubHeroMain from "./components/subHeroSection/SubHeroMain";

function App() {
  const [currentRoute, setCurrentRoute] = useState(() =>
    window.location.hash.slice(1).replace(/\/$/, "") || "/"
  );

  useEffect(() => {
    const updateRoute = () => {
      setCurrentRoute(window.location.hash.slice(1).replace(/\/$/, "") || "/");
    };

    window.addEventListener("hashchange", updateRoute);
    return () => window.removeEventListener("hashchange", updateRoute);
  }, []);

  if (currentRoute === "/jobs") {
    return <JobsPage />;
  }

  return (
    <main className="relative overflow-x-clip bg-gradient-to-br from-black to-cyan-950 font-body text-white">
      <NavbarMain />
      <HeroMain />
      <HeroGradient />
      <SubHeroMain />
      <AboutMeMain />
      <SkillsMain />
      <SubSkills />
      <ExperienceMain />
      <ProjectsMain />
      <ContactMeMain />
      <FooterMain />
    </main>
  );
}

export default App;
