"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { navLinks } from "@/data/home";
import { hasAuthCookie, clearAuthCookie } from "@/lib/auth";
import HouseholdsDropdown from "@/components/navigation/HouseholdsDropdown";
import VendorsDropdown from "@/components/navigation/VendorsDropdown";
import EnterpriseDropdown from "@/components/navigation/EnterpriseDropdown";

function BrighteLogo({ variant = "navy" }) {
  if (variant === "green") {
    return (
      <a href="/" className="flex items-center gap-2 shrink-0">
        <svg width="28" height="28" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <path d="M18 4C18 4 14 10 14 16C14 22 18 28 18 28" stroke="#00C98B" strokeWidth="2.5" strokeLinecap="round"/>
          <path d="M18 4C18 4 22 10 22 16C22 22 18 28 18 28" stroke="#00a876" strokeWidth="2.5" strokeLinecap="round"/>
          <path d="M4 18C4 18 10 14 16 14C22 14 28 18 28 18" stroke="#00C98B" strokeWidth="2.5" strokeLinecap="round"/>
          <path d="M4 18C4 18 10 22 16 22C22 22 28 18 28 18" stroke="#5eebb5" strokeWidth="2.5" strokeLinecap="round"/>
          <circle cx="18" cy="18" r="3" fill="#00C98B"/>
        </svg>
        <span className="text-xl font-bold tracking-tight text-brighte-dark-green">
          Brighte
        </span>
      </a>
    );
  }

  return (
    <a href="/" className="flex items-center shrink-0">
      <span className="text-2xl font-bold tracking-tight text-brighte-navy">
        Bright<span className="text-brighte-yellow">e</span>
      </span>
    </a>
  );
}

const navHrefMap = {
  "HOW IT WORKS": "/how-it-works",
};

const dropdownComponents = {
  HOUSEHOLDS: HouseholdsDropdown,
  VENDORS: VendorsDropdown,
  ENTERPRISE: EnterpriseDropdown,
};

const CLOSE_DELAY = 120;

export default function Header({ variant = "navy" }) {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const closeTimeout = useRef(null);
  const isGreen = variant === "green";

  const accentClass = isGreen
    ? "bg-brighte-green/10 text-brighte-green"
    : "bg-brighte-blue/10 text-brighte-blue";

  const textClass = isGreen ? "text-brighte-green" : "text-brighte-blue";
  const badgeClass = isGreen ? "bg-brighte-green" : "bg-brighte-blue";

  const activePillClass = isGreen
    ? "bg-brighte-green/10 text-brighte-green"
    : "bg-brighte-blue/10 text-brighte-blue";

  const linkClass = isGreen
    ? "text-[13px] font-medium tracking-wide text-brighte-dark hover:text-brighte-green transition-colors flex items-center gap-1"
    : "text-[13px] font-medium tracking-wide text-brighte-navy hover:text-brighte-blue transition-colors flex items-center gap-1";

  const loginClass = isGreen
    ? "inline-flex items-center justify-center w-[100px] h-[36px] text-[13px] font-semibold tracking-wide text-brighte-green border border-brighte-green rounded-lg hover:bg-brighte-green hover:text-white transition-colors"
    : "inline-flex items-center justify-center w-[100px] h-[36px] text-[13px] font-semibold tracking-wide text-brighte-navy border border-brighte-navy rounded-md hover:bg-brighte-navy hover:text-white transition-colors";

  const mobileLoginClass = isGreen
    ? "mt-3 inline-flex items-center justify-center w-full h-[42px] text-sm font-semibold tracking-wide text-brighte-green border border-brighte-green rounded-lg"
    : "mt-3 inline-flex items-center justify-center w-full h-[42px] text-sm font-semibold tracking-wide text-brighte-navy border border-brighte-navy rounded-md";

  const iconColor = isGreen ? "text-brighte-dark" : "text-brighte-navy";

  const clearCloseTimeout = useCallback(() => {
    if (closeTimeout.current) {
      clearTimeout(closeTimeout.current);
      closeTimeout.current = null;
    }
  }, []);

  const openDropdown = useCallback(
    (label) => {
      clearCloseTimeout();
      setActiveDropdown(label);
    },
    [clearCloseTimeout]
  );

  const scheduleClose = useCallback(() => {
    clearCloseTimeout();
    closeTimeout.current = setTimeout(() => {
      setActiveDropdown(null);
      closeTimeout.current = null;
    }, CLOSE_DELAY);
  }, [clearCloseTimeout]);

  useEffect(() => clearCloseTimeout, [clearCloseTimeout]);

  useEffect(() => {
    setIsLoggedIn(hasAuthCookie());
  }, []);

  const handleLogout = useCallback((event) => {
    event.preventDefault();
    clearAuthCookie();
    setIsLoggedIn(false);
    toast.success("You've been logged out.");
    router.push("/");
  }, [router]);

  const ActiveDropdownComponent = activeDropdown
    ? dropdownComponents[activeDropdown]
    : null;

  const isMegaMenu = activeDropdown === "HOUSEHOLDS" || activeDropdown === "VENDORS";

  return (
    <header className="relative sticky top-0 z-50 bg-white border-b border-gray-200">
      {/* Unified hover zone: nav bar + dropdown share one mouse boundary */}
      <div
        className="relative hidden lg:block"
        onMouseLeave={scheduleClose}
      >
        <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <BrighteLogo variant={variant} />

            <nav className="flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = activeDropdown === link.label;
                const href = navHrefMap[link.label];

                if (!link.hasDropdown) {
                  return (
                    <a
                      key={link.label}
                      href={href || "#"}
                      className={`${linkClass} px-3 py-2 rounded-full`}
                    >
                      {link.label}
                    </a>
                  );
                }

                return (
                  <button
                    key={link.label}
                    type="button"
                    aria-expanded={isActive}
                    aria-haspopup="true"
                    className={`${linkClass} px-3 py-2 rounded-full transition-colors ${
                      isActive ? activePillClass : ""
                    }`}
                    onMouseEnter={() => openDropdown(link.label)}
                    onClick={() =>
                      setActiveDropdown(isActive ? null : link.label)
                    }
                  >
                    {link.label}
                    <motion.span
                      animate={{ rotate: isActive ? 180 : 0 }}
                      transition={{ duration: 0.2, ease: "easeInOut" }}
                      className="inline-flex"
                    >
                      <ChevronDown className="w-3.5 h-3.5" strokeWidth={2} />
                    </motion.span>
                  </button>
                );
              })}
            </nav>

            {isLoggedIn ? (
              <a href="/" onClick={handleLogout} className={loginClass}>
                LOGOUT
              </a>
            ) : (
              <a href="/login" className={loginClass}>
                LOGIN
              </a>
            )}
          </div>
        </div>

        {/* Dropdown — pulled up to bridge the gap under the nav bar */}
        <AnimatePresence mode="wait">
          {ActiveDropdownComponent && (
            <motion.div
              key={activeDropdown}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-0 right-0 top-full -mt-1 pt-1"
              onMouseEnter={clearCloseTimeout}
            >
              <div className="mx-auto max-w-[1240px] px-5 lg:px-8 pb-3">
                <div
                  className={`${
                    isMegaMenu
                      ? "max-w-[900px] mx-auto"
                      : "flex justify-center"
                  }`}
                >
                  <ActiveDropdownComponent
                    accentClass={accentClass}
                    textClass={textClass}
                    badgeClass={badgeClass}
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile + tablet top bar (no dropdown hover zone) */}
      <div className="lg:hidden mx-auto max-w-[1240px] px-5">
        <div className="flex items-center justify-between h-16">
          <BrighteLogo variant={variant} />
          <button
            type="button"
            className={`p-2 -mr-2 ${iconColor}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              {mobileOpen ? (
                <path d="M6 6L18 18M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              ) : (
                <path d="M4 7H20M4 12H20M4 17H20" strokeLinecap="round" strokeWidth="2" stroke="currentColor"/>
              )}
            </svg>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden border-t border-gray-100 bg-white"
          >
            <nav className="px-5 py-4 flex flex-col gap-1 max-h-[80vh] overflow-y-auto">
              {navLinks.map((link) => {
                if (!link.hasDropdown) {
                  return (
                    <a
                      key={link.label}
                      href={navHrefMap[link.label] || "#"}
                      className={`py-3 text-sm font-medium tracking-wide border-b border-gray-50 ${isGreen ? "text-brighte-dark" : "text-brighte-navy"}`}
                      onClick={() => setMobileOpen(false)}
                    >
                      {link.label}
                    </a>
                  );
                }

                const isExpanded = mobileExpanded === link.label;
                const Dropdown = dropdownComponents[link.label];

                return (
                  <div key={link.label} className="border-b border-gray-50">
                    <button
                      type="button"
                      className={`w-full py-3 text-sm font-medium tracking-wide flex items-center justify-between ${isGreen ? "text-brighte-dark" : "text-brighte-navy"}`}
                      onClick={() =>
                        setMobileExpanded(isExpanded ? null : link.label)
                      }
                      aria-expanded={isExpanded}
                    >
                      {link.label}
                      <motion.span
                        animate={{ rotate: isExpanded ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </motion.span>
                    </button>

                    <AnimatePresence>
                      {isExpanded && Dropdown && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden pb-4"
                        >
                          <Dropdown
                            accentClass={accentClass}
                            textClass={textClass}
                            badgeClass={badgeClass}
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
              {isLoggedIn ? (
                <a href="/" onClick={handleLogout} className={mobileLoginClass}>
                  LOGOUT
                </a>
              ) : (
                <a href="/login" className={mobileLoginClass}>
                  LOGIN
                </a>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
