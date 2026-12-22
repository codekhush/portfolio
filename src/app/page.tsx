import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { visibleProjects } from "@/data/portfolio";

// Section order; numbering skips sections that are hidden (e.g. Projects with no projects).
const sections = [
  { key: "about", C: About },
  { key: "experience", C: Experience },
  ...(visibleProjects.length ? [{ key: "projects", C: Projects }] : []),
  { key: "skills", C: Skills },
  { key: "education", C: Education },
  { key: "contact", C: Contact },
];

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <div className="mx-auto max-w-[1100px] overflow-x-clip px-5 sm:px-8">
          {sections.map(({ key, C }, i) => (
            <C key={key} num={String(i + 1).padStart(2, "0")} />
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
