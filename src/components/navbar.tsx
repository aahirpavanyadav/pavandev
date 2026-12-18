"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LogOut, Menu, User, X } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import { Button, ButtonLink, Container, ThemeToggle } from "@/components/ui";
import { MOTION_EASE, MOTION_SPRING, MOTION_TIMING } from "@/lib/motion";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

export interface NavItem {
  label: string;
  href: string;
}

const DEFAULT_NAV_ITEMS: readonly NavItem[] = [
  { label: "Work", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export interface NavbarProps {
  brandName?: string;
  items?: readonly NavItem[];
}

/**
 * Responsive portfolio navigation bar with theme toggle and Supabase auth buttons.
 * Logged out: Login / Register. Logged in: My Account / Log out.
 */
export function Navbar({
  brandName = "pavandev.in",
  items = DEFAULT_NAV_ITEMS,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authReady, setAuthReady] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const pathname = usePathname();
  const router = useRouter();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const nextScrolled = latest > 16;
    if (nextScrolled !== scrolled) {
      setScrolled(nextScrolled);
    }
  });

  useEffect(() => {
    const supabase = createClient();
    let active = true;

    supabase.auth.getUser().then(({ data, error }) => {
      if (!active) return;
      setIsAuthenticated(!error && Boolean(data.user));
      setAuthReady(true);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!active) return;
      setIsAuthenticated(Boolean(session?.user));
      setAuthReady(true);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  async function handleSignOut() {
    try {
      const supabase = createClient();
      await supabase.auth.signOut();
      setIsAuthenticated(false);
      setMobileMenuOpen(false);
      router.push("/");
      router.refresh();
    } catch {
      setMobileMenuOpen(false);
    }
  }

  const returnTo = encodeURIComponent(pathname || "/");
  const loginHref = `/login?next=${returnTo}`;
  const registerHref = `/register?next=${returnTo}`;

  return (
    <header
      className={cn(
        "sticky top-0 z-40 transition-all duration-300",
        scrolled
          ? "border-b border-border/80 bg-surface/80 shadow-xs backdrop-blur-md"
          : "border-b border-border bg-surface/95 backdrop-blur-xs",
      )}
    >
      <Container>
        <nav
          aria-label="Primary navigation"
          className="flex h-16 items-center justify-between gap-4"
        >
          <Link
            href="/"
            className="font-mono text-sm font-semibold tracking-tight text-foreground transition-colors hover:text-accent"
          >
            {brandName}
          </Link>

          <div className="hidden items-center gap-5 md:flex">
            <ul className="flex items-center gap-6">
              {items.map((item) => {
                const isActive =
                  item.href !== "/" &&
                  !item.href.startsWith("/#") &&
                  pathname.startsWith(item.href);

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "relative py-1.5 text-sm font-medium transition-colors hover:text-foreground",
                        isActive ? "text-foreground" : "text-foreground-muted",
                      )}
                    >
                      {item.label}
                      {isActive && (
                        <motion.span
                          layoutId="navbar-active-indicator"
                          transition={MOTION_SPRING}
                          aria-hidden="true"
                          className="absolute inset-x-0 -bottom-[1px] h-[2px] rounded-full bg-accent"
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <ThemeToggle />

            {!authReady ? (
              <div
                aria-hidden="true"
                className="h-9 w-36 animate-pulse rounded-md border border-border bg-surface-subtle"
              />
            ) : isAuthenticated ? (
              <div className="flex items-center gap-2">
                <ButtonLink href="/account" variant="outline" size="sm">
                  <User className="h-3.5 w-3.5" aria-hidden="true" />
                  My Account
                </ButtonLink>
                <Button variant="ghost" size="sm" onClick={handleSignOut}>
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  Log out
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <ButtonLink href={loginHref} variant="outline" size="sm">
                  Login
                </ButtonLink>
                <ButtonLink href={registerHref} variant="primary" size="sm">
                  Register
                </ButtonLink>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-surface text-foreground-muted transition-colors hover:border-border-strong hover:text-foreground"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>

        <AnimatePresence initial={false}>
          {mobileMenuOpen && (
            <motion.div
              id="mobile-navigation"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: MOTION_TIMING.fast, ease: MOTION_EASE }}
              className="overflow-hidden border-t border-border md:hidden"
            >
              <ul className="flex flex-col gap-1 py-3">
            {items.map((item) => {
              const isActive =
                item.href !== "/" &&
                !item.href.startsWith("/#") &&
                pathname.startsWith(item.href);

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "block rounded-md px-3 py-2.5 text-sm font-medium transition-colors hover:bg-surface-subtle hover:text-foreground",
                      isActive
                        ? "bg-surface-subtle text-foreground"
                        : "text-foreground-muted",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}

            {authReady &&
              (isAuthenticated ? (
                <li className="mt-2 flex items-center gap-2 border-t border-border px-3 pt-3">
                  <ButtonLink
                    href="/account"
                    variant="outline"
                    size="sm"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex-1"
                  >
                    My Account
                  </ButtonLink>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleSignOut}
                    className="flex-1"
                  >
                    Log out
                  </Button>
                </li>
              ) : (
                <li className="mt-2 flex items-center gap-2 border-t border-border px-3 pt-3">
                  <ButtonLink
                    href={loginHref}
                    variant="outline"
                    size="sm"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex-1"
                  >
                    Login
                  </ButtonLink>
                  <ButtonLink
                    href={registerHref}
                    variant="primary"
                    size="sm"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex-1"
                  >
                    Register
                  </ButtonLink>
                </li>
              ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </Container>
    </header>
  );
}
