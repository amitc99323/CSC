import Link from "next/link";

const services = [
  { id: "pan", title: "PAN Card", description: "Apply for new PAN, correction and status tracking." },
  { id: "passport", title: "Passport", description: "New passport, renewal guidance and appointments." },
  { id: "gst", title: "GST Registration", description: "GST registration, amendment and return filing." },
  { id: "flight", title: "Flight Booking", description: "Search and book domestic & international flights." }
];

export default function PopularServices() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {services.map((s) => (
        <div key={s.id} className="bg-white p-4 rounded-md shadow-sm">
          <h4 className="font-semibold">{s.title}</h4>
          <p className="text-sm text-slate-600 my-2">{s.description}</p>
          <div className="flex items-center justify-between">
            <Link href={`/services/${s.id}`} className="text-sm text-[var(--color-primary)]">Apply Now</Link>
            <Link href={`/services/${s.id}`} className="text-sm border px-3 py-1 rounded-md">Details</Link>
          </div>
        </div>
      ))}
    </div>
  );
}
