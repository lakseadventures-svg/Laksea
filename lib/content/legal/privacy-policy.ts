import type { LegalDoc } from "./types";

export const privacyPolicy: LegalDoc = {
  path: "/privacy-policy",
  metaTitle: "Privacy Policy | Lak Sea Adventures Lakshadweep",
  description: "Official Privacy Policy for Lak Sea Adventures PADI Scuba Diving Center in Agatti Island, Lakshadweep.",
  schemaDescription:
    "Official Privacy Policy for Lak Sea Adventures PADI Scuba Diving Center in Agatti Island, Lakshadweep. Explains how we collect, protect, and use guest data.",
  title: "Privacy policy",
  intro: "Transparent data handling, guest security and permit confidentiality policies.",
  dateModified: "2025-08-01",
  help: {
    title: "Need help?",
    text: "Have questions about Lakshadweep permits or diving rules?",
    action: "whatsapp",
  },
  sections: [
    {
      id: "commitment",
      nav: "Commitment",
      title: "1. Overview & data commitment",
      blocks: [
        {
          type: "p",
          text: "At Lak Sea Adventures PADI Dive Resort #27943 (Agatti Island, Lakshadweep), protecting our guests' privacy and personal information is our foundational priority. This Privacy Policy details how we handle, protect and process data when you inquire, book scuba diving courses, reserve island homestays or luxury resort packages, and apply for government-mandated island permits.",
        },
        {
          type: "note",
          lead: "Strict privacy guarantee:",
          text: "We do not sell, license or lease your personal information or identification documents to commercial third parties or external marketing agencies under any circumstances.",
        },
      ],
    },
    {
      id: "data-collected",
      nav: "Data collected",
      title: "2. Information we collect",
      blocks: [
        {
          type: "p",
          text: "To fulfil booking reservations, ensure PADI diving safety and secure mandatory entry clearance into the restricted Union Territory of Lakshadweep, we collect:",
        },
        {
          type: "ul",
          items: [
            {
              lead: "Personal contact information:",
              text: "Full legal name, phone number, WhatsApp contact, email address and permanent address.",
            },
            {
              lead: "Government identification documents:",
              text: "Scanned copies of Aadhaar Card, Indian Passport or Voter ID along with police clearance documentation required by the Lakshadweep Administration for island entry permits.",
            },
            {
              lead: "PADI medical & safety records:",
              text: "Standard PADI Medical Questionnaire responses, swimming capability status and emergency contact information prior to water activities.",
            },
            {
              lead: "Travel details:",
              text: "Commercial flight timings to Agatti (AGX), inter-island speed boat vessel manifests and accommodation choices (resort / homestay).",
            },
          ],
        },
      ],
    },
    {
      id: "data-usage",
      nav: "Data usage",
      title: "3. How we use your information",
      blocks: [
        { type: "p", text: "Information collected is strictly utilised for necessary operational and legal functions:" },
        {
          type: "ul",
          items: [
            "Applying for official Lakshadweep Administration entry permits and boat manifest clearances.",
            "Registering certified divers with PADI (Professional Association of Diving Instructors) for internationally recognised scuba credentials.",
            "Customising dive equipment (BCD sizes, wetsuits, tank requirements) and instructor ratios.",
            "Sending real-time weather advisories, itinerary confirmations and sea condition updates.",
          ],
        },
      ],
    },
    {
      id: "data-security",
      nav: "Data security",
      title: "4. Data protection & encryption",
      blocks: [
        {
          type: "p",
          text: "We deploy technical, physical and digital safeguard controls. Document uploads and personal details are stored on secure servers with restricted administrative access to prevent unauthorised inspection or leakage.",
        },
      ],
    },
    {
      id: "permit-sharing",
      nav: "Permit sharing",
      title: "5. Official government permit disclosure",
      blocks: [
        {
          type: "p",
          text: "As Lakshadweep is a protected archipelago, guest identification documents are submitted exclusively to the Lakshadweep Administration, Port Authorities and District Police Authorities solely for issuing legal island entry permits and port clearance passes as mandated by Indian law.",
        },
      ],
    },
    {
      id: "contact",
      nav: "Contact us",
      title: "6. Contact our data privacy officer",
      blocks: [
        {
          type: "p",
          text: "If you wish to review, update or request the deletion of your personal records following your trip, please contact our data protection team:",
        },
        { type: "contact", heading: "Lak Sea Adventures PADI Dive Resort", phoneLabel: "Phone / WhatsApp" },
      ],
    },
  ],
};
