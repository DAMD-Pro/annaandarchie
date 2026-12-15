import Header from "../components/Header";
import Hero from "../components/Hero";
import Series from "../components/Series";
import Characters from "../components/Characters";
import Episodes from "../components/Episodes";
import Opportunity from "../components/Opportunity";
import Roadmap from "../components/Roadmap";
import Team from "../components/Team";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

export default function Home() { return (<>
<Header />
<main>
<Hero />
<Series />
<Characters />
<Episodes />
<Opportunity />
<Roadmap />
<Team />
<Contact />
</main>
<Footer />
</>); }
