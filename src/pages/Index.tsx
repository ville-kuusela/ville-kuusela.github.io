import ProfileCard from "@/components/ProfileCard";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import HighlightsSection from "@/components/HighlightsSection";
import ProjectsSection from "@/components/ProjectsSection";
import { Highlight } from "@/lib/types";

const Index = () => {
  const jobs: Highlight[] = [
    {
      title: "Ohjelmistokehittäjä",
      subtitle: "Meiko Oy",
      period: "Elokuu 2023 - Joulukuu 2026",
      description:
        ["Olin mukana monipuolisissa asiakasprojekteissa kehittämässä verkko- ja mobiilisovelluksia, verkkokauppoja ja yrityssivustoja. Teknologiat ja työtavat vaihtelivat projektista toiseen, ja tein töitä sekä osana tiimiä että myös itsenäisesti.","Lomautettuna tammikuusta 2026 alkaen, irtisanottu tuotannollisista ja taloudellisista syistä joulukuussa 2026."],
    },
  ];

  const education: Highlight[] = [
    {
      title: 'Tradenomi (AMK), tietojenkäsittely',
      subtitle: 'Jyväskylän ammattikorkeakoulu',
      period: 'Elokuu 2020 - Tammikuu 2024',
      description: 
        ['Perehdyin opinnoissani monipuolisesti full stack -sovelluskehitykseen, mitä kautta sain vankan perustan uralleni. Minut palkittiin stipendillä nopeasta edistyksestäni ja erinomaisista arvosanoistani.']
    }
  ]

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-5xl mx-auto px-6 py-12 md:py-20">
        <div className="flex flex-col-reverse md:flex-row gap-12 md:gap-16">
          {/* Left column — scrollable content */}
          <main className="flex-1 space-y-14">
            <AboutSection />
            <SkillsSection />
            <HighlightsSection highlights={jobs} title="Työkokemus" />
            <HighlightsSection highlights={education} title="Koulutus" />
            <ProjectsSection />
          </main>

          {/* Right column — sticky profile card */}
          <aside className="md:w-72 shrink-0">
            <div className="md:sticky md:top-20">
              <ProfileCard />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default Index;
