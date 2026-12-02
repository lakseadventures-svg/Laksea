import { site } from "@/lib/site";
import type { LegalDoc } from "./types";

export const gdprPolicy: LegalDoc = {
  path: "/gdpr-policy",
  metaTitle: "GDPR Policy | Lak Sea Adventures Lakshadweep",
  description:
    "How Lak Sea Adventures collects, uses, stores and protects the personal data of EU/EEA visitors under the GDPR (Regulation 2016/679).",
  schemaDescription: "GDPR Privacy Policy for Lak Sea Adventures PADI Dive Resort, Agatti Island, Lakshadweep, India.",
  title: "GDPR policy",
  intro: "How we collect, use, store and protect personal data of EU & EEA visitors under GDPR (EU) 2016/679.",
  dateModified: "2025-08-01",
  help: {
    title: "Exercise your rights",
    text: "GDPR request or privacy concern? Contact us directly.",
    action: "email",
  },
  preamble: [
    {
      type: "p",
      lead: "Effective date: 1 August 2025.",
      text: `At Lak Sea Adventures, we are committed to protecting your personal data and respecting your privacy. This GDPR Policy explains how we collect, use, store and protect your personal information in accordance with the General Data Protection Regulation (GDPR) (EU) 2016/679. This policy applies to visitors from the European Union (EU) and European Economic Area (EEA) who access our website at ${site.url}/.`,
    },
  ],
  sections: [
    {
      id: "scope",
      nav: "Scope",
      title: "1. Scope of this policy",
      blocks: [
        { type: "p", text: "This GDPR Policy explains:" },
        {
          type: "ul",
          items: [
            "What personal data we collect from you",
            "How we collect and use your data",
            "The legal basis for processing your data",
            "How we protect your information",
            "Your rights under the GDPR",
          ],
        },
        {
          type: "p",
          text: "By using our website or submitting your personal information, you acknowledge the practices described in this policy.",
        },
      ],
    },
    {
      id: "data-we-collect",
      nav: "Data we collect",
      title: "2. Personal data we collect",
      blocks: [
        { type: "h3", text: "2.1 Information you provide" },
        { type: "p", text: "We may collect personal information when you:" },
        {
          type: "ul",
          items: [
            "Book scuba diving sessions or tour packages",
            "Submit an inquiry through our contact forms",
            "Request pricing or travel information",
            "Register for PADI scuba diving courses",
            "Contact us via email, phone or WhatsApp",
          ],
        },
        { type: "p", text: "This information may include:" },
        {
          type: "ul",
          items: [
            "Full name & email address",
            "Phone number & country of residence",
            "Travel dates & number of participants",
            "Emergency contact details (required for diving activities)",
            "Booking preferences & documents voluntarily submitted",
          ],
        },
        { type: "h3", text: "2.2 Information collected automatically" },
        { type: "p", text: "When you visit our website, we may automatically collect:" },
        {
          type: "ul",
          items: [
            "IP address, browser type & device information",
            "Operating system & pages visited",
            "Time spent on website, referral source & usage statistics",
          ],
        },
        { type: "h3", text: "2.3 Information from third-party services" },
        { type: "p", text: "We may receive data from trusted third-party services such as:" },
        {
          type: "ul",
          items: ["Google Analytics & Google Ads", "Social media platforms", "Online booking or payment providers"],
        },
      ],
    },
    {
      id: "why-we-process",
      nav: "Why we process",
      title: "3. Why we process your personal data",
      blocks: [
        { type: "p", text: "We process your personal information to:" },
        {
          type: "ul",
          items: [
            "Confirm and manage scuba diving bookings",
            "Arrange Lakshadweep tour packages",
            "Respond to inquiries and provide customer support",
            "Process payments securely",
            "Improve website performance and enhance user experience",
            "Send booking confirmations",
            "Send promotional offers (only with your consent)",
            "Comply with legal obligations",
          ],
        },
      ],
    },
    {
      id: "legal-basis",
      nav: "Legal basis",
      title: "4. Legal basis for processing",
      blocks: [
        {
          type: "p",
          text: "Under GDPR, we process your personal data based on one or more of the following legal grounds:",
        },
        {
          type: "ul",
          items: [
            {
              lead: "Your consent:",
              text: "You have given clear consent for us to process your personal data for a specific purpose (e.g. marketing emails).",
            },
            {
              lead: "Performance of a contract:",
              text: "Processing is necessary to fulfil a booking or service agreement you have entered into with us.",
            },
            {
              lead: "Legitimate business interests:",
              text: "Processing is necessary for our legitimate interests, provided these are not overridden by your rights.",
            },
            {
              lead: "Compliance with legal obligations:",
              text: "Processing is required to comply with a legal obligation (e.g. government regulations in Lakshadweep).",
            },
          ],
        },
      ],
    },
    {
      id: "cookies",
      nav: "Cookies",
      title: "5. Cookies and tracking technologies",
      blocks: [
        { type: "p", text: "Our website uses cookies and similar technologies to:" },
        {
          type: "ul",
          items: [
            "Improve website functionality and remember user preferences",
            "Measure website traffic and analyse visitor behaviour",
            "Support advertising and marketing campaigns",
          ],
        },
        {
          type: "p",
          text: "You can manage or disable cookies through your browser settings. Some website features may not function properly if cookies are disabled.",
        },
      ],
    },
    {
      id: "data-security",
      nav: "Data security",
      title: "6. Data security",
      blocks: [
        {
          type: "p",
          text: "We use appropriate technical and organisational measures to protect your personal information, including:",
        },
        {
          type: "ul",
          items: [
            "SSL-encrypted website connections",
            "Secure servers and hosting",
            "Restricted access to customer data",
            "Regular software and security updates",
            "Secure data storage practices",
          ],
        },
        {
          type: "p",
          text: "Although we strive to protect your information, no internet transmission is completely secure. We cannot guarantee absolute security of data transmitted to our website.",
        },
      ],
    },
    {
      id: "data-sharing",
      nav: "Data sharing",
      title: "7. Sharing of personal information",
      blocks: [
        {
          type: "p",
          text: "We do not sell your personal data. Your information may only be shared with trusted third parties when necessary, including:",
        },
        {
          type: "ul",
          items: [
            "Payment service providers",
            "Website hosting providers",
            "Email communication services",
            "Analytics providers (e.g. Google Analytics)",
            "Government authorities where legally required (e.g. Lakshadweep Administration for entry permits)",
          ],
        },
        { type: "p", text: "All third parties are expected to maintain appropriate privacy and security standards." },
      ],
    },
    {
      id: "international-transfers",
      nav: "International transfers",
      title: "8. International data transfers",
      blocks: [
        {
          type: "p",
          text: "As Lak Sea Adventures operates from India, your personal information may be processed outside the European Economic Area (EEA). Whenever international transfers occur, we take appropriate safeguards to ensure your information remains protected in accordance with GDPR requirements, which may include:",
        },
        {
          type: "ul",
          items: [
            "Standard Contractual Clauses (SCCs) approved by the European Commission",
            "Adequacy decisions where applicable",
            "Other appropriate transfer mechanisms recognised under GDPR",
          ],
        },
      ],
    },
    {
      id: "retention",
      nav: "Retention",
      title: "9. Data retention",
      blocks: [
        { type: "p", text: "We retain personal information only for as long as necessary to:" },
        {
          type: "ul",
          items: [
            "Deliver requested services and complete bookings",
            "Meet legal, tax and regulatory obligations",
            "Resolve disputes and enforce agreements",
            "Improve our business operations",
          ],
        },
        { type: "p", text: "When personal data is no longer required, it will be securely deleted or anonymised." },
      ],
    },
    {
      id: "your-rights",
      nav: "Your rights",
      title: "10. Your GDPR rights",
      blocks: [
        { type: "p", text: "If you are located in the EU or EEA, you have the following rights under GDPR:" },
        {
          type: "terms",
          items: [
            { term: "Right to access", text: "Request a copy of the personal data we hold about you." },
            { term: "Right to rectification", text: "Correct inaccurate or incomplete personal data." },
            { term: "Right to erasure", text: "Request deletion of your data (“right to be forgotten”)." },
            { term: "Right to restrict processing", text: "Limit how we use your personal data." },
            { term: "Right to object", text: "Object to processing based on legitimate interests or direct marketing." },
            { term: "Right to data portability", text: "Receive your data in a structured, machine-readable format." },
            { term: "Withdraw consent", text: "Withdraw consent at any time without affecting prior processing." },
            { term: "Lodge a complaint", text: "Complain to your local Data Protection Authority (DPA)." },
          ],
        },
        {
          type: "p",
          text: "We will respond to all GDPR requests within the time period required by law (generally within 30 days). To exercise any of these rights, please contact us using the details in section 13 below.",
        },
      ],
    },
    {
      id: "children",
      nav: "Children",
      title: "11. Children's privacy",
      blocks: [
        {
          type: "p",
          text: "Our scuba diving services and website are not intended for children under the age of 16 without parental or legal guardian consent. We do not knowingly collect personal information from children without appropriate authorisation. If you believe we have inadvertently collected data from a minor, please contact us immediately so we can delete it.",
        },
      ],
    },
    {
      id: "policy-changes",
      nav: "Policy changes",
      title: "12. Changes to this GDPR policy",
      blocks: [
        {
          type: "p",
          text: "We may update this GDPR Policy from time to time to reflect changes in legal requirements, business practices or website functionality. The latest version will always be published on this page with the effective date updated accordingly. We encourage you to review this policy periodically.",
        },
      ],
    },
    {
      id: "contact",
      nav: "Contact us",
      title: "13. Contact us",
      blocks: [
        {
          type: "p",
          text: "If you have any questions about this GDPR Policy, wish to exercise your GDPR rights, or have a privacy concern, please contact us:",
        },
        { type: "contact", heading: "Lak Sea Adventures PADI Dive Resort #27943" },
        { type: "p", text: "We are committed to responding promptly to all privacy and data protection requests." },
      ],
    },
  ],
};
