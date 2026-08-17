export const householdsMenu = {
  left: {
    title: "NEW TO SOLVANTA",
    subtitle: "Explore finance options",
    icon: "sparkles",
    items: [
      { label: "0% Interest Payment Plan", icon: "percent", href: "/households/zero-interest-payment-plan" },
      { label: "Solvanta Green Loan", icon: "leaf", href: "/households/green-loan" },
      { label: "Solvanta Personal Loan", icon: "user", href: "/households/personal-loan" },
      { label: "HEUF Discounted Green Loan", icon: "tag", href: "/households/heuf-discounted-green-loan" },
      {
        label: "NSW Home Energy Saver Loan",
        icon: "home",
        href: "/households/nsw-home-energy-saver-loan",
        badge: "NEW",
      },
      {
        label: "ACT Sustainable Household Scheme",
        icon: "users",
        href: "/households/act-sustainable-household-scheme",
        children: [
          { label: "Loans for households", href: "/households/act-sustainable-household-scheme/households" },
          { label: "Loans for communities", href: "/households/act-sustainable-household-scheme/communities" },
          { label: "Home Energy Support Program", href: "/households/act-sustainable-household-scheme/home-energy-support-program" },
        ],
      },
      { label: "ACT Solar for Apartments", icon: "building", href: "/households/act-solar-for-apartments" },
      { label: "TAS Energy Saver Loan Scheme", icon: "map", href: "/households/tas-energy-saver-loan-scheme" },
      { label: "Electrify 2515", icon: "zap", href: "/households/electrify-2515" },
      { label: "Browse home improvements", icon: "wrench", href: "/households/browse-home-improvements" },
    ],
  },
  right: {
    title: "EXISTING CUSTOMERS",
    subtitle: "Manage and get support",
    icon: "user-circle",
    items: [
      { label: "Manage my account", icon: "user-circle", href: "/households/manage-my-account" },
      { label: "Get the Solvanta app", icon: "smartphone", href: "/households/get-the-brighte-app" },
      { label: "Help centre", icon: "help-circle", href: "/households/help-centre" },
    ],
  },
};

export const vendorsMenu = {
  left: {
    title: "NEW VENDORS",
    subtitle: "Get started with Solvanta",
    icon: "handshake",
    items: [
      { label: "Why partner with us?", icon: "user", href: "/vendors/why-partner-with-us" },
      { label: "NSW Home Energy Saver Loan", icon: "home", href: "/vendors/nsw-home-energy-saver-loan" },
      { label: "ACT Sustainable Household Scheme", icon: "users", href: "/vendors/act-sustainable-household-scheme" },
    ],
  },
  right: {
    title: "EXISTING VENDORS",
    subtitle: "Manage and grow your business",
    icon: "user",
    cardItems: [
      { label: "Get the Solvanta vendor app", icon: "smartphone", href: "/vendors/vendor-app" },
      { label: "Marketing hub", icon: "megaphone", href: "/vendors/marketing-hub" },
      { label: "Support", icon: "headphones", href: "/vendors/support" },
    ],
  },
};

export const enterpriseMenu = {
  items: [
    {
      label: "For Governments",
      description: "Tailored solutions for government initiatives",
      icon: "landmark",
      href: "/enterprise/governments",
    },
    {
      label: "For Corporates",
      description: "Empowering corporate sustainability",
      icon: "briefcase",
      href: "/enterprise/corporates",
    },
    {
      label: "For Communities",
      description: "Supporting community organisations",
      icon: "users",
      href: "/enterprise/communities",
    },
  ],
};
