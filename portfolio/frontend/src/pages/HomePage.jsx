import { usePortfolioData } from '../hooks/usePortfolioData';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { HeroSection } from '../sections/HeroSection';
import { AboutSection } from '../sections/AboutSection';
import { SkillsSection } from '../sections/SkillsSection';
import { ProjectsSection } from '../sections/ProjectsSection';
import { EducationSection } from '../sections/EducationSection';
import { ExperienceSection } from '../sections/ExperienceSection';
import { ResumeSection } from '../sections/ResumeSection';
import { ContactSection } from '../sections/ContactSection';

export const HomePage = () => {
  const { portfolio, projects } = usePortfolioData();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-[#070B14] dark:text-slate-100">
      <Navbar name={portfolio.name} />
      <main>
        <HeroSection portfolio={portfolio} />
        <AboutSection portfolio={portfolio} />
        <SkillsSection skills={portfolio.skills} />
        <ProjectsSection projects={projects} />
        <EducationSection education={portfolio.education} />
        <ExperienceSection
          experience={portfolio.experience}
          certifications={portfolio.certifications}
        />
        <ResumeSection portfolio={portfolio} />
        <ContactSection portfolio={portfolio} />
      </main>
      <Footer portfolio={portfolio} />
    </div>
  );
};
