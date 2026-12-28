import React from "react";
import { Link } from "react-router";
import viteLogo from "@/assets/vite.svg";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border/60 bg-background md:pb-15 pt-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-8 py-10 sm:px-10 md:flex-row lg:px-10">
        {/* Brand & Origin Story */}
        <div className="flex flex-col items-center gap-2 text-center md:items-start md:text-left">
          <Link to="/" className="flex items-center gap-2">
            <img
              src="/bowen-assess-logo.svg"
              alt="Bowen Assess Logo"
              className="h-6 w-6 object-contain"
            />
            <span className="text-[20px] font-bold tracking-tight text-foreground">
              Bowen Assess
            </span>
          </Link>

          <p className="max-w-md text-xs leading-relaxed text-muted-foreground">
            Built by a student who didn&apos;t want the hassle of manually
            assessing—nor wanted to pay for any service.
          </p>
        </div>

        {/* Quick Section Links & Copyright */}
        <div className="flex flex-col items-center gap-3 md:items-end">
          <nav className="flex items-center gap-6 text-[15px] font-medium text-muted-foreground">
            <a href="#how-it-works" className="transition-colors hover:text-foreground">
              How it Works
            </a>
            <a href="#pricing" className="transition-colors hover:text-foreground">
              Pricing
            </a>
            <a href="#faq" className="transition-colors hover:text-foreground">
              FAQ
            </a>
          </nav>

          <p className="text-xs text-muted-foreground">
            &copy; {currentYear} Bowen Assess. Free forever.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;