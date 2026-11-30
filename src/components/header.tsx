"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Menu, X } from "lucide-react";
import { mainNav, services } from "@/lib/content";
import { cn } from "@/lib/cn";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  function close() {
    setOpen(false);
    setAboutOpen(false);
    setServicesOpen(false);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="flex h-20 items-center justify-between gap-3 px-4 sm:h-24 sm:gap-6 sm:px-8">
        <Link href="/" className="min-w-0 shrink" onClick={close}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="AWG Consulting" className="h-12 w-auto max-w-[9.5rem] object-contain object-left sm:h-14 sm:max-w-none md:h-16" />
        </Link>
        <nav className="hidden min-w-0 items-center gap-4 min-[1100px]:flex xl:gap-6" aria-label="Primary">
          {mainNav.map((item) =>
            item.href === "/services" ? (
              <div key={item.href} className="group relative">
                <Link
                  href={item.href}
                  className={cn(
                    "text-[14px] text-charcoal hover:text-navy",
                    pathname.startsWith("/services") && "font-semibold text-navy",
                  )}
                >
                  Services
                </Link>
                <div className="invisible absolute top-full left-0 z-20 w-80 pt-3 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <div className="border border-line bg-white p-3 shadow-sm">
                    {services.map((service) => (
                      <Link
                        key={service.slug}
                        href={`/services/${service.slug}`}
                        className="block px-3 py-2 text-[14px] text-charcoal hover:bg-mist hover:text-navy"
                      >
                        <span className="mr-2 text-[12px] text-gold">{service.number}</span>
                        {service.title}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-[14px] text-charcoal hover:text-navy",
                  (item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)) &&
                    "font-semibold text-navy",
                )}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>
        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden h-11 shrink-0 items-center bg-gold px-4 text-[14px] font-medium text-navy transition-colors hover:bg-gold-deep min-[1100px]:inline-flex"
          >
            Discuss a Project
          </Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center border border-line text-navy min-[1100px]:hidden"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="max-h-[calc(100dvh-5rem)] overflow-x-hidden overflow-y-auto border-t border-white/10 bg-navy min-[1100px]:hidden"
            aria-label="Mobile"
          >
            <div className="flex flex-col px-5 py-4">
              <Link href="/" onClick={close} className="py-3 text-[16px] text-white">
                Home
              </Link>
              <button
                type="button"
                className="flex items-center justify-between py-3 text-left text-[16px] text-white"
                onClick={() => setAboutOpen((value) => !value)}
              >
                About Us
                <ChevronDown className={cn("h-4 w-4 transition", aboutOpen && "rotate-180")} />
              </button>
              {aboutOpen && (
                <>
                  <Link href="/about" onClick={close} className="py-1.5 pl-4 text-[15px] text-white/70">
                    About overview
                  </Link>
                  <Link href="/about/faculty" onClick={close} className="pb-2 pl-4 text-[15px] text-white/70">
                    Meet the Faculty
                  </Link>
                </>
              )}
              <button
                type="button"
                className="flex items-center justify-between py-3 text-left text-[16px] text-white"
                onClick={() => setServicesOpen((value) => !value)}
              >
                Services
                <ChevronDown className={cn("h-4 w-4 transition", servicesOpen && "rotate-180")} />
              </button>
              {servicesOpen && (
                <>
                  <Link href="/services" onClick={close} className="py-1.5 pl-4 text-[15px] text-white/70">
                    All services
                  </Link>
                  {services.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      onClick={close}
                      className="py-1.5 pl-4 text-[15px] text-white/70"
                    >
                      {service.title}
                    </Link>
                  ))}
                </>
              )}
              {[
                ["/sectors", "Sectors"],
                ["/work", "Our Work"],
                ["/insights", "Insights"],
                ["/contact", "Contact"],
              ].map(([href, label]) => (
                <Link key={href} href={href} onClick={close} className="py-3 text-[16px] text-white">
                  {label}
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={close}
                className="mt-2 inline-flex h-12 items-center justify-center bg-gold text-[15px] font-medium text-navy"
              >
                Discuss a Project
              </Link>
              <p className="mt-4 pb-2 text-[13px] text-white/60">Illmi Children’s Foundation</p>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
