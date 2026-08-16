import { footerNav, socialLinks } from "@/data/footer";

function BrighteSunLogo() {
  return (
    <a href="/" className="inline-flex items-start gap-2.5 group">
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <path d="M18 4C18 4 14 10 14 16C14 22 18 28 18 28" stroke="#5CB88A" strokeWidth="2.5" strokeLinecap="round"/>
        <path d="M18 4C18 4 22 10 22 16C22 22 18 28 18 28" stroke="#3D9970" strokeWidth="2.5" strokeLinecap="round"/>
        <path d="M4 18C4 18 10 14 16 14C22 14 28 18 28 18" stroke="#5CB88A" strokeWidth="2.5" strokeLinecap="round"/>
        <path d="M4 18C4 18 10 22 16 22C22 22 28 18 28 18" stroke="#7EC8A0" strokeWidth="2.5" strokeLinecap="round"/>
        <path d="M8 8C8 8 12 12 16 14" stroke="#3D9970" strokeWidth="2" strokeLinecap="round"/>
        <path d="M28 8C28 8 24 12 20 14" stroke="#7EC8A0" strokeWidth="2" strokeLinecap="round"/>
        <path d="M8 28C8 28 12 24 16 22" stroke="#7EC8A0" strokeWidth="2" strokeLinecap="round"/>
        <path d="M28 28C28 28 24 24 20 22" stroke="#3D9970" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="18" cy="18" r="3" fill="#5CB88A"/>
      </svg>
      <div className="leading-none pt-0.5">
        <span className="block text-[22px] font-bold text-[#1a2e1a] tracking-tight">Brighte</span>
        <span className="block text-[15px] font-medium text-[#5CB88A] text-right -mt-0.5">sun</span>
      </div>
    </a>
  );
}

function FacebookIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.413c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.971H15.83c-1.491 0-1.956.93-1.956 1.886v2.267h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z"/>
    </svg>
  );
}

function XIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
    </svg>
  );
}

const socialIconMap = {
  facebook: FacebookIcon,
  x: XIcon,
  instagram: InstagramIcon,
  youtube: YouTubeIcon,
};

function FooterLinks({ links }) {
  return (
    <ul className="space-y-2.5 md:space-y-3">
      {links.map((link) => (
        <li key={link.label}>
          <a
            href={link.href}
            className="text-[14px] text-[#1a2e1a]/80 hover:text-[#1a2e1a] transition-colors leading-snug"
          >
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

function AppStoreBadge() {
  return (
    <a href="#" className="inline-block hover:opacity-80 transition-opacity" aria-label="Download on the App Store">
      <svg width="135" height="40" viewBox="0 0 135 40" fill="none">
        <rect width="135" height="40" rx="6" fill="#000"/>
        <path d="M24.5 20.3c0-2.5 1.4-4.7 3.5-5.8-.9-1.3-2.3-2.1-3.9-2.1-1.6 0-2.3.8-3.5.8-1.2 0-2.1-.8-3.6-.8-1.8 0-3.5 1.1-4.4 2.8-1.9 3.3-.5 8.2 1.3 10.9.9 1.3 2 2.8 3.4 2.7 1.3-.1 1.8-.8 3.4-.8 1.6 0 2 .8 3.5.8 1.4 0 2.3-1.2 3.1-2.5.6-.9 1.1-1.9 1.4-2.9-2.2-1-3.7-3.2-3.7-5.9z" fill="#fff"/>
        <path d="M22.2 12.5c.8-1 1.4-2.4 1.2-3.8-1.2.1-2.6.8-3.4 1.8-.8.9-1.4 2.3-1.2 3.7 1.3.1 2.6-.7 3.4-1.7z" fill="#fff"/>
        <text x="44" y="15" fill="#fff" fontSize="8" fontFamily="system-ui,sans-serif">Download on the</text>
        <text x="44" y="28" fill="#fff" fontSize="14" fontWeight="600" fontFamily="system-ui,sans-serif">App Store</text>
      </svg>
    </a>
  );
}

function GooglePlayBadge() {
  return (
    <a href="#" className="inline-block hover:opacity-80 transition-opacity" aria-label="Get it on Google Play">
      <svg width="135" height="40" viewBox="0 0 135 40" fill="none">
        <rect width="135" height="40" rx="6" fill="#000"/>
        <path d="M8 8.5l12 11.5L8 31.5V8.5z" fill="#4285F4"/>
        <path d="M8 8.5l12 11.5 5-2.8L13 5.7 8 8.5z" fill="#34A853"/>
        <path d="M20 20l5-2.8L13 5.7 8 8.5l12 11.5z" fill="#FBBC04"/>
        <path d="M20 20l5 2.8L13 34.3l7-13.3L20 20z" fill="#EA4335"/>
        <text x="44" y="15" fill="#fff" fontSize="8" fontFamily="system-ui,sans-serif">GET IT ON</text>
        <text x="44" y="28" fill="#fff" fontSize="14" fontWeight="600" fontFamily="system-ui,sans-serif">Google Play</text>
      </svg>
    </a>
  );
}

export default function SiteFooter() {
  return (
    <footer className="bg-white border-t border-gray-100">
      <div className="mx-auto max-w-[1240px] px-5 lg:px-8 pt-12 md:pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[minmax(180px,220px)_repeat(4,1fr)] gap-10 lg:gap-6 xl:gap-10 mb-12 md:mb-16">
          {/* Brand + social */}
          <div className="sm:col-span-2 lg:col-span-1">
            <BrighteSunLogo />
            <div className="flex items-center gap-2.5 mt-6">
              {socialLinks.map((social) => {
                const Icon = socialIconMap[social.id];
                return (
                  <a
                    key={social.id}
                    href={social.href}
                    aria-label={social.label}
                    className="w-9 h-9 rounded-full bg-[#eef1f4] flex items-center justify-center text-[#1a2e1a]/70 hover:bg-[#e2e6ea] hover:text-[#1a2e1a] transition-colors"
                  >
                    <Icon />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Navigation / Homeowners */}
          <div>
            <h3 className="text-[15px] font-bold text-[#1a2e1a] mb-4 md:mb-5 hidden lg:block">
              {footerNav.navigation.heading}
            </h3>
            <h4 className="text-[15px] font-bold text-[#1a2e1a] mb-3 md:mb-4 lg:mt-0">
              {footerNav.navigation.groups[0].title}
            </h4>
            <FooterLinks links={footerNav.navigation.groups[0].links} />
          </div>

          {/* Partners */}
          <div>
            <div className="hidden lg:block h-[28px] mb-5" aria-hidden="true" />
            <h4 className="text-[15px] font-bold text-[#1a2e1a] mb-3 md:mb-4">
              {footerNav.partners.title}
            </h4>
            <FooterLinks links={footerNav.partners.links} />
          </div>

          {/* Brighte */}
          <div>
            <div className="hidden lg:block h-[28px] mb-5" aria-hidden="true" />
            <h4 className="text-[15px] font-bold text-[#1a2e1a] mb-3 md:mb-4">
              {footerNav.brighte.title}
            </h4>
            <FooterLinks links={footerNav.brighte.links} />
          </div>

          {/* Resources & Support */}
          <div>
            <h3 className="text-[15px] font-bold text-[#1a2e1a] mb-4 md:mb-5 hidden lg:block">
              {footerNav.resources.heading}
            </h3>
            <h4 className="text-[15px] font-bold text-[#1a2e1a] mb-3 md:mb-4">
              {footerNav.resources.groups[0].title}
            </h4>
            <FooterLinks links={footerNav.resources.groups[0].links} />
          </div>
        </div>

        {/* App download */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 md:gap-8 pb-10 md:pb-12 border-b border-gray-200">
          <p className="text-[15px] md:text-base font-medium text-[#1a2e1a] max-w-md leading-snug">
            Download the Brighte app to manage your account anytime, anywhere
          </p>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <AppStoreBadge />
            <GooglePlayBadge />
          </div>
        </div>

        {/* Legal */}
        <div className="pt-6 md:pt-8 space-y-2">
          <p className="text-[13px] text-[#1a2e1a]/70">
            © 2026 Brighte Capital Pty Limited (ABN 74 609 165 906)
            <span className="mx-1.5">·</span>
            <a href="#" className="hover:text-[#1a2e1a] transition-colors">Privacy policy</a>
            <span className="mx-1.5">·</span>
            <a href="#" className="hover:text-[#1a2e1a] transition-colors">Site terms</a>
          </p>
          <p className="text-[13px] text-[#1a2e1a]/70 leading-relaxed max-w-4xl">
            Australian Credit Licence Number 508217. All applications are subject to Brighte&apos;s credit
            approval criteria. Fees, Terms and Conditions apply.
          </p>
        </div>
      </div>
    </footer>
  );
}
