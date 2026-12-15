import { getProjects } from "@/lib/projects";
import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Work } from "@/components/work";
import { Services } from "@/components/services";
import { Reviews } from "@/components/reviews";
import { Faq } from "@/components/faq";
import { Closing } from "@/components/closing";

export default async function Page() {
  const projects = await getProjects();

  return (
    <>
      <div className="guides" aria-hidden="true">
        <div className="wrap" />
      </div>
      <Nav />
      <main>
        <Hero />
        <About />
        <Work projects={projects} />
        <Services />
        <Reviews />
        <Faq />
      </main>
      <Closing />
    </>
  );
}
