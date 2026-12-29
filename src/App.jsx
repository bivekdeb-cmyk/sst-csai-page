import DeadlineBar from "./sections/DeadlineBar.jsx";
import SiteHeader from "./sections/SiteHeader.jsx";
import Hero from "./sections/Hero.jsx";
import Highlights from "./sections/Highlights.jsx";
import PlacementHighlights from "./sections/PlacementHighlights.jsx";
import Pillars from "./sections/Pillars.jsx";
import Leaders from "./sections/Leaders.jsx";
import Mentors from "./sections/Mentors.jsx";
import Placements from "./sections/Placements.jsx";
import PlacementStories from "./sections/PlacementStories.jsx";
import Internships from "./sections/Internships.jsx";
import Callback from "./sections/Callback.jsx";
import Footer from "./sections/Footer.jsx";
import Outcomes from "./sections/Outcomes.jsx";
import Peers from "./sections/Peers.jsx";
import People from "./sections/People.jsx";
import Curriculum from "./sections/Curriculum.jsx";
import InnovationLab from "./sections/InnovationLab.jsx";
import AiPartners from "./sections/AiPartners.jsx";
import Campus from "./sections/Campus.jsx";
import Clubs from "./sections/Clubs.jsx";
import Hostels from "./sections/Hostels.jsx";
import Degree from "./sections/Degree.jsx";
import Admissions from "./sections/Admissions.jsx";
import Events from "./sections/Events.jsx";
import Fees from "./sections/Fees.jsx";
import Faq from "./sections/Faq.jsx";
import Closing from "./sections/Closing.jsx";
import { useRef } from "react";
import { useBehaviors } from "./behaviors/index.js";
import { FormModalHost } from "./components/FormModal.jsx";
import { OverlayHost } from "./components/Overlay.jsx";

export default function App() {
  const main = useRef(null);
  useBehaviors(main);
  return (
    <div data-brand="sst" data-school="sst" data-theme="light" className="bg-page text-content">
      <main ref={main}>
        <DeadlineBar />
        <SiteHeader />
        <Hero />
        <Highlights />
        <PlacementHighlights />
        <Pillars />
        <Mentors />
        <Outcomes />
        <Placements />
        <PlacementStories />
        <Internships />
        <Leaders />
        <Curriculum />
        <Callback />
        <Peers />
        <People />
        <InnovationLab />
        <AiPartners />
        <Campus />
        <Clubs />
        <Hostels />
        <Degree />
        <Admissions />
        <Events />
        <Fees />
        <Faq />
        <Closing />
        <Footer />
        <OverlayHost />
        <FormModalHost />
      </main>
    </div>
  );
}
