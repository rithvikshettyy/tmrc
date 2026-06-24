import Link from "next/link";
import Image from "next/image";
import { NAV_LINKS, SOCIAL_LINKS, SITE_CONFIG } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="bg-brand-black text-white">
      <div className="mx-auto max-w-content px-6 py-section lg:px-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Image
              src="/images/logo-tmrc-white.svg"
              alt="TMRC"
              width={120}
              height={36}
            />
            <p className="mt-4 font-body text-sm text-white/60 leading-relaxed max-w-[280px]">
              {SITE_CONFIG.description}
            </p>
          </div>

          <div>
            <h3 className="font-body text-xs uppercase tracking-[0.2em] text-white/40 mb-6">
              Navigate
            </h3>
            <ul className="space-y-3">
              {[{ label: "Home", href: "/" }, ...NAV_LINKS, { label: "Join", href: "/join" }].map(
                (link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="font-body text-sm text-white/70 hover:text-brand-yellow transition-colors duration-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h3 className="font-body text-xs uppercase tracking-[0.2em] text-white/40 mb-6">
              Connect
            </h3>
            <ul className="space-y-3">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-sm text-white/70 hover:text-brand-yellow transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-body text-xs uppercase tracking-[0.2em] text-white/40 mb-6">
              Run With Us
            </h3>
            <p className="font-body text-sm text-white/60 leading-relaxed">
              {/* TODO: CLIENT-CONFIRM */}
              Every Tuesday, Thursday, Saturday & Sunday.
              <br />
              Marine Drive, Bandra, Sealink & more.
            </p>
            <Link
              href="/join"
              className="mt-4 inline-block font-body text-sm font-semibold text-brand-yellow hover:text-brand-yellow-light transition-colors"
            >
              Join the crew →
            </Link>
          </div>
        </div>

        <div className="mt-16 border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-white/40">
            © {new Date().getFullYear()} The Mumbai Run Club. All rights reserved.
          </p>
          <p className="font-body text-xs text-white/40">
            Built with heart and heavy mileage.
          </p>
        </div>
      </div>
    </footer>
  );
}
