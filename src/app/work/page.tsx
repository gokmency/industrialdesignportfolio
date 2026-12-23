import type { Metadata } from "next";
import { WorkBrowser } from "@/components/WorkBrowser";
import { projects } from "@/data/site";

export const metadata: Metadata = {
  title: "Work",
  description: "Marine, furniture, lighting, computational and concept projects by Burak Yüzgüç, grouped by category.",
};

export default function WorkPage() {
  return (
    <section className="sec sec--page" aria-labelledby="work-h">
      <header className="sec-head">
        <h1 id="work-h">Work</h1>
        <span className="sec-aside">{projects.length} projects</span>
      </header>
      <WorkBrowser initialView="index" />
    </section>
  );
}
