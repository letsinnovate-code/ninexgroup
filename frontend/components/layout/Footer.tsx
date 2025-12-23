
import React from "react";
// import Link from "next/link";
import { Separator } from "../ui/seperator";

const footerColumns = [
  {
    title: "Who We Are",
    links: [
      { name: "Purpose Led", href: "#" },
      { name: "Performance Driven", href: "#" },
      { name: "Future Ready", href: "#" },
      { name: "Leadership", href: "#" },
      { name: "Our History", href: "#" },
    ],
  },
  {
    title: "What We Do",
    links: [
      { name: "Industries", href: "#" },
      { name: "Our Brands", href: "/ninexFold/global-presence" },
      { name: "Global Presence", href: "/ninexFold/global-presence" },
    ],
  },
  {
    title: "Careers",
    links: [
      { name: "Find A Job", href: "#" },
      { name: "Leadership Programs", href: "#" },
      { name: "Tech Opportunities", href: "#" },
    ],
  },
];

const legalLinks = [
  "Terms of use",
  "Disclaimer",
  "Privacy Policy",
  "Sitemap",
  "Contact Us",
];



// app/components/Footer.tsx
import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-b from-[#0A1628] to-[#1A2840] text-white py-16 px-4 md:px-8 lg:px-16 xl:px-24  overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 bg-brand-gradient opacity-20 blur-3xl" />

      <div className="relative max-w-7xl mx-auto">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <Image
              src="https://api.builder.io/api/v1/image/assets/TEMP/e17d68d8e248bb0b5749fd61ee6f92a4054967ff?width=490"
              alt="NineXGroup"
              width={490}
              height={40}
              className="h-7 w-auto"
              priority
            />
            <p className="text-white/90 font-be-vietnam text-base font-light leading-relaxed max-w-sm">
              Stay updated with our latest cleaning tips, service updates, and helpful articles on maintaining a spotless home.
            </p>
          </div>

          {/* Who We Are */}
          <div className="space-y-9">
            <h3 className="text-white font-be-vietnam text-xl font-bold capitalize">
              Who We Are
            </h3>
            <ul className="space-y-2.5">
              {[
                { href: "/ninexFold/purpose-led", label: "Purpose Led" },
                { href: "/ninexFold/performance-driven", label: "Performance Driven" },
                { href: "/ninexFold/future-ready", label: "Future Ready" },
                { href: "/ninexFold/leadership", label: "Leadership" },
                { href: "/ninexFold/our-history", label: "Our History" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white font-be-vietnam text-base font-medium hover:text-brand-cyan transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* What We Do */}
          <div className="space-y-9">
            <h3 className="text-white font-be-vietnam text-xl font-bold capitalize">
              What We Do
            </h3>
            <ul className="space-y-2.5">
              {[
                { href: "/ninexFold/industries", label: "Industries" },
                { href: "/ninexFold/our-brands", label: "Our Brands" },
                { href: "/ninexFold/global-presence", label: "Global Presence" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white font-be-vietnam text-base font-medium hover:text-brand-cyan transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Careers */}
          <div className="space-y-9">
            <h3 className="text-white font-be-vietnam text-xl font-bold capitalize">
              Careers
            </h3>
            <ul className="space-y-2.5">
              {[
                { href: "/find-a-job", label: "Find A Job" },
                { href: "/leadership-programs", label: "Leadership Programs" },
                { href: "/tech-opportunities", label: "Tech Opportunities" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white font-be-vietnam text-base font-medium hover:text-brand-cyan transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        {/* <div className="space-y-6 pt-8 border-t border-white/10">
          <div className="flex flex-wrap items-center justify-center gap-2 text-white/90 font-be-vietnam text-base">
            {[
              { href: "/terms", label: "Terms of use" },
              { href: "/disclaimer", label: "Disclaimer" },
              { href: "/privacy", label: "Privacy Policy" },
              { href: "/sitemap", label: "Sitemap" },
              { href: "/contact", label: "Contact Us" },
            ].map((item, index) => (
              <span key={item.href} className="flex items-center gap-2">
                <Link href={item.href} className="hover:text-white transition-colors">
                  {item.label}
                </Link>
                {index < 4 && <span>|</span>}
              </span>
            ))}
          </div>

          <p className="text-center text-white/90 font-be-vietnam text-base">
            © 2025 NinexGroup — All Rights Reserved
          </p>
        </div> */}
        
        <div className="flex items-center space-y-6 pt-8 justify-between border-t border-white/10 w-full">
          <nav className="flex items-center [font-family:'Be_Vietnam',Helvetica] font-normal text-white text-base tracking-[0] leading-[19.2px]">
            {legalLinks.map((link, index) => (
              <React.Fragment key={index}>
                {index > 0 && (
                  <span className="mx-4">|</span>
                )}
                <a href="#" className="hover:text-[#12d3ff] transition-colors">
                  {link}
                </a>
              </React.Fragment>
            ))}
          </nav>

          <p className="[font-family:'Be_Vietnam',Helvetica] font-normal text-white text-base text-center tracking-[0] leading-[19.2px]">
            © 2025 NinexGroup — All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
