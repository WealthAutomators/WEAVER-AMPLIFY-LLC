"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { company } from "@/data/company";
import { primaryNavLinks, secondaryNavLinks } from "@/data/navigation";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { FrequencyBars } from "@/components/ui/frequency-bars";
import { SearchBar } from "@/components/navbar/search-bar";
import { cn } from "@/lib/utils";

interface NavbarProps {
  scrolled?: boolean;
}

export function Navbar({ scrolled = false }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const { itemCount } = useCart();
  const { wishlist } = useWishlist();
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <header className="border-b border-border">
      {/* Top control bar */}
      <div className={cn("bg-primary text-white transition-all duration-300", scrolled ? "py-2" : "py-2.5")}>
        <Container>
          <div className="flex items-center justify-between gap-3">
            <Link
              href="/"
              className="font-display text-sm font-bold tracking-tight sm:text-base"
            >
              WEAVER AMPLIFY
            </Link>

            <div className="hidden items-center gap-3 md:flex">
              <FrequencyBars count={8} barClassName="bg-secondary" className="h-4" />
              <span className="font-heading text-[10px] font-medium uppercase tracking-[0.2em] text-white/70">
                Curated Goods / 2026
              </span>
            </div>

            <div className="flex items-center gap-0.5">
              <Button
                variant="ghost"
                size="icon"
                className="h-9 w-9 text-white hover:bg-white/10 hover:text-white"
                onClick={() => setSearchOpen(!searchOpen)}
                aria-label="Search"
              >
                <Search className="h-[18px] w-[18px]" />
              </Button>
              <Button variant="ghost" size="icon" asChild className="h-9 w-9 text-white hover:bg-white/10 hover:text-white">
                <Link href="/profile" aria-label="Account">
                  <User className="h-[18px] w-[18px]" />
                </Link>
              </Button>
              <Button variant="ghost" size="icon" asChild className="relative h-9 w-9 text-white hover:bg-white/10 hover:text-white">
                <Link href="/wishlist" aria-label="Wishlist">
                  <Heart className="h-[18px] w-[18px]" />
                  {wishlist.length > 0 && (
                    <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-white">
                      {wishlist.length}
                    </span>
                  )}
                </Link>
              </Button>
              <Button variant="ghost" size="icon" asChild className="relative h-9 w-9 text-white hover:bg-white/10 hover:text-white">
                <Link href="/cart" aria-label="Cart">
                  <ShoppingBag className="h-[18px] w-[18px]" />
                  {itemCount > 0 && (
                    <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-secondary text-[10px] font-bold text-white">
                      {itemCount}
                    </span>
                  )}
                </Link>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-9 w-9 text-white hover:bg-white/10 hover:text-white md:hidden"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Menu"
              >
                {mobileOpen ? <X className="h-[18px] w-[18px]" /> : <Menu className="h-[18px] w-[18px]" />}
              </Button>
            </div>
          </div>
        </Container>
      </div>

      {/* Search dropdown */}
      {searchOpen && (
        <div ref={searchRef} className="border-b border-border bg-card">
          <Container className="py-3">
            <SearchBar onClose={() => setSearchOpen(false)} />
          </Container>
        </div>
      )}

      {/* Main navigation */}
      <div className={cn("hidden bg-background transition-all duration-300 md:block", scrolled ? "py-0" : "")}>
        <Container>
          <div className={cn("flex items-center justify-between transition-all duration-300", scrolled ? "py-2" : "py-3")}>
            <nav>
              <ul className="flex items-center gap-1">
                {primaryNavLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="font-heading rounded-md px-3 py-1.5 text-sm font-medium text-foreground transition-colors hover:text-secondary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav>
              <ul className="flex items-center gap-1">
                {secondaryNavLinks.map((link) => (
                  <li
                    key={link.href}
                    className="relative"
                    onMouseEnter={() => link.children && setActiveDropdown(link.label)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <Link
                      href={link.href}
                      className="font-heading rounded-md px-3 py-1.5 text-sm font-medium text-foreground transition-colors hover:text-secondary"
                    >
                      {link.label}
                    </Link>
                    {link.children && activeDropdown === link.label && (
                      <div className="absolute right-0 top-full z-50 mt-1 min-w-[210px] rounded-lg border border-border bg-card py-1.5 shadow-lg">
                        {link.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className="block px-3 py-2 text-sm text-foreground hover:bg-muted hover:text-secondary"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </Container>
      </div>

      {/* Frequency strip */}
      <div className="hidden border-b border-border bg-background px-4 py-1.5 md:block">
        <Container className="flex justify-center">
          <FrequencyBars count={24} barClassName="bg-secondary/40" className="h-3" />
        </Container>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-b border-border bg-card md:hidden">
          <Container className="py-3">
            <ul className="space-y-0.5">
              {[...primaryNavLinks, ...secondaryNavLinks].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-heading block rounded-md px-3 py-2 text-sm font-medium hover:bg-muted"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                  {link.children && (
                    <ul className="ml-3 mt-0.5 space-y-0.5 border-l border-border pl-3">
                      {link.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            className="block rounded-md px-3 py-1.5 text-sm text-muted-foreground hover:bg-muted hover:text-secondary"
                            onClick={() => setMobileOpen(false)}
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </Container>
        </div>
      )}
    </header>
  );
}
