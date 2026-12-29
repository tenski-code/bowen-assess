import { useState } from "react";
import { Link } from "react-router";
import { Menu, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "../contexts/AuthContext";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import viteLogo from "../assets/vite.svg"; // Keep your existing logo import

const navLinks = [
  { href: "#how-it-works", label: "How it Works" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

export function Navbar() {
    const {isLoggedIn} = useAuth()
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5 transition-opacity hover:opacity-90">
          <img src='/bowen-assess-logo.svg' alt="Bowen Assess Logo" className="h-8 w-8 object-contain" />
          <span className="text-xl font-bold tracking-tight text-foreground">
            Bowen Assess
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex md:items-center md:gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex md:items-center md:gap-4">
          {!isLoggedIn ? (
            <>
              <Link
                to="/login"
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                Log in
              </Link>
              <Button asChild className="rounded-full px-6 shadow-sm">
                <Link to="/register">
                  Register <ArrowRight className="ml-1.5 h-4 w-4" />
                </Link>
              </Button>
            </>
          ) : (
            <Button asChild className="rounded-full px-6 shadow-sm">
              <Link to="/dashboard">Dashboard</Link>
            </Button>
          )}
        </div>

        {/* Mobile Menu Trigger (Sheet) */}
        <div className="flex md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Toggle Menu">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>

            <SheetContent side="right" className="flex w-75 flex-col justify-between sm:w-87.5">
              <div>
                <SheetHeader className="border-b pb-4 text-left">
                  <SheetTitle className="flex items-center gap-2.5">
                    <img src='bowen-assess-logo.svg' alt="Bowen Assess Logo" className="h-7 w-7" />
                    <span className="font-bold">Bowen Assess</span>
                  </SheetTitle>
                </SheetHeader>

                {/* Mobile Links */}
                <nav className="mt-6 flex flex-col gap-4">
                  {navLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="rounded-md px-2 py-1.5 text-base font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                    >
                      {link.label}
                    </a>
                  ))}
                </nav>
              </div>

              {/* Mobile Footer CTA */}
              <div className="border-t pt-4">
                {!isLoggedIn ? (
                  <div className="flex flex-col gap-2.5">
                    <Button asChild className="w-full" onClick={() => setIsOpen(false)}>
                      <Link to="/register">Register</Link>
                    </Button>
                    <Button asChild variant="outline" className="w-full" onClick={() => setIsOpen(false)}>
                      <Link to="/login">Log in</Link>
                    </Button>
                  </div>
                ) : (
                  <Button asChild className="w-full" onClick={() => setIsOpen(false)}>
                    <Link to="/dashboard">Go to Dashboard</Link>
                  </Button>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

export default Navbar