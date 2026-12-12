import Cursor from "@/components/portfolio/cursor";
import Navbar from "@/components/portfolio/navbar";
import SideRail from "@/components/portfolio/side-rail";
import Hero from "@/components/portfolio/hero";
import About from "@/components/portfolio/about";
import Candrana from "@/components/portfolio/candrana";
import Projects from "@/components/portfolio/projects";
import Testimonials from "@/components/portfolio/testimonials";
import Skills from "@/components/portfolio/skills";
import GithubActivity from "@/components/portfolio/github-activity";
import Contact from "@/components/portfolio/contact";
import Footer from "@/components/portfolio/footer";
import { Toaster as SonnerToaster } from "@/components/ui/sonner";
import { getLatestVersions } from "@/lib/releases";

export const revalidate = 3600;

export default async function Home() {
  const versions = await getLatestVersions(["alertxsto/luminary-memory"]);
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Cursor />
      <Navbar />
      <SideRail />
      <main className="flex-1">
        <Hero />
        <About />
        <Candrana memoryVersion={versions["alertxsto/luminary-memory"]} />
        <Projects versions={versions} />
        <Testimonials />
        <Skills />
        <GithubActivity />
        <Contact />
      </main>
      <Footer />
      <SonnerToaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: "var(--background)",
            border: "1px solid var(--border)",
            color: "var(--foreground)",
            fontFamily: "var(--font-mono)",
          },
        }}
      />
    </div>
  );
}
