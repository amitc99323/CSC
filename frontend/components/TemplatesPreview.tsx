import Link from "next/link";

const templates = [
  { id: "resume-modern", title: "Modern Resume" },
  { id: "ats-simple", title: "ATS Resume" },
  { id: "biodata-traditional", title: "Marriage Biodata" },
  { id: "invoice-basic", title: "Invoice Template" }
];

export default function TemplatesPreview() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {templates.map((t) => (
        <div key={t.id} className="bg-white p-4 rounded-md shadow-sm">
          <div className="h-36 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] rounded-md mb-3" />
          <h4 className="font-semibold">{t.title}</h4>
          <div className="mt-3 flex justify-between items-center">
            <Link href={`/templates/${t.id}`} className="text-sm text-[var(--color-primary)]">Preview</Link>
            <button className="text-sm bg-[var(--color-accent)] px-3 py-1 rounded-md">Download</button>
          </div>
        </div>
      ))}
    </div>
  );
}
