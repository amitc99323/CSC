import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-white border-t mt-12">
      <div className="container mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-lg font-semibold mb-2">AMIT CSC & TRAVEL</h3>
          <p className="text-sm text-slate-600">Professional digital services, travel bookings, templates and online tools for individuals and businesses.</p>
          <div className="mt-4 text-sm">
            <div>Call: +91-XXXXXXXXXX</div>
            <div>Email: support@amitcsc.com</div>
          </div>
        </div>

        <div>
          <h4 className="font-medium mb-2">Services</h4>
          <ul className="text-sm space-y-1">
            <li><Link href="/services/pan">PAN Card</Link></li>
            <li><Link href="/services/passport">Passport</Link></li>
            <li><Link href="/services/gst">GST</Link></li>
            <li><Link href="/services/itr">ITR Filing</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-medium mb-2">Travel</h4>
          <ul className="text-sm space-y-1">
            <li><Link href="/travel/flights">Flights</Link></li>
            <li><Link href="/travel/trains">Trains</Link></li>
            <li><Link href="/travel/hotels">Hotels</Link></li>
            <li><Link href="/travel/visa">Visa</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-medium mb-2">Support</h4>
          <ul className="text-sm space-y-1">
            <li><Link href="/support">Contact</Link></li>
            <li><Link href="/faq">FAQ</Link></li>
            <li><Link href="/privacy-policy">Privacy Policy</Link></li>
            <li><Link href="/terms-and-conditions">Terms</Link></li>
          </ul>
        </div>
      </div>

      <div className="bg-[var(--bg)] py-4">
        <div className="container mx-auto px-4 text-sm text-center text-slate-600">
          © " + new Date().getFullYear() + " AMIT CSC & TRAVEL. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
