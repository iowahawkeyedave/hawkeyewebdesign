export interface MonthlyServiceOption {
  commitment: string;
  includes: string[];
}

export interface ServicePackage {
  id: "starter" | "business" | "custom";
  name: string;
  setupPrice: string;
  setupPriceLabel: string;
  monthlyPrice: string;
  monthlyPriceLabel: string;
  bestFor: string;
  scope: string[];
  revisions: string;
  additionalPages?: string;
  ownership: string;
  monthlyService: MonthlyServiceOption;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceProcessStep {
  title: string;
  description: string;
}

export const contactEmail = "david@hawkeyewebdesign.dev";

export const servicePackages: ServicePackage[] = [
  {
    id: "starter",
    name: "Starter",
    setupPrice: "$750",
    setupPriceLabel: "one-time setup",
    monthlyPrice: "$150",
    monthlyPriceLabel: "per month",
    bestFor: "A new business, product launch, or focused page that needs to turn visits into inquiries.",
    scope: [
      "Single-page landing site for services, about, contact, and social links",
      "Custom design matching your brand",
      "Mobile-responsive build for all devices",
      "Contact form and click-to-call action",
      "Foundational SEO and analytics setup",
      "Launch target of one to two weeks",
    ],
    revisions: "One revision round",
    ownership:
      "After the setup fee is paid, you own the custom source and build files delivered for the project. Third-party services keep their original licenses.",
    monthlyService: {
      commitment: "Month to month; cancel anytime",
      includes: [
        "Hosting, SSL, backups, and security updates",
        "Up to one hour of site updates or two small edit requests per month",
        "Email support",
        "Monthly dashboard report",
      ],
    },
  },
  {
    id: "business",
    name: "Business",
    setupPrice: "$1,500",
    setupPriceLabel: "one-time setup",
    monthlyPrice: "$399",
    monthlyPriceLabel: "per month",
    bestFor: "An established small business that needs a professional multi-page presence and ongoing local visibility support.",
    scope: [
      "Up to three pages: Home, About, and Services/Contact",
      "Custom design matching your brand",
      "Mobile-responsive build for all devices",
      "Contact forms, click-to-call, and map embed",
      "Foundational SEO and analytics setup",
      "Blog capability",
      "Launch target of two to three weeks",
    ],
    revisions: "Two revision rounds",
    additionalPages: "$250–$300 per additional page",
    ownership:
      "After the setup fee is paid, you own the custom source and build files delivered for the project. Third-party services keep their original licenses.",
    monthlyService: {
      commitment: "Month to month; cancel anytime",
      includes: [
        "Everything in Starter",
        "Up to two hours of content and site updates per month",
        "Google Business Profile setup and agreed management",
        "Review request automation",
        "Structured data and local-search setup",
        "Monthly dashboard and performance report",
      ],
    },
  },
  {
    id: "custom",
    name: "Custom",
    setupPrice: "From $5,000",
    setupPriceLabel: "one-time setup",
    monthlyPrice: "From $999",
    monthlyPriceLabel: "per month",
    bestFor: "A larger site or a project that needs e-commerce, memberships, integrations, or a custom growth plan.",
    scope: [
      "Custom page architecture and UX",
      "E-commerce, membership, or integration planning",
      "Advanced SEO architecture",
      "Milestone billing: 30/40/30",
      "Launch typically in six to ten weeks",
      "Final scope and delivery plan defined in a proposal",
    ],
    revisions: "Defined in the project proposal",
    ownership:
      "After the project fee is paid, you own the custom source and build files identified in the proposal. Third-party platforms, integrations, and services keep their original licenses.",
    monthlyService: {
      commitment: "Month to month; cancel anytime",
      includes: [
        "Everything in Business within the agreed monthly scope",
        "Priority support",
        "Monthly growth strategy review",
        "Local and location SEO support",
        "Content production quoted separately",
      ],
    },
  },
];

export const clientResponsibilities = [
  "Provide final website copy, logo files, and imagery before the build begins.",
  "Confirm that supplied content may be used and purchase any required stock-asset rights or licenses.",
  "Review work and send clear, timely feedback during the included revision rounds.",
  "Maintain ownership of and access to the domain and any third-party accounts the website needs.",
];

export const ownershipTerms = [
  "You own your domain and the content you supply.",
  "You retain the rights or licenses you purchase for third-party assets used in the project.",
  "You own the custom source and build files delivered after the setup or project fee is paid.",
  "You may move the delivered site to another host; migration work is scoped separately.",
  "Third-party fonts, libraries, stock assets, and services remain subject to their original licenses.",
  "The final service agreement identifies the exact deliverables for your project.",
];

export const allPackageIncludes = [
  "Domain setup guidance; you own the domain.",
  "Hosting, SSL, backups, and security updates through the monthly service.",
  "Training video and handoff walkthrough.",
  "Delivered website files after the setup or project fee is paid.",
  "Month-to-month service with no long-term contract.",
];

export const addOns = [
  "Extra page: $250–$300",
  "Professional copywriting: $250–$400",
  "Logo or brand refresh: $500+",
  "Missed-call text-back (Twilio): $50/month",
  "Paid ads management: quoted separately",
  "Booking, e-commerce, memberships, and complex integrations: quoted in Custom scope",
];

export const standardServiceExclusions = [
  "Substantive copywriting beyond the copywriting add-on",
  "Brand identity work beyond the logo or brand-refresh scope",
  "Ongoing content production beyond the agreed monthly scope",
  "Social media management",
  "Domain registration and management",
  "Third-party platform, software, transaction, and advertising fees",
  "Paid advertising spend",
];

export const monthlyServiceDetails = {
  introduction:
    "Every package includes a flat monthly service after launch. It keeps the site hosted, secure, supported, and current without a long-term contract. The final service agreement sets request limits, response expectations, reporting cadence, and any third-party costs.",
  mayInclude: [
    "Hosting, SSL, backups, and security updates",
    "Defined content and site updates within the package limit",
    "Email support and issue triage",
    "Analytics and monthly dashboard reporting",
    "Agreed technical and local-search work",
  ],
  note:
    "Monthly service supports site health and visibility; it does not guarantee rankings, traffic, or leads. Content production, paid ads, domain fees, and third-party software costs are separate unless specifically listed in the agreement.",
};

export const serviceProcess: ServiceProcessStep[] = [
  {
    title: "Send the essentials",
    description:
      "Choose a package and provide the final copy, logo, imagery, and access the approved scope requires.",
  },
  {
    title: "Review the build",
    description:
      "Review the working site and send timely feedback through the revision rounds included with your package.",
  },
  {
    title: "Launch and take ownership",
    description:
      "After the setup or project fee is paid, the site launches and you receive the custom source and build files included in the agreement.",
  },
];

export const serviceFaqs: ServiceFaq[] = [
  {
    question: "How quickly can my website be ready?",
    answer:
      "Starter targets one to two weeks, Business targets two to three weeks, and Custom projects typically take six to ten weeks after you provide the required content and access. Final timing depends on scope and timely feedback.",
  },
  {
    question: "How do the included edits work?",
    answer:
      "Starter includes one setup revision round plus up to one hour of monthly updates or two small edit requests. Business includes two setup revision rounds plus up to two hours of monthly updates. Custom revisions and monthly work are defined in the proposal.",
  },
  {
    question: "Is SEO included?",
    answer:
      "Foundational SEO and analytics setup are included in each build. Business and Custom monthly services may include agreed technical, local, or location SEO work. Search rankings, traffic, and leads cannot be guaranteed.",
  },
  {
    question: "Who owns the website?",
    answer:
      "You own your domain, the content you supply, and the custom source and build files delivered after the setup or project fee is paid. Third-party assets and services keep their original license terms.",
  },
  {
    question: "What is included in the monthly service?",
    answer:
      "Monthly service includes hosting, SSL, backups, security updates, defined site updates, support, and reporting. The exact request limit and reporting cadence depend on the package. Domain registration, third-party software, transaction fees, and advertising spend are separate.",
  },
  {
    question: "What happens if I cancel the monthly service?",
    answer:
      "The service is month to month and may be cancelled anytime under the service agreement. You keep the delivered website files after the setup or project fee is paid. Hosting migration or other handoff work is scoped separately.",
  },
  {
    question: "What is the next step?",
    answer: `Email ${contactEmail} with your business name, the package you are considering, and a short description of what you need. David will reply within two business days.`,
  },
];
