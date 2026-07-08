import '../styles/highlights.css';
import Hero from '../components/Hero';
import StatsStrip from '../components/StatsStrip';
import JumpNav from '../components/JumpNav';
import HighlightSection from '../components/HighlightSection';
import ResearchSection from '../components/ResearchSection';
import ThoughtLeadership from '../components/ThoughtLeadership';
import ClosingCTA from '../components/ClosingCTA';
import { govCards, globalCards, collabCards, mediaCards } from '../data/highlights';

export default function HighlightsPage() {
  return (
    <>
      <Hero />
      <StatsStrip />
      <JumpNav />

      <div className="wrap">
        <HighlightSection
          id="gov"
          title="Government & National Recognition"
          count="6 milestones"
          subtitle="Appreciated by the institutions that shape India's public-health policy — NITI Aayog, the Atal Innovation Mission, ICMR and Startup India."
          cards={govCards}
          category="cat-gov"
        />
        <HighlightSection
          id="global"
          title="Global Platforms & Summits"
          count="6 milestones"
          subtitle="From Santa Clara to Geneva to Delhi — presenting rises.AI's diagnostic platform on international stages."
          cards={globalCards}
          category="cat-global"
        />
        <HighlightSection
          id="collab"
          title="Industry & Academic Collaboration"
          count="13 milestones"
          subtitle="Keynotes, panels and partnership conversations with TCS, IRIA, leading medical colleges, and India's top engineering institutes."
          cards={collabCards}
          category="cat-collab"
        />
        <HighlightSection
          id="media"
          title="Media & Press Coverage"
          count="5 milestones"
          subtitle="National publications and regional press have covered rises.AI's diagnostic technology and its impact on patient care."
          cards={mediaCards}
          category="cat-media"
        />
        <ResearchSection />
        <ThoughtLeadership />
      </div>

      <ClosingCTA />
    </>
  );
}
