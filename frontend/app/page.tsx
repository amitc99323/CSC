import Hero from "../components/Hero";
import PopularServices from "../components/PopularServices";
import TemplatesPreview from "../components/TemplatesPreview";
import ToolsPreview from "../components/ToolsPreview";

export default function Home() {
  return (
    <div className="container mx-auto px-4 lg:px-8 py-8">
      <Hero />
      <section className="mt-10">
        <h2 className="text-2xl font-semibold mb-4">Popular Services</h2>
        <PopularServices />
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold mb-4">Featured Templates</h2>
        <TemplatesPreview />
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold mb-4">Quick Tools</h2>
        <ToolsPreview />
      </section>
    </div>
  );
}
