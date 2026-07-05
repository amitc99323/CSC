import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-white rounded-card shadow-md p-6 lg:p-10">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
        <div className="lg:col-span-2">
          <h1 className="text-3xl lg:text-5xl font-bold mb-4">Professional Digital Services & Travel Bookings</h1>
          <p className="text-slate-600 mb-6">PAN, Passport, GST, ITR, Resume & Biodata, Travel bookings, Templates and powerful online tools — all in one trusted portal.</p>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/services" className="px-5 py-3 bg-[var(--color-primary)] text-white rounded-md shadow-sm">Explore Services</Link>
            <Link href="/travel" className="px-5 py-3 border rounded-md">Book Travel</Link>
          </div>

          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-3 bg-[var(--bg)] rounded-md text-center">
              <div className="text-xl font-semibold">100+</div>
              <div className="text-sm text-slate-600">Services</div>
            </div>
            <div className="p-3 bg-[var(--bg)] rounded-md text-center">
              <div className="text-xl font-semibold">1000+</div>
              <div className="text-sm text-slate-600">Templates</div>
            </div>
            <div className="p-3 bg-[var(--bg)] rounded-md text-center">
              <div className="text-xl font-semibold">50+</div>
              <div className="text-sm text-slate-600">Tools</div>
            </div>
            <div className="p-3 bg-[var(--bg)] rounded-md text-center">
              <div className="text-xl font-semibold">10k+</div>
              <div className="text-sm text-slate-600">Trusted users</div>
            </div>
          </div>
        </div>

        <div className="bg-[var(--bg)] rounded-md p-4">
          <h3 className="font-semibold mb-3">Quick Search</h3>
          <form className="space-y-3">
            <div>
              <label className="sr-only">What are you looking for?</label>
              <input aria-label="search" placeholder="Search services, templates or tools" className="w-full px-3 py-2 rounded-md border" />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <select className="p-2 border rounded-md">
                <option>All Services</option>
                <option>PAN Card</option>
                <option>Passport</option>
              </select>
              <select className="p-2 border rounded-md">
                <option>All Locations</option>
                <option>Delhi</option>
                <option>Mumbai</option>
              </select>
            </div>

            <div>
              <button type="submit" className="w-full px-4 py-2 bg-[var(--color-secondary)] text-white rounded-md">Search</button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
