"use client";

import { AnimatedWave } from "./animated-wave";
import Image from "next/image";

const footerLinks: Record<string, { name: string; href: string }[]> = {
  Services: [
    { name: "Business websites", href: "/services" },
    { name: "Restaurant POS", href: "/products/restaurant-pos" },
    { name: "Salon POS", href: "/products/salon-pos" },
    { name: "Custom web apps", href: "/services" },
  ],
  Explore: [
    { name: "Products", href: "/products" },
    { name: "Portfolio", href: "/portfolio" },
    { name: "About Klyvero", href: "/about" },
    { name: "How we work", href: "/#how-it-works" },
  ],
  Company: [
    { name: "Start a project", href: "/contact" },
    { name: "Request a demo", href: "/contact" },
  ],
};

export function FooterSection() {
  return (
    <footer className="relative border-t border-foreground/10">
      {/* Animated wave background */}
      <div className="absolute inset-0 h-64 opacity-20 pointer-events-none overflow-hidden">
        <AnimatedWave />
      </div>
      
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Main Footer */}
        <div className="py-16 lg:py-24">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-12 lg:gap-8">
            {/* Brand Column */}
            <div className="col-span-2">
              <a href="/" aria-label="Klyvero home" className="relative mb-6 block h-12 w-48 overflow-hidden bg-[#10132f]">
                <Image src="/lg2.jpeg" alt="Klyvero" fill sizes="192px" className="object-contain" />
              </a>

              <p className="text-muted-foreground leading-relaxed mb-8 max-w-xs">
                Technology that moves business forward. We build websites and intelligent software for better business.
              </p>

            </div>

            {/* Link Columns */}
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <h3 className="text-sm font-medium mb-6">{title}</h3>
                <ul className="space-y-4">
                  {links.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-2"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-8 border-t border-foreground/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Klyvero. All rights reserved.
          </p>

          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500" />
              Built around your business
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
