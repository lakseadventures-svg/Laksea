import type { LegalDoc } from "./types";

export const termsAndConditions: LegalDoc = {
  path: "/terms-and-conditions",
  metaTitle: "Terms & Conditions | Lak Sea Adventures Lakshadweep",
  description:
    "Official Terms & Conditions for scuba diving courses, tour packages, homestays, and entry permits with Lak Sea Adventures.",
  schemaDescription:
    "Official Terms & Conditions for scuba diving courses, tour packages, homestays, and entry permits with Lak Sea Adventures PADI Dive Resort, Agatti Island, Lakshadweep.",
  title: "Terms & conditions",
  intro: "Clear booking policies, PADI diving safety rules and Lakshadweep travel terms.",
  dateModified: "2025-08-01",
  help: {
    title: "Need help?",
    text: "Have questions about Lakshadweep permits or diving rules?",
    action: "whatsapp",
  },
  sections: [
    {
      id: "acceptance",
      nav: "Acceptance",
      title: "1. Acceptance of booking terms",
      blocks: [
        {
          type: "p",
          text: "By submitting a reservation deposit, booking a scuba diving course, or purchasing a resort/homestay package with Lak Sea Adventures PADI Dive Resort, you agree to adhere to these operational Terms & Conditions. Please review them thoroughly before confirming your itinerary.",
        },
      ],
    },
    {
      id: "island-permits",
      nav: "Island permits",
      title: "2. Lakshadweep Administration permit rules",
      blocks: [
        { type: "p", text: "Entry into Lakshadweep is legally governed by the Union Territory Administration:" },
        {
          type: "ul",
          items: [
            {
              lead: "Document submission:",
              text: "Guests must supply valid government photo IDs (Aadhaar or Passport) and police clearance documentation at least 15 days prior to arrival.",
            },
            {
              lead: "Government discretion:",
              text: "Entry permits are issued solely by the Lakshadweep Administration. Lak Sea Adventures is not liable for permit rejections due to incomplete guest documentation or government policy updates.",
            },
            {
              lead: "Prohibited items:",
              text: "Carrying alcohol, narcotics or unauthorised items into Lakshadweep is strictly prohibited by law.",
            },
          ],
        },
      ],
    },
    {
      id: "diving-regulations",
      nav: "Diving regulations",
      title: "3. PADI scuba diving safety regulations",
      blocks: [
        {
          type: "p",
          text: "Scuba diving is a regulated ocean activity requiring physical fitness and strict protocol compliance:",
        },
        {
          type: "ul",
          items: [
            {
              lead: "PADI Medical Statement:",
              text: "All divers must complete the standard PADI Medical Questionnaire prior to water activities. Medical clearance by a certified physician is required if any medical condition is flagged.",
            },
            {
              lead: "Divemaster authority:",
              text: "PADI Instructors and Divemasters reserve absolute authority to suspend or cancel diving activities for any participant exhibiting unsafe behaviour, panic or non-compliance.",
            },
            {
              lead: "No-fly interval:",
              text: "Divers must comply with mandatory no-fly surface intervals (minimum 12 hours for single dives, 18+ hours for repeated dives) prior to departing Agatti by air.",
            },
          ],
        },
      ],
    },
    {
      id: "weather",
      nav: "Weather & holds",
      title: "4. Weather, sea conditions & cancellations",
      blocks: [
        {
          type: "p",
          text: "Water activities and speed boat transfers between Agatti, Bangaram and Thinnakara depend on sea state safety:",
        },
        {
          type: "note",
          lead: "Weather cancellation protection:",
          text: "If boat transit or diving is cancelled due to rough seas or Port Authority flags, Lak Sea Adventures will provide alternative scheduling, substitute reef activities or pro-rata refunds for unfulfilled diving sessions.",
        },
      ],
    },
    {
      id: "gear",
      nav: "Gear & liability",
      title: "5. Scuba equipment & gear care",
      blocks: [
        {
          type: "p",
          text: "Rental scuba equipment (BCDs, regulators, wetsuits, dive computers, masks, fins) is delivered inspected and working. Guests are responsible for basic care during use. Damage or loss caused by reckless handling or negligence may incur replacement fees.",
        },
      ],
    },
    {
      id: "jurisdiction",
      nav: "Legal jurisdiction",
      title: "6. Legal jurisdiction",
      blocks: [
        {
          type: "p",
          text: "These Terms & Conditions are governed by and construed under the laws of the Republic of India and the Union Territory of Lakshadweep. Any legal claims or disputes shall fall under the exclusive jurisdiction of the competent courts in Lakshadweep / Kerala, India.",
        },
      ],
    },
  ],
};
