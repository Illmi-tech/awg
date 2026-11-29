import Link from "next/link";
import { services } from "@/lib/content";

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-6 py-14 sm:grid-cols-2 sm:px-8 xl:grid-cols-[1.4fr_0.8fr_1.1fr_0.9fr] xl:gap-12 xl:px-10">
        <div className="min-w-0 sm:col-span-2 xl:col-span-1">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-light.png" alt="AWG Consulting" className="h-14 w-auto max-w-full sm:h-16" />
          <p className="mt-6 max-w-md font-serif text-[1.65rem] leading-snug text-balance text-white sm:text-2xl">
            Connecting evidence, strategy and implementation to strengthen organisations and improve programme outcomes.
          </p>
          <p className="mt-4 max-w-md text-[15px] leading-7 text-white/70">
            AWG Consulting is the consultancy and technical services arm of Illmi Children’s Foundation.
          </p>
        </div>
        <div>
          <p className="text-[12px] font-medium uppercase tracking-[0.2em] text-gold">Company</p>
          <ul className="mt-4 space-y-2 text-[15px] text-white/80">
            {[
              ["/about", "About Us"],
              ["/services", "Services"],
              ["/sectors", "Sectors"],
              ["/work", "Our Work"],
              ["/insights", "Insights"],
              ["/contact", "Contact"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="hover:text-white">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-[12px] font-medium uppercase tracking-[0.2em] text-gold">Services</p>
          <ul className="mt-4 space-y-2 text-[15px] leading-6 text-white/80">
            {services.map((service) => (
              <li key={service.slug}>
                <Link href={`/services/${service.slug}`} className="hover:text-white">
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-[12px] font-medium uppercase tracking-[0.2em] text-gold">Connect</p>
          <ul className="mt-4 space-y-2 text-[15px] text-white/80">
            <li>Email to be confirmed</li>
            <li>Telephone to be confirmed</li>
            <li>LinkedIn to be confirmed</li>
            <li>Illmi Children’s Foundation</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-2 px-6 py-5 text-[13px] text-white/60 md:flex-row md:justify-between md:px-10">
          <p>© 2026 AWG Consulting. All rights reserved.</p>
          <p className="flex gap-4">
            <Link href="/privacy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms of Use
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
