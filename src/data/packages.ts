export interface CarePlanOption {
  price: string;
  qualifier?: string;
  commitment: string;
}

export interface ServicePackage {
  id: "starter" | "business" | "custom";
  name: string;
  price: string;
  priceLabel: string;
  bestFor: string;
  scope: string[];
  revisions: string;
  additionalPages?: string;
  ownership: string;
  carePlan: CarePlanOption;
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
    price: "$250",
    priceLabel: "setup",
    bestFor: "A new or small business that needs one clear, professional page.",
    scope: [
      "One-page website",
      "Responsive build for phones, tablets, and desktops",
      "A focused layout for your core business information and next step",
    ],
    revisions: "One revision round",
    ownership:
      "After the setup fee is paid, you receive the custom source and build files delivered for the project.",
    carePlan: {
      price: "$97/month",
      commitment: "Optional, with no long-term commitment",
    },
  },
  {
    id: "business",
    name: "Business",
    price: "$500",
    priceLabel: "bundled setup",
    bestFor: "An established business that needs room for distinct services and contact information.",
    scope: [
      "Up to three pages",
      "Responsive build for phones, tablets, and desktops",
      "Separate space for key services and contact information",
    ],
    revisions: "Two revision rounds",
    additionalPages: "$250 per additional page",
    ownership:
      "After the setup fee is paid, you receive the custom source and build files delivered for the project.",
    carePlan: {
      price: "$97/month",
      commitment: "Optional, with no long-term commitment",
    },
  },
  {
    id: "custom",
    name: "Custom",
    price: "$2,500",
    priceLabel: "starting price",
    bestFor: "A larger site or a project that needs discovery, advanced features, or custom integrations.",
    scope: [
      "Scope defined in a project proposal",
      "Feature and integration planning",
      "Delivery plan based on the approved requirements",
    ],
    revisions: "Defined in the project proposal",
    ownership:
      "After the project fee is paid, you receive the custom source and build files identified in the proposal.",
    carePlan: {
      price: "Around $250/month",
      qualifier: "Starting point; final price depends on complexity",
      commitment: "Optional, with no long-term commitment",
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
  "Third-party fonts, libraries, stock assets, and services remain subject to their original licenses.",
  "The final service agreement identifies the exact deliverables for your project.",
];

export const addOns = [
  "Online booking",
  "E-commerce",
  "Membership features",
  "Custom integrations",
];

export const standardServiceExclusions = [
  "Substantive copywriting",
  "Brand identity design",
  "Ongoing content production",
  "Social media management",
  "Hosting",
  "Domain management",
];

export const carePlanDetails = {
  introduction:
    "Care plans are optional ongoing support after launch and may be cancelled without a long-term commitment. The final service agreement sets cancellation timing, request limits, supported hosting access, and reporting cadence before care begins.",
  mayInclude: [
    "Security and dependency updates",
    "Uptime monitoring",
    "Analytics checks",
    "Technical and on-page SEO tasks",
  ],
  note:
    "Care plans do not promise search rankings or traffic growth. Hosting, domain management, copywriting, branding, ongoing content production, and social media management are outside the standard offer.",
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
      "The target is one to two weeks after you provide the final copy, logo, imagery, and other required content. Final timing depends on the approved scope and timely feedback.",
  },
  {
    question: "How do the included edits work?",
    answer:
      "Starter includes one revision round, Business includes two, and Custom revisions are defined in the proposal. The service agreement will define the revision boundaries before work begins so both sides know what is included.",
  },
  {
    question: "Is SEO included?",
    answer:
      "Technical and on-page SEO tasks may be defined in a care plan or Custom proposal. Search rankings and traffic growth cannot be guaranteed.",
  },
  {
    question: "Who owns the website?",
    answer:
      "You own your domain, the content you supply, and the custom source and build files delivered after the setup or project fee is paid. Third-party assets and services keep their original license terms.",
  },
  {
    question: "Are hosting and domain management included?",
    answer:
      "No. You retain ownership and responsibility for the hosting and domain accounts. Any supported hosting access needed for a care plan is documented in the service agreement.",
  },
  {
    question: "What is the next step?",
    answer: `Email ${contactEmail} with your business name, the package you are considering, and a short description of what you need. David will reply within two business days.`,
  },
];
