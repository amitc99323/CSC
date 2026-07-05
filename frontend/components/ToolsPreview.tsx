import Link from "next/link";

const tools = [
  { id: "jpg-to-pdf", title: "JPG to PDF" },
  { id: "merge-pdf", title: "Merge PDF" },
  { id: "ocr", title: "OCR" },
  { id: "qr-gen", title: "QR Generator" }
];

export default function ToolsPreview() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {tools.map((t) => (
        <div key={t.id} className="bg-white p-4 rounded-md shadow-sm">
          <h4 className="font-semibold">{t.title}</h4>
          <p className="text-sm text-slate-600 my-2">Fast and reliable {t.title} tool.</p>
          <div className="flex justify-between items-center">
            <Link href={`/tools/${t.id}`} className="text-sm text-[var(--color-primary)]">Open</Link>
            <Link href={`/tools`} className="text-sm border px-3 py-1 rounded-md">More Tools</Link>
          </div>
        </div>
      ))}
    </div>
  );
}
