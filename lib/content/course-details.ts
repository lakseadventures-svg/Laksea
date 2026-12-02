/**
 * Detail-page content for each course, keyed by `Course.slug`.
 * Source: the legacy `courses/*.html` "premium landing" pages.
 */

export type CourseHighlight = {
  /** Bold lead-in, e.g. "Deep dive to 30 metres". Optional for plain bullet lists. */
  term?: string;
  text: string;
};

export type CourseStep = {
  /** Sequence label, e.g. "Phase 1", "Day 2", "Module 3". */
  label: string;
  title: string;
  text?: string;
  /** Labelled parts within a step, e.g. Theory / Confined water. */
  parts?: { term: string; text: string }[];
};

export type CourseImage = { src: string; alt: string; caption?: string; note?: string };

export type CourseDetails = {
  /** Legacy <title>, reused verbatim. */
  seoTitle: string;
  /** Legacy meta description, reused verbatim. */
  seoDescription: string;
  /** Page h1. */
  heroTitle: string;
  heroIntro: string;
  /** Key numbers from the legacy stats strip (duration lives in the facts bar). */
  stats: { value: string; label: string }[];
  introTitle: string;
  intro: string[];
  highlights: CourseHighlight[];
  gallery: CourseImage[];
  /** "Who this course is for" (specialty courses only). */
  audience?: CourseHighlight[];
  syllabusTitle: string;
  syllabusIntro?: string;
  syllabus: CourseStep[];
  included: string[];
  /** Heading for the included list; defaults to "What's included". */
  includedTitle?: string;
  prerequisites: string[];
  /** Line under the price in the booking card. */
  priceNote?: string;
  why?: { title: string; intro: string; items: { title: string; text: string }[] };
  cta?: { title: string; text: string };
  faqs: { q: string; a: string }[];
  /** Slugs of 2–3 related courses. */
  related: string[];
  /** ISO 8601 duration for Course structured data. */
  workload: string;
  /** Pre-filled WhatsApp booking message (from the legacy booking buttons). */
  whatsappMessage: string;
};

/** Shared "why learn with us" block used on the PADI course pages. */
export const defaultWhy: NonNullable<CourseDetails["why"]> = {
  title: "Why learn with Lak Sea Adventures?",
  intro: "The most experienced local dive team in Lakshadweep, with top safety records and pristine island dive sites.",
  items: [
    {
      title: "PADI 5-Star certified center",
      text: "Fully compliant with international PADI safety regulations, with high-grade sanitised gear and certified professionals.",
    },
    {
      title: "30+ metres visibility",
      text: "Agatti's coral lagoon provides crystal-clear, calm training waters, ideal for mastering essential dive skills.",
    },
    {
      title: "Personalised mentorship",
      text: "Small group sizes mean your instructor gives you undivided attention and patient feedback.",
    },
    {
      title: "Thriving marine life",
      text: "Train alongside sea turtles, manta rays, reef sharks and hundreds of species of colourful reef fish.",
    },
  ],
};

export const defaultCta: NonNullable<CourseDetails["cta"]> = {
  title: "Start your PADI journey in Lakshadweep",
  text: "Message our dive instructors on WhatsApp to confirm dates, course schedules and visitor permits. Slots in each batch are limited.",
};

export const permitNote =
  "Lakshadweep requires valid visitor permits. Lak Sea Adventures helps with the full documentation and permit approvals before you arrive.";

const padiPriceNote = "Includes PADI e-Learning, gear rental, boat fees and certification fee.";

export const courseDetails: Record<string, CourseDetails> = {
  "padi-open-water-diver-course-agatti-atoll-and-bangaram-atoll": {
    seoTitle: "PADI Open Water Course in Lakshadweep, India | ₹31,000",
    seoDescription:
      "Start your underwater adventure with the PADI Open Water Diver course – the world’s most popular diver certification for beginners and aspiring scuba pros.",
    heroTitle: "PADI Open Water Diver course",
    heroIntro:
      "Your gateway to the underwater world. Earn a globally recognised lifetime diving certification with 4 ocean training dives and confined water skill sessions in Lakshadweep's turquoise lagoons.",
    stats: [
      { value: "4 dives", label: "Ocean training" },
      { value: "Max 2:1", label: "Mentor ratio" },
      { value: "18 metres", label: "Max depth" },
    ],
    introTitle: "Become a fully certified scuba diver in India's clearest ocean waters",
    intro: [
      "The PADI Open Water Diver certification turns you into an autonomous, safe diver qualified to dive to 18 metres anywhere in the world with a buddy. You learn under the direct supervision of certified PADI instructors, among pristine coral reefs.",
    ],
    highlights: [
      {
        term: "Worldwide lifetime certification",
        text: "Recognised at every dive center, liveaboard and dive resort across the globe.",
      },
      {
        term: "5 confined water skill sessions",
        text: "Master buoyancy control, mask clearing, regulator recovery and emergency safety in shallow lagoons.",
      },
      {
        term: "4 open ocean coral dives",
        text: "Real-world reef exploration with sea turtles, rays and abundant tropical marine life.",
      },
      {
        term: "All gear and digital e-Learning included",
        text: "PADI digital manuals, logbook, dive computer and high-end Cressi/Aqualung gear provided.",
      },
    ],
    gallery: [
      { src: "/images/course.jpeg", alt: "PADI Open Water Diver student learning in a coral lagoon", caption: "PADI certified training" },
      { src: "/images/course-2.jpeg", alt: "Open water diving over coral reefs in Lakshadweep", caption: "World-class lagoon dives" },
    ],
    syllabusTitle: "Training syllabus",
    syllabusIntro: "A structured PADI curriculum designed for confidence and underwater mastery.",
    syllabus: [
      {
        label: "Phase 1",
        title: "Knowledge development (e-Learning)",
        text: "Learn the core principles of scuba diving physics, physiology, dive planning and equipment handling through interactive digital materials.",
      },
      {
        label: "Phase 2",
        title: "Confined water training (skills mastery)",
        text: "Practise essential scuba skills in calm, protected lagoon waters until every procedure feels natural.",
      },
      {
        label: "Phase 3",
        title: "Open water ocean dives 1 and 2 (12 m depth)",
        text: "Apply your skills on shallow outer reef dive sites, practising buoyancy and exploring living coral habitats.",
      },
      {
        label: "Phase 4",
        title: "Open water ocean dives 3 and 4 (18 m depth) and certification",
        text: "Deeper navigation exercises, emergency ascents and dive exploration to 18 m, ending with your certification.",
      },
    ],
    included: [
      "Official PADI e-Learning digital materials and lifetime certification card",
      "Complete scuba gear rental (BCD, regulators, wetsuit, mask, fins, weights, dive computer)",
      "5 confined water lagoon training sessions",
      "4 open water ocean training boat dives",
      "Logbook endorsement and instructor coaching",
      "Lakshadweep island entry permit coordination",
    ],
    prerequisites: [
      "Minimum age: 10 years (Junior Open Water) or 15 years (standard Open Water)",
      "Able to swim 200 metres continuously (or 300 m with mask, fins and snorkel)",
      "Able to float or tread water for 10 minutes",
      "Completed medical questionnaire showing fitness to dive",
    ],
    priceNote: padiPriceNote,
    faqs: [
      {
        q: "Do I need to know swimming to do the PADI Open Water Diver course?",
        a: "Yes. Basic swimming ability is required: you must be able to swim 200 metres without stopping and tread water for 10 minutes. No competitive speed is required.",
      },
      {
        q: "How long does the certification last?",
        a: "PADI certifications never expire. It is valid for life and accepted anywhere in the world.",
      },
      {
        q: "Can I complete the theory before arriving in Lakshadweep?",
        a: "Yes. We issue your PADI e-Learning access as soon as you register, so you can complete the online lessons comfortably at home before travelling.",
      },
    ],
    related: [
      "padi-advanced-open-water-diver-course-lakshadweep-agatti-island",
      "padi-emergency-first-response-efr-course-agatti-island-lakshadweep",
      "recreational-sidemount-diver-course-lakshadweep",
    ],
    workload: "P4D",
    whatsappMessage:
      "Hi Lak Sea Adventures! I would like to enroll in the PADI Open Water Diver Course (₹31,000) in Agatti Island. Please share upcoming batch dates.",
  },

  "padi-advanced-open-water-diver-course-lakshadweep-agatti-island": {
    seoTitle: "PADI Advanced Open Water Course in Lakshadweep",
    seoDescription:
      "Explore deeper adventures with the PADI Advanced Open Water Diver course — a Lak Sea certification program to enhance your scuba diving skills and confidence.",
    heroTitle: "PADI Advanced Open Water Diver",
    heroIntro:
      "Deepen your underwater horizons. Extend your depth limit to 30 metres, master underwater navigation and choose 3 adventure dives along dramatic coral drop-offs.",
    stats: [
      { value: "5 ocean dives", label: "Adventure dives" },
      { value: "30 metres", label: "Max depth" },
      { value: "Navigation", label: "Core specialty" },
    ],
    introTitle: "Explore deep coral walls and master advanced underwater skills",
    intro: [
      "The Advanced Open Water Diver course fine-tunes your buoyancy, introduces the physiological effects of depth and trains you to navigate complex topography, opening access to deeper wrecks and offshore walls worldwide.",
    ],
    highlights: [
      {
        term: "Deep dive to 30 metres",
        text: "Experience deeper wall dives with expert guidance on gas consumption, colour loss and pressure management.",
      },
      {
        term: "Underwater navigation mastery",
        text: "Learn compass patterns, natural landmark orientation and kick-cycle distance estimation.",
      },
      {
        term: "3 adventure dives of your choice",
        text: "Select from Peak Performance Buoyancy, Drift Diving, Night Diving, Fish Identification or Boat Diving.",
      },
      {
        term: "No formal exam",
        text: "Focus entirely on practical water skills, debriefing and hands-on ocean experience.",
      },
    ],
    gallery: [
      { src: "/images/course-3.jpeg", alt: "Advanced Open Water diver descending a deep coral wall", caption: "PADI certified training" },
      { src: "/images/course-4.jpeg", alt: "Underwater navigation with a compass in Lakshadweep", caption: "World-class lagoon dives" },
    ],
    syllabusTitle: "Training syllabus",
    syllabusIntro: "Two core dives plus three electives, all from the dive boat.",
    syllabus: [
      {
        label: "Core dive 1",
        title: "Deep adventure dive (30 m limit)",
        text: "Descend past 18 m along Agatti's outer drop-offs. Experience the effects of nitrogen under pressure and see how colours change at depth.",
      },
      {
        label: "Core dive 2",
        title: "Underwater navigation",
        text: "Navigate reciprocal headings, square patterns and natural bottom features using your compass and visual markers.",
      },
      {
        label: "Elective 1",
        title: "Peak Performance Buoyancy",
        text: "Hover weightlessly with minimal air consumption and master delicate finning techniques near fragile corals.",
      },
      {
        label: "Elective 2",
        title: "Drift diving or boat diving",
        text: "Glide along the lagoon channel currents and practise deploying a delayed surface marker buoy (DSMB).",
      },
      {
        label: "Elective 3",
        title: "Fish identification or night dive",
        text: "Explore nocturnal marine behaviour or survey reef fish families with your instructor.",
      },
    ],
    included: [
      "PADI Advanced Open Water e-Learning materials",
      "5 adventure training boat dives",
      "Full scuba gear rental, including dive computer and compass",
      "Official PADI 30-metre certification card",
      "Instructor mentorship and logbook endorsements",
    ],
    prerequisites: [
      "PADI Open Water Diver certification (or a qualifying certification from another recognised agency)",
      "Minimum age: 12 years (Junior Advanced) or 15 years (Advanced Open Water)",
      "Medically fit for scuba diving",
    ],
    priceNote: padiPriceNote,
    faqs: [
      {
        q: "Do I have to be 'advanced' to take this course?",
        a: "Not at all. You can take this course straight after your Open Water course. It is designed to advance your skills and confidence in the water.",
      },
      {
        q: "How deep can I dive after completing this course?",
        a: "Your maximum depth limit increases from 18 metres to 30 metres (100 feet).",
      },
    ],
    related: [
      "padi-rescue-diver-course-lakshadweep",
      "padi-emergency-first-response-efr-course-agatti-island-lakshadweep",
      "self-reliant-independent-diver-course-lakshadweep",
    ],
    workload: "P3D",
    whatsappMessage:
      "Hi Lak Sea Adventures! I want to enroll in the PADI Advanced Open Water Diver Course (₹27,000) in Lakshadweep.",
  },

  "padi-emergency-first-response-efr-course-agatti-island-lakshadweep": {
    seoTitle: "PADI Emergency First Response (EFR) Course, Agatti",
    seoDescription:
      "Learn essential CPR and first aid skills with the PADI Emergency First Response course — a vital training program for divers and non-divers alike.",
    heroTitle: "Emergency First Response (EFR) course",
    heroIntro:
      "Gain the confidence to respond to medical emergencies. Learn primary care (CPR) and secondary care (first aid) following internationally recognised ILCOR emergency protocols.",
    stats: [
      { value: "CPR and AED", label: "Primary care" },
      { value: "First aid", label: "Secondary care" },
      { value: "2 years", label: "Worldwide card" },
    ],
    introTitle: "Build real-world first aid and CPR confidence, on and off the water",
    intro: [
      "The Emergency First Response course provides life-saving medical training for divers and non-divers alike. Learn step-by-step CPR, automated external defibrillator (AED) use, serious bleeding management and spinal injury handling.",
    ],
    highlights: [
      {
        term: "Primary care (CPR and AED)",
        text: "Chest compressions, rescue breathing, airway management and choking victim rescue.",
      },
      {
        term: "Secondary care (first aid and bandaging)",
        text: "Splinting, pressure dressings, illness assessment and marine life injury treatment.",
      },
      {
        term: "Scenario practice and mannequin drills",
        text: "Hands-on practice with CPR mannequins and AED training units until the procedures are intuitive.",
      },
      {
        term: "No water prerequisite",
        text: "Open to anyone, including non-divers, family members and corporate teams.",
      },
    ],
    gallery: [
      { src: "/images/course-3.jpeg", alt: "Emergency First Response training and first aid skills", caption: "PADI certified training" },
      { src: "/images/course-4.jpeg", alt: "CPR scenario drills with a PADI instructor in Agatti", caption: "World-class lagoon dives" },
    ],
    syllabusTitle: "Training syllabus",
    syllabusIntro: "Four modules, from scene safety to secondary care.",
    syllabus: [
      {
        label: "Module 1",
        title: "Scene assessment and barrier use",
        text: "Evaluating safety, biohazard protection with medical gloves and masks, and primary victim assessment.",
      },
      {
        label: "Module 2",
        title: "Primary care (CPR and rescue breathing)",
        text: "High-quality chest compressions and rescue breaths following international resuscitation guidelines.",
      },
      {
        label: "Module 3",
        title: "Defibrillation and choking management",
        text: "Operating AED devices and clearing airway obstructions in conscious and unconscious adults.",
      },
      {
        label: "Module 4",
        title: "Secondary care and marine envenomation",
        text: "Treating fractures, bandaging lacerations, handling thermal stress and managing marine stings.",
      },
    ],
    included: [
      "PADI Emergency First Response participant manual and digital certification",
      "Hands-on mannequin, AED and first aid training supplies",
      "2-year international CPR/first aid certification",
      "Instructor coaching and practical scenario testing",
    ],
    prerequisites: [
      "No diving certification required: open to divers and non-divers of all ages",
      "A desire to help others in medical emergencies",
    ],
    faqs: [
      {
        q: "Is this course only for scuba divers?",
        a: "No. EFR is a general CPR and first aid certification. Divers need it before the Rescue Diver course, but it is just as valuable for teachers, parents and travellers.",
      },
      {
        q: "How long is the certification valid?",
        a: "The EFR certification is valid for 24 months, after which a short refresher course is recommended.",
      },
    ],
    related: [
      "padi-rescue-diver-course-lakshadweep",
      "padi-open-water-diver-course-agatti-atoll-and-bangaram-atoll",
      "padi-advanced-open-water-diver-course-lakshadweep-agatti-island",
    ],
    workload: "P1D",
    whatsappMessage:
      "Hi Lak Sea Adventures! I want to enroll in the PADI Emergency First Response (EFR) Course (₹11,000) in Agatti.",
  },

  "padi-rescue-diver-course-lakshadweep": {
    seoTitle: "PADI Rescue Diver Course in Lakshadweep | Lak Sea",
    seoDescription:
      "Build confidence and safety skills with the PADI Rescue Diver course — a challenging and rewarding scuba diving certification program.",
    heroTitle: "PADI Rescue Diver course",
    heroIntro:
      "The most challenging and rewarding dive course. Learn to look beyond yourself, anticipate and prevent dive emergencies, and master life-saving in-water rescue protocols.",
    stats: [
      { value: "10 exercises", label: "Rescue skills" },
      { value: "2 scenarios", label: "Ocean drills" },
      { value: "EFR / CPR", label: "Integration" },
    ],
    introTitle: "Become the buddy everyone wants to dive with",
    intro: [
      "The PADI Rescue Diver course develops your emergency management instincts. Through realistic ocean simulations you master self-rescue, panic recognition, search patterns and unresponsive diver management.",
    ],
    highlights: [
      {
        term: "Self-rescue and stress management",
        text: "Recognise diver panic triggers, manage cramps and master personal emergency procedures.",
      },
      {
        term: "Missing diver search patterns",
        text: "Run expanding square, circular and U-pattern searches using dive computers and compasses.",
      },
      {
        term: "Unresponsive diver surfacing and towing",
        text: "Bring non-breathing divers from the sea floor to the surface and give in-water rescue breaths.",
      },
      {
        term: "Emergency action plan design",
        text: "Build complete island emergency management protocols, including oxygen administration and evacuation.",
      },
    ],
    gallery: [
      { src: "/images/course-2.jpeg", alt: "PADI Rescue Diver training scenario in Agatti atoll", caption: "PADI certified training" },
      { src: "/images/course.jpeg", alt: "Practising diver tows and in-water rescues", caption: "World-class lagoon dives" },
    ],
    syllabusTitle: "Training syllabus",
    syllabusIntro: "Five sessions that build from self-rescue to full ocean scenarios.",
    syllabus: [
      {
        label: "Session 1",
        title: "Self-rescue and diver stress recognition",
        text: "Identify psychological stress in yourself and others before dives. Practise self-rescue techniques and equipment adjustment.",
      },
      {
        label: "Session 2",
        title: "Panicked and tired diver management",
        text: "Surface approaches, non-panicked assists, releases from diver grips and safe transport to the boat.",
      },
      {
        label: "Session 3",
        title: "Underwater scenarios and missing diver search",
        text: "Structured search patterns for a missing diver, with simulated limited visibility and equipment failure.",
      },
      {
        label: "Session 4",
        title: "Unresponsive diver surfacing and resuscitation",
        text: "Controlled positive-buoyancy ascents with an unconscious victim, in-water artificial ventilation and equipment removal.",
      },
      {
        label: "Session 5",
        title: "Realistic open ocean rescue scenarios",
        text: "Full-scale, unannounced emergency simulations that test your command, rescue execution and emergency plan coordination.",
      },
    ],
    included: [
      "PADI Rescue Diver e-Learning and certification card",
      "Rescue equipment use (pocket masks, oxygen kits, rescue floats)",
      "Confined water and open ocean rescue training boat sessions",
      "Scenario supervision by Master Instructors",
      "Permit processing and airport logistics support",
    ],
    prerequisites: [
      "PADI Advanced Open Water Diver certification (or equivalent)",
      "Valid CPR/first aid certification from the past 24 months (for example the EFR course)",
      "Minimum age: 12 years (Junior Rescue Diver) or 15 years",
    ],
    priceNote: padiPriceNote,
    faqs: [
      {
        q: "Can I combine the Rescue Diver course with Emergency First Response (EFR)?",
        a: "Yes. Many students complete the 1-day EFR CPR and first aid course with us right before starting their Rescue Diver training.",
      },
      {
        q: "Is the course physically demanding?",
        a: "It is active and demanding, but designed to build technique rather than rely on strength. Divers of all builds succeed with our structured coaching.",
      },
    ],
    related: [
      "padi-emergency-first-response-efr-course-agatti-island-lakshadweep",
      "padi-divemaster-course-agatti-island-and-near-atolls",
      "self-reliant-independent-diver-course-lakshadweep",
    ],
    workload: "P4D",
    whatsappMessage: "Hi Lak Sea Adventures! I want to enroll in the PADI Rescue Diver Course (₹31,000) in Lakshadweep.",
  },

  "padi-divemaster-course-agatti-island-and-near-atolls": {
    seoTitle: "PADI Divemaster Course in Lakshadweep | Lak Sea",
    seoDescription:
      "Take the lead with the PADI Divemaster course — a professional-level scuba diving certification program that prepares you to guide and assist other divers.",
    heroTitle: "PADI Divemaster professional program",
    heroIntro:
      "Turn your passion into a global career. Join the ranks of dive professionals: lead certified divers, assist instructors and live the island dive lifestyle in Lakshadweep.",
    stats: [
      { value: "60+ dives", label: "Logged for certification" },
      { value: "PADI Pro", label: "Career level" },
      { value: "Atoll mapping", label: "Leadership" },
    ],
    introTitle: "Live, dive and lead at a 5-Star PADI dive resort in India's island paradise",
    intro: [
      "The PADI Divemaster program is an intensive professional mentorship. Working side by side with Lak Sea Adventures' senior instructors, you will refine your watermanship, map dive sites, guide ocean expeditions and manage boat dive logistics.",
    ],
    highlights: [
      {
        term: "Ocean internship",
        text: "Unlimited boat diving in Agatti and neighbouring atolls throughout your training internship.",
      },
      {
        term: "Dive site mapping and briefings",
        text: "Produce detailed underwater topographic maps and deliver engaging, safety-focused dive briefings.",
      },
      {
        term: "Mentorship by Master Instructors",
        text: "Direct coaching on customer care, risk management, boat deck operations and compressor maintenance.",
      },
      {
        term: "Career support",
        text: "PADI Pro membership opens dive employment opportunities at resorts and liveaboards worldwide.",
      },
    ],
    gallery: [
      {
        src: "/images/course-4.jpeg",
        alt: "PADI Divemaster guiding certified divers along a coral drop-off",
        caption: "PADI certified training",
      },
      {
        src: "/images/course-2.jpeg",
        alt: "Divemaster candidate mapping the reef and assisting students",
        caption: "World-class lagoon dives",
      },
    ],
    syllabusTitle: "Training syllabus",
    syllabusIntro: "Four modules that take you from theory to guiding certified divers.",
    syllabus: [
      {
        label: "Module 1",
        title: "Professional dive theory and physics",
        text: "In-depth diving physics, physiology, equipment mechanics, decompression theory and marine ecology.",
      },
      {
        label: "Module 2",
        title: "Watermanship and stamina assessments",
        text: "Timed 400 m swim, 800 m snorkel, 100 m tired diver tow, 15-minute tread and in-water equipment exchange.",
      },
      {
        label: "Module 3",
        title: "Dive setup, site mapping and briefings",
        text: "Creating underwater site maps, emergency action plans and professional dive group briefings.",
      },
      {
        label: "Module 4",
        title: "Assisting students and guiding certified divers",
        text: "Assisting instructors on real Open Water classes, running ReActivate sessions and guiding certified divers on wall dives.",
      },
    ],
    included: [
      "Internship training at our PADI 5-Star dive center",
      "Unlimited boat dives for the length of your internship",
      "Tanks, air fills, weights and participation in boat operations",
      "Personal mentorship and a professional recommendation letter",
      "Agatti Island entry permit guidance and accommodation assistance",
    ],
    prerequisites: [
      "PADI Rescue Diver certification (or qualifying equivalent)",
      "Minimum 40 logged dives to start (60 logged dives required for certification)",
      "Valid CPR/first aid training from the past 24 months",
      "Medical clearance signed by a physician within the last 12 months",
      "Minimum age: 18 years",
    ],
    priceNote: padiPriceNote,
    faqs: [
      {
        q: "How long does the Divemaster internship take?",
        a: "Typically 2 to 4 weeks, depending on how many dives you have logged when you start and how flexible your schedule is.",
      },
      {
        q: "Are accommodation and meals included?",
        a: "We offer long-stay island accommodation and meal packages for our Divemaster candidates at subsidised rates.",
      },
      {
        q: "Can I work internationally after completing the Divemaster course?",
        a: "Yes. A PADI Divemaster card is recognised worldwide and opens doors to paid work at resorts, liveaboards and cruise lines around the globe.",
      },
    ],
    related: [
      "padi-rescue-diver-course-lakshadweep",
      "self-reliant-independent-diver-course-lakshadweep",
      "recreational-sidemount-diver-course-lakshadweep",
    ],
    workload: "P4W",
    whatsappMessage:
      "Hi Lak Sea Adventures! I am interested in joining the PADI Divemaster Professional Program (₹65,000) in Lakshadweep. Please share internship details.",
  },

  "self-reliant-independent-diver-course-lakshadweep": {
    seoTitle: "Self-Reliant Diver Course in Lakshadweep | Lak Sea",
    seoDescription:
      "Dive solo, master redundancy, and experience true underwater freedom with the Self-Reliant Diver Course in Lakshadweep. 3 Days, 4 Dives, 100% equipment provided.",
    heroTitle: "Self-Reliant (Independent) Diver",
    heroIntro:
      "Dive solo, master redundancy and experience true underwater freedom in Lakshadweep's pristine ocean atolls.",
    stats: [
      { value: "4 dives", label: "Ocean and confined" },
      { value: "2 : 1", label: "Max student ratio" },
      { value: "100%", label: "Gear provided" },
    ],
    introTitle: "Self-reliance: the ultimate diver mindset",
    intro: [
      "Self-reliance is more than diving without a buddy. It is a mindset grounded in physics, precise buoyancy trim and calm emergency management. Trained in Lakshadweep's ocean waters, this course turns experienced divers into fully self-sufficient problem solvers.",
      "You will master surface air consumption (SAC) calculations, turn pressures, independent redundant gas systems and precise emergency responses, so you no longer rely on a buddy. If you are already sidemount certified, we integrate your training directly into your sidemount twin-tank system.",
    ],
    highlights: [
      { text: "Gas SAC rate and turn-pressure maths" },
      { text: "Redundant pony bottle and regulator setup" },
      { text: "Maskless navigation and compass mastery" },
      { text: "Independent DSMB deployment" },
      { text: "Regulator free-flow and valve shut-offs" },
      { text: "Raw HD skill video analysis included" },
    ],
    gallery: [
      {
        src: "/images/course-2.jpeg",
        alt: "Self-reliant independent diver in Lakshadweep",
        caption: "Redundant gas",
        note: "Independent pony bottles, stage rigging and failure isolation",
      },
      { src: "/images/course.jpeg", alt: "Independent scuba diving in a Lakshadweep atoll", caption: "Total underwater autonomy" },
    ],
    audience: [
      {
        term: "Underwater photographers and videographers",
        text: "Frame shots without buddy constraints or group delays.",
      },
      { term: "Marine researchers", text: "Conduct underwater surveys and data collection with total focus." },
      { term: "Experienced divers", text: "Divers seeking emergency self-sufficiency and full safety redundancy." },
      { term: "Aspiring technical divers", text: "Build gas calculations, failure-mode awareness and mental calm." },
    ],
    syllabusTitle: "3-day course schedule",
    syllabus: [
      {
        label: "Day 1",
        title: "Rig setup and confined water skills",
        parts: [
          {
            term: "Theory",
            text: "Gas planning, dive physics, redundant equipment setups and independent risk assessment.",
          },
          {
            term: "Confined water",
            text: "Air-sharing scenarios, gas switching drills, valve shutdowns, maskless navigation and precise horizontal trim.",
          },
        ],
      },
      {
        label: "Day 2",
        title: "Ocean application and navigation",
        parts: [
          {
            term: "Ocean dives",
            text: "The move to open water, focusing on buoyancy trim, self-rescue protocols, delayed surface marker buoy (DSMB) deployment and precision compass navigation.",
          },
        ],
      },
      {
        label: "Day 3",
        title: "Emergency systems and solo mastery",
        parts: [
          {
            term: "Ocean dives",
            text: "Simulating real failures: free-flow management, switching to backup systems, out-of-gas ascent drills and carrying out a complete dive plan solo.",
          },
          { term: "Wrap-up", text: "Video debrief to review trim and technique, followed by digital certification." },
        ],
      },
    ],
    includedTitle: "All-inclusive course",
    included: [
      "3 days of personal coaching",
      "4 open water and confined dives",
      "Max 2:1 instructor ratio",
      "100% redundant gear included",
      "Raw HD underwater skill videos",
      "Worldwide lifetime certification",
    ],
    prerequisites: [
      "Minimum age: 18 years",
      "Certification: Advanced Open Water Diver (or agency equivalent)",
      "Logged experience: minimum 75 logged open water dives (verified)",
      "Medical: standard RSTC medical clearance statement",
    ],
    priceNote: "Per person, all-inclusive (course, dives and gear).",
    why: {
      title: "Why train with Lak Sea Adventures?",
      intro:
        "Lakshadweep's premier 5-Star PADI dive resort, with rigorous instructional safety, clear water and dedicated mentorship.",
      items: [
        {
          title: "Seasoned dive instructors",
          text: "Learn directly from experienced technical and master instructors who bring real-world ocean discipline, patience and calm mentorship to every drill.",
        },
        {
          title: "Precision over checklists",
          text: "Certification is earned through genuine muscle memory, horizontal trim and emergency response, never rushed through agency tick-boxes.",
        },
        {
          title: "Strict 2:1 class ratio",
          text: "We cap student ratios at 2:1 for tailored gear adjustments, constant instructor attention and an unhurried learning pace.",
        },
      ],
    },
    cta: {
      title: "Ready for true underwater independence?",
      text: "Enroll in the Self-Reliant Diver course with Lakshadweep's 5-Star PADI dive team. Training slots each month are limited.",
    },
    faqs: [
      {
        q: "What makes someone a self-reliant diver?",
        a: "A self-reliant diver carries complete redundant gas supplies, backup masks, cutting tools, independent computers and surface signalling gear. They have the discipline, gas calculation skills and emergency protocols to dive without a buddy, or to act as a stronger, safer buddy in technical dive groups.",
      },
      {
        q: "Why is there a 75-dive prerequisite?",
        a: "The course covers advanced stress management, task loading and emergency valve drills. A foundation of 75 logged open water dives makes sure your buoyancy and situational awareness are well established before you train for solo diving.",
      },
      {
        q: "Is all the required technical equipment included in the ₹35,000 fee?",
        a: "Yes. All specialised redundant gear, including pony bottles with stage rigging, redundant regulators, dive computers, compasses, line cutters and DSMBs, plus theory e-Learning and digital certification, is included with no hidden charges.",
      },
      {
        q: "Can I combine this course with sidemount diving?",
        a: "Yes. If you already hold a sidemount certification, we integrate your training drills into your twin-tank sidemount setup. If you want to learn both, ask us about our combined Sidemount and Self-Reliant bundle.",
      },
    ],
    related: [
      "recreational-sidemount-diver-course-lakshadweep",
      "padi-rescue-diver-course-lakshadweep",
      "padi-divemaster-course-agatti-island-and-near-atolls",
    ],
    workload: "P3D",
    whatsappMessage: "Hi Lak Sea Adventures! I want to enroll in the Self-Reliant Diver Course (₹35,000).",
  },

  "recreational-sidemount-diver-course-lakshadweep": {
    seoTitle: "Recreational Sidemount Diver Course in Lakshadweep",
    seoDescription:
      "Master trim, balance, and streamlined twin-tank diving with the Recreational Sidemount Diver Course in Lakshadweep. 3 Days, 3 Ocean Dives, 100% equipment provided.",
    heroTitle: "Recreational Sidemount Diver",
    heroIntro:
      "Master trim, balance and efficiency: streamlined twin-tank diving on Lakshadweep's coral reefs.",
    stats: [
      { value: "3 dives", label: "Ocean and confined" },
      { value: "2 : 1", label: "Personalised fitting" },
      { value: "100%", label: "Twin gear provided" },
    ],
    introTitle: "Effortless trim and back relief with sidemount",
    intro: [
      "Carrying cylinders on your sides instead of your back changes how you float and move underwater. Sidemount offers better balance, a streamlined profile, less lower back strain and fully redundant dual gas delivery.",
      "This course goes far beyond basic assembly. Using technical-level equipment setup, you will learn the physics of sidemount trim, how cylinder buoyancy shifts as gas is used, long-hose routing, and precise propulsion techniques over Lakshadweep's coral atolls.",
    ],
    highlights: [
      { text: "Zero back strain, with in-water tank attachment" },
      { text: "Harness fitted to your body" },
      { text: "Independent dual regulators and gas redundancy" },
      { text: "Frog kick, back kick and helicopter turns" },
      { text: "Handling aluminium tank buoyancy changes" },
      { text: "Raw HD skill analysis video clips included" },
    ],
    gallery: [
      {
        src: "/images/course-4.jpeg",
        alt: "Recreational sidemount diver in Lakshadweep",
        caption: "Perfect horizontal trim",
        note: "Streamlined profile, lower gas consumption and zero spine strain",
      },
      { src: "/images/course-3.jpeg", alt: "Twin-tank sidemount rigging drill in Lakshadweep", caption: "Twin tank redundancy" },
    ],
    audience: [
      {
        term: "Buoyancy and trim perfectionists",
        text: "Divers looking for weightless horizontal stability and clean propulsion.",
      },
      {
        term: "Divers seeking physical comfort",
        text: "Skip carrying heavy backmount gear on land by clipping tanks in and out in the water.",
      },
      {
        term: "Divers wanting redundancy",
        text: "Anyone looking for dual independent gas sources, redundant regulators and modular handling.",
      },
      {
        term: "Future technical divers",
        text: "Open water divers building foundational propulsion (frog kicks, back kicks) before advanced training.",
      },
    ],
    syllabusTitle: "3-day course schedule",
    syllabus: [
      {
        label: "Day 1",
        title: "Rig setup and confined water skills",
        parts: [
          {
            term: "Theory",
            text: "Harness fitting, hose routing, gas planning, and how aluminium tanks change buoyancy during a dive.",
          },
          {
            term: "Confined water",
            text: "Harness adjustments, weight distribution, safety drills and establishing stable horizontal trim.",
          },
        ],
      },
      {
        label: "Day 2",
        title: "Ocean dives and propulsion",
        parts: [
          { term: "Morning adjustments", text: "Fine-tuning harness straps and weight placement based on day 1." },
          {
            term: "Ocean dives",
            text: "Open water dives focused on streamlined posture, efficient kicks (frog, helicopter) and smooth tank handling over shallow reefs.",
          },
        ],
      },
      {
        label: "Day 3",
        title: "Safety procedures and reef navigation",
        parts: [
          {
            term: "Ocean dives",
            text: "Core safety protocols (gas management, valve handling and tank switches), then a full reef dive focused on effortless buoyancy and navigation.",
          },
          {
            term: "Wrap-up",
            text: "Posture review using raw HD video clips, followed by digital certification.",
          },
        ],
      },
    ],
    includedTitle: "All-inclusive course",
    included: [
      "3 days of personal coaching",
      "3 ocean dives plus confined water",
      "Max 2:1 custom harness fit",
      "Twin rigging and tanks 100% provided",
      "Raw HD underwater skill videos",
      "Worldwide lifetime certification",
    ],
    prerequisites: [
      "Minimum age: 15 years",
      "Certification: Open Water Diver (or agency equivalent)",
      "Medical: standard RSTC medical clearance form",
    ],
    priceNote: "Per person, all-inclusive (course, dives and gear).",
    why: {
      title: "Why train with Lak Sea Adventures?",
      intro:
        "Lakshadweep's premier 5-Star PADI dive resort, with dedicated technical mentorship, calm lagoon waters and custom gear configuration.",
      items: [
        {
          title: "Certified sidemount pros",
          text: "Learn from experienced sidemount specialists who set up every harness, strap and bungee to fit your body.",
        },
        {
          title: "Precision over checklists",
          text: "We focus on real propulsion skills (back kick, helicopter turns) and horizontal trim rather than rushing through exercises.",
        },
        {
          title: "Strict 2:1 class ratio",
          text: "We limit groups to 2:1 for individual gear tuning, close safety attention and comfortable progress.",
        },
      ],
    },
    cta: {
      title: "Ready for streamlined twin-tank diving?",
      text: "Enroll in the Recreational Sidemount Diver course with Lakshadweep's 5-Star PADI dive team, and enjoy weightless freedom and back relief.",
    },
    faqs: [
      {
        q: "Why choose sidemount over traditional backmount?",
        a: "Sidemount places cylinders along your sides rather than on your spine. This greatly reduces lower back fatigue, gives a flatter profile in the water, doubles your gas with two independent systems, and lets you attach tanks in the water instead of carrying heavy weight on shore or on the dive boat.",
      },
      {
        q: "Do I need technical diving experience to join?",
        a: "No. This course is designed for recreational divers with at least an Open Water Diver certification. Sidemount began in technical cave exploration, but modern recreational setups make it accessible and useful for reef diving.",
      },
      {
        q: "Is all the required sidemount gear included in the ₹35,000 fee?",
        a: "Yes. Sidemount harnesses, twin aluminium cylinders, regulator sets with long-hose configurations, rigging hardware, training materials and worldwide digital certification are all included, with no surprise surcharges.",
      },
      {
        q: "Can I use sidemount on future guided fun dives?",
        a: "Yes. Once certified as a Recreational Sidemount Diver, you can rent twin tanks and sidemount rigs with Lak Sea Adventures and at dive resorts around the world.",
      },
    ],
    related: [
      "self-reliant-independent-diver-course-lakshadweep",
      "padi-advanced-open-water-diver-course-lakshadweep-agatti-island",
      "padi-divemaster-course-agatti-island-and-near-atolls",
    ],
    workload: "P3D",
    whatsappMessage: "Hi Lak Sea Adventures! I want to enroll in the Recreational Sidemount Diver Course (₹35,000).",
  },
};

export function getCourseDetails(slug: string): CourseDetails | undefined {
  return courseDetails[slug];
}
