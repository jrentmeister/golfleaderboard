import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Trophy, Menu } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/leaderboard", label: "Leaderboard" },
    { href: "/create-event", label: "Create Event" },
    { href: "/add-teams", label: "Add Teams" },
    { href: "/score-entry", label: "Update Scores" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-primary text-primary-foreground border-b border-primary-border shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/">
            <a className="flex items-center gap-2 hover-elevate rounded-md px-2 py-1" data-testid="link-home">
              <Trophy className="w-6 h-6 text-accent" />
              <span className="text-xl font-serif font-bold hidden sm:inline">
                Championship Leaderboard
              </span>
              <span className="text-xl font-serif font-bold sm:hidden">
                Leaderboard
              </span>
            </a>
          </Link>

          <nav className="hidden md:flex items-center gap-2">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <Button
                  variant={location === item.href ? "secondary" : "ghost"}
                  size="sm"
                  className={location === item.href ? "bg-primary-foreground/10" : ""}
                  data-testid={`link-nav-${item.label.toLowerCase().replace(" ", "-")}`}
                >
                  {item.label}
                </Button>
              </Link>
            ))}
          </nav>

          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {mobileMenuOpen && (
          <nav className="md:hidden mt-4 pt-4 border-t border-primary-foreground/20 space-y-2">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <Button
                  variant={location === item.href ? "secondary" : "ghost"}
                  size="sm"
                  className={`w-full justify-start ${
                    location === item.href ? "bg-primary-foreground/10" : ""
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                  data-testid={`link-mobile-${item.label.toLowerCase().replace(" ", "-")}`}
                >
                  {item.label}
                </Button>
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
