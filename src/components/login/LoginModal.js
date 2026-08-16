"use client";

import { useEffect, useId, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, Eye, EyeOff } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { isValidCredentials, setAuthCookie } from "@/lib/auth";

function BrighteLogoMark() {
  return (
    <div className="flex items-center justify-center gap-2.5">
      <svg width="32" height="32" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <path d="M18 4C18 4 14 10 14 16C14 22 18 28 18 28" stroke="#00C98B" strokeWidth="2.5" strokeLinecap="round"/>
        <path d="M18 4C18 4 22 10 22 16C22 22 18 28 18 28" stroke="#00a876" strokeWidth="2.5" strokeLinecap="round"/>
        <path d="M4 18C4 18 10 14 16 14C22 14 28 18 28 18" stroke="#00C98B" strokeWidth="2.5" strokeLinecap="round"/>
        <path d="M4 18C4 18 10 22 16 22C22 22 28 18 28 18" stroke="#5eebb5" strokeWidth="2.5" strokeLinecap="round"/>
        <circle cx="18" cy="18" r="3" fill="#00C98B"/>
      </svg>
      <span className="text-2xl font-bold tracking-tight text-brighte-green">
        Brighte
      </span>
    </div>
  );
}

export default function LoginModal({ option, onClose }) {
  const router = useRouter();
  const emailId = useId();
  const passwordId = useId();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (!option) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [option, onClose]);

  // Reset form state each time the modal opens.
  useEffect(() => {
    if (option) {
      setEmail("");
      setPassword("");
      setError("");
      setShowPassword(false);
    }
  }, [option]);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (isValidCredentials(email, password)) {
      setAuthCookie();
      onClose();
      toast.success("Welcome back! You're logged in.");
      router.push("/");
    } else {
      setError("Invalid email or password. Please try again.");
    }
  };

  if (!option || typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {option && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.button
            type="button"
            aria-label="Close login modal"
            className="absolute inset-0 bg-black/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="login-modal-title"
            className="relative w-full max-w-[420px] bg-white rounded-lg shadow-xl px-8 py-10"
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 p-1.5 text-brighte-grey hover:text-brighte-dark transition-colors rounded-full"
              aria-label="Close"
            >
              <X className="w-5 h-5" strokeWidth={1.75} />
            </button>

            <div className="flex flex-col items-center text-center">
              <BrighteLogoMark />

              <h2
                id="login-modal-title"
                className="mt-8 text-2xl font-bold text-brighte-navy"
              >
                Welcome
              </h2>

              <p className="mt-3 text-sm text-brighte-grey leading-relaxed max-w-[300px]">
                Log in to Brighte to continue to {option.portalName}.
              </p>

              <form onSubmit={handleSubmit} className="w-full mt-8 space-y-4">
                <div className="text-left">
                  <label htmlFor={emailId} className="sr-only">
                    Email address
                  </label>
                  <input
                    id={emailId}
                    type="email"
                    name="email"
                    required
                    autoComplete="email"
                    placeholder="Email address*"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 text-sm text-brighte-dark border border-gray-300 rounded-md placeholder:text-brighte-grey/70 focus:outline-none focus:border-brighte-green focus:ring-1 focus:ring-brighte-green transition-colors"
                  />
                </div>

                <div className="text-left relative">
                  <label htmlFor={passwordId} className="sr-only">
                    Password
                  </label>
                  <input
                    id={passwordId}
                    type={showPassword ? "text" : "password"}
                    name="password"
                    required
                    autoComplete="current-password"
                    placeholder="Password*"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-3 pr-11 text-sm text-brighte-dark border border-gray-300 rounded-md placeholder:text-brighte-grey/70 focus:outline-none focus:border-brighte-green focus:ring-1 focus:ring-brighte-green transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-brighte-grey hover:text-brighte-dark transition-colors"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <EyeOff className="w-[18px] h-[18px]" strokeWidth={1.75} />
                    ) : (
                      <Eye className="w-[18px] h-[18px]" strokeWidth={1.75} />
                    )}
                  </button>
                </div>

                {error && (
                  <p
                    role="alert"
                    className="text-left text-sm font-medium text-red-600"
                  >
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full py-3.5 bg-brighte-green hover:bg-brighte-green/90 text-white text-sm font-bold rounded-md transition-colors"
                >
                  Log in
                </button>
              </form>

              <p className="mt-6 text-xs text-brighte-grey leading-relaxed">
                Demo credentials — email:{" "}
                <span className="font-semibold text-brighte-dark">fintech202@gmail.com</span>
                {" "}· password:{" "}
                <span className="font-semibold text-brighte-dark">Fintech@12</span>
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
