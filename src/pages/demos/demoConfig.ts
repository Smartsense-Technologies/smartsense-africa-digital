// Client-specific, unlisted demo pages served at /demo/[client]-[experience].
// To change where a demo opens, edit its destinationUrl only — the public URL stays the same.
export type DemoConfig = {
  recipient: string;
  experience: string;
  supporting: string;
  explanation: string;
  destinationUrl: string;
  // SmartSense address encoded in the desktop QR code (never the destination).
  publicUrl: string;
  desktopIntro: string;
  // Optional search/preview description; Enugu keeps its original wording.
  metaDescription?: string;
  // Optional eyebrow label; defaults to "Experience Preview".
  eyebrow?: string;
  // Optional attribution block shown above an optional portrait.
  attribution?: { primary: string; secondary: string };
  portrait?: { src: string; alt: string };
  // Optional phone redirect delay; defaults to the shared value.
  redirectDelayMs?: number;
  // Optional overrides for generic (non-client) demos.
  heading?: string;
  pageTitle?: string;
  launchingText?: string;
  launchLabel?: string;
  scanPrompt?: string;
  tagline?: string;
  // When true, no redirect or launch happens; a maintenance notice is shown instead.
  maintenanceMode?: boolean;
  // Optional subheading and demo notice for generic layouts.
  subheading?: string;
  notice?: string;
  // Optional demo-only disclaimer lines; when set, the full-length avatar layout is used.
  disclaimer?: string[];
  avatar?: { src: string; alt: string };
  // Optional branded showcase layout (light page with themed accents and artwork).
  showcase?: {
    theme: "black-gold" | "festive";
    subheading: string;
    artwork: { src: string; alt: string; width: number; height: number };
    attribution: string;
    disclaimer: string;
  };
  // Optional conversational-agent layout (explicit launch, no auto redirect on any device).
  agent?: {
    kind: "visual" | "voice";
    personName: string;
    personRole: string;
    photo: { src: string; alt: string };
    topic?: string;
    contextNote?: string;
    instruction?: string;
    starters?: string[];
    disclaimers: string[];
    attribution: string;
    // Optional secondary technology-provider line shown beneath the SmartSense attribution.
    technologyAttribution?: string;
  };
  // Optional bilingual language-testing layout (explicit launch in a new tab, no auto redirect, no QR).
  languageTest?: {
    languageCode: string;
    tagline: Bilingual;
    intro: Bilingual;
    // Paragraphs are separated by a blank line ("\n\n").
    disclosure: Bilingual;
    launch: Bilingual;
    // Optional suggestions shown below the launch button.
    topics?: { heading: Bilingual; items: Bilingual[] };
    switchingNote?: Bilingual;
    microphoneNote: string;
    feedback: { heading: Bilingual; instructions: Bilingual; guidanceLabel: string; guidance: { local?: string; english: string }[] };
    privacyReminder: string;
    attribution: string;
    technologyAttribution: string;
  };
  // When set, the build also writes a static copy of the page with its own title, description and
  // preview image, so link previews (e.g. WhatsApp) show this page's details instead of the site's.
  // Set to get a static page with this demo's own title and description. Leave `image` out for a text-only preview.
  linkPreview?: { image?: string };
};

type Bilingual = { local: string; english: string };

export const DEMOS: Record<string, DemoConfig> = {
  "enugu-state-airboard": {
    recipient: "Enugu State Government",
    experience: "Airboard Experience",
    supporting:
      "Prepared for demonstration purposes by SmartSense Technologies in collaboration with MSR.",
    explanation:
      "This interactive preview has been prepared specifically for the Enugu State Government to demonstrate how Airboard technology can transform physical and digital communication into an interactive experience.",
    // Destination for /demo/enugu-state-airboard
    destinationUrl: "https://c.flamapp.com/e?o=b5e5y6",
    publicUrl: "https://smartsense.africa/demo/enugu-state-airboard",
    desktopIntro:
      "This interactive experience has been prepared specifically for the Enugu State Government.",
  },
  "nigcomsat-airboard": {
    recipient: "NIGCOMSAT",
    experience: "Airboard Experience",
    supporting: "Prepared for demonstration purposes by SmartSense Technologies.",
    explanation:
      "This interactive experience has been prepared specifically for NIGCOMSAT by SmartSense Technologies.",
    // Destination for /demo/nigcomsat-airboard
    destinationUrl: "https://c.flamapp.com/e?o=p4geuc",
    publicUrl: "https://smartsense.africa/demo/nigcomsat-airboard",
    desktopIntro:
      "This interactive experience has been prepared specifically for NIGCOMSAT by SmartSense Technologies.",
    metaDescription: "An experience preview prepared specifically for NIGCOMSAT by SmartSense Technologies.",
  },
  "pcc-airboard": {
    eyebrow: "Interactive Experience",
    recipient: "PCC",
    experience: "Airboard Experience",
    supporting: "Presented by SmartSense Technologies.",
    explanation: "An interactive Airboard experience presented by SmartSense Technologies.",
    // Destination for /demo/pcc-airboard
    destinationUrl: "https://c.flamapp.com/e?o=m8o3zj",
    publicUrl: "https://smartsense.africa/demo/pcc-airboard",
    desktopIntro: "An interactive Airboard experience presented by SmartSense Technologies.",
    metaDescription: "PCC Airboard interactive experience presented by SmartSense Technologies.",
    attribution: { primary: "PCC New Media Directorate", secondary: "Powered by Prince Shehu Ali" },
    portrait: { src: "/assets/images/prince-shehu-ali.jpeg", alt: "Prince Shehu Ali, PCC New Media Directorate" },
    redirectDelayMs: 3500,
    // PCC_MAINTENANCE_MODE: set to false to restore redirects.
    maintenanceMode: false,
  },
  "niger-state-airboard": {
    recipient: "Niger State",
    experience: "Airboard Experience",
    supporting:
      "This interactive experience has been prepared specifically for Niger State by SmartSense Technologies in collaboration with MSR.",
    explanation:
      "This interactive experience has been prepared specifically for Niger State by SmartSense Technologies in collaboration with MSR.",
    // Destination for /demo/niger-state-airboard (independent of all other demos)
    destinationUrl: "https://c.flamapp.com/e?o=kn2suw",
    publicUrl: "https://smartsense.africa/demo/niger-state-airboard",
    desktopIntro:
      "This interactive experience has been prepared specifically for Niger State by SmartSense Technologies in collaboration with MSR.",
    metaDescription:
      "An experience preview prepared specifically for Niger State by SmartSense Technologies in collaboration with MSR.",
    // Secondary acknowledgement below the QR code on desktop.
    tagline: "SmartSense Technologies × MSR",
    redirectDelayMs: 1800,
  },
  "business-scan-and-win": {
    eyebrow: "Interactive Business Demo",
    heading: "Experience Business Scan & Win",
    pageTitle: "Business Scan & Win Demo | SmartSense Technologies",
    recipient: "Business Scan & Win",
    experience: "",
    supporting: "See how businesses can turn a simple scan into an interactive customer experience.",
    explanation: "",
    // Destination for /demo/business-scan-and-win
    destinationUrl: "https://c.flamapp.com/e?o=z50kwo",
    publicUrl: "https://smartsense.africa/demo/business-scan-and-win",
    desktopIntro:
      "See how businesses can turn a simple scan into customer engagement, participation and measurable results.",
    metaDescription: "An interactive Business Scan & Win demonstration from SmartSense Technologies.",
    launchingText: "Opening your Business Scan & Win experience…",
    launchLabel: "Launch Business Scan & Win",
    scanPrompt: "Scan with your mobile phone to try the experience",
    tagline: "Scan. Engage. Participate. Reward. Measure.",
    redirectDelayMs: 1800,
  },  "political-scan-and-win": {
    eyebrow: "Demonstration Only",
    heading: "Political Scan and Win Demo",
    pageTitle: "Political Scan and Win Demo | SmartSense Technologies",
    recipient: "Political Scan and Win",
    experience: "",
    supporting:
      "This is a SmartSense demonstration designed to showcase what is possible with interactive political engagement experiences.",
    explanation: "",
    // Destination for /demo/political-scan-and-win — swap this URL to change the experience.
    destinationUrl: "https://mr.flamapp.com/e?o=muyd0i",
    publicUrl: "https://smartsense.africa/demo/political-scan-and-win",
    desktopIntro:
      "This is a SmartSense demonstration designed to showcase what is possible with interactive political engagement experiences.",
    metaDescription: "A generic SmartSense demonstration of interactive political engagement experiences. Demo content only.",
    launchingText: "Opening the demo experience…",
    launchLabel: "Launch Demo Experience",
    scanPrompt: "Scan this QR code with your mobile phone to launch the demo experience.",
    disclaimer: [
      "This demonstration is not created for or endorsed by any real political candidate, political party or campaign.",
      "The message and experience shown are demo content only and do not represent any actual manifesto, policy position, campaign promise or political affiliation.",
    ],
    avatar: { src: "/assets/images/political-scan-and-win-avatar.png", alt: "Demo avatar persona used in the Political Scan and Win demonstration" },
    redirectDelayMs: 3500,
  },
  "trivia-max-new-player": {
    eyebrow: "Interactive Experience Preview",
    heading: "Trivia Max",
    pageTitle: "Trivia Max — New Player Experience | SmartSense Technologies",
    recipient: "Yellow Dot",
    experience: "New Player Experience",
    supporting: "Discover how interactive content can bring the Trivia Max introduction and new player journey to life.",
    explanation: "",
    // Destination for /demo/trivia-max-new-player (independent of all other demos)
    destinationUrl: "https://c.flamapp.com/e?o=oih49x",
    publicUrl: "https://smartsense.africa/demo/trivia-max-new-player",
    desktopIntro: "Discover how interactive content can bring the Trivia Max introduction and new player journey to life.",
    metaDescription: "Trivia Max New Player Experience demonstration prepared for Yellow Dot by SmartSense Technologies.",
    redirectDelayMs: 3000,
    showcase: {
      theme: "black-gold",
      subheading: "New Player Experience",
      artwork: { src: "/assets/images/trivia-max-new-player.jpg", alt: "Trivia Max host in black and gold greeting new players with a HELLO! graphic", width: 540, height: 1124 },
      attribution: "Prepared for Yellow Dot by SmartSense Technologies.",
      disclaimer: "Demonstration only. This experience showcases potential enhancements to the Trivia Max service.",
    },
  },
  "trivia-max-christmas-challenge": {
    eyebrow: "Interactive Experience Preview",
    heading: "Trivia Max",
    pageTitle: "Trivia Max — Christmas Challenge | SmartSense Technologies",
    recipient: "Yellow Dot",
    experience: "Christmas Challenge",
    supporting: "Discover how interactive content can bring festive promotions, player engagement and seasonal rewards to life.",
    explanation: "",
    // Destination for /demo/trivia-max-christmas-challenge (independent of all other demos)
    destinationUrl: "https://c.flamapp.com/e?o=tzffc7",
    publicUrl: "https://smartsense.africa/demo/trivia-max-christmas-challenge",
    desktopIntro: "Discover how interactive content can bring festive promotions, player engagement and seasonal rewards to life.",
    metaDescription: "Trivia Max Christmas Challenge demonstration prepared for Yellow Dot by SmartSense Technologies.",
    redirectDelayMs: 3000,
    showcase: {
      theme: "festive",
      subheading: "Christmas Challenge",
      artwork: { src: "/assets/images/trivia-max-christmas-challenge.jpg", alt: "Trivia Max host in green traditional attire with festive Christmas messaging", width: 540, height: 1124 },
      attribution: "Prepared for Yellow Dot by SmartSense Technologies.",
      disclaimer: "Demonstration only. This experience showcases potential enhancements to the Trivia Max service.",
    },
  },
  "national-leadership": {
    eyebrow: "Interactive Experience Preview",
    heading: "National Leadership Experience",
    subheading: "Airboard + Visual Agent",
    pageTitle: "National Leadership Experience — Airboard + Visual Agent | SmartSense Technologies",
    metaDescription:
      "An interactive preview combining Airboard and Visual Agent technology, presented by SmartSense Technologies.",
    recipient: "National Leadership",
    experience: "Experience",
    supporting: "Presented by SmartSense Technologies.",
    explanation:
      "A demonstration of how immersive visual content and conversational AI can work together to enable interactive public communication.",
    desktopIntro:
      "A demonstration of how immersive visual content and conversational AI can work together to enable interactive public communication.",
    notice: "For demonstration purposes only. This experience does not imply official endorsement or affiliation.",
    scanPrompt: "Scan with your mobile phone to launch the experience.",
    // Destination for /demo/national-leadership — independent of PCC; edit here only.
    destinationUrl: "https://c.flamapp.com/e?o=m8o3zj",
    publicUrl: "https://smartsense.africa/demo/national-leadership",
    redirectDelayMs: 3000,
  },
  "finance-visual-agent": {
    eyebrow: "AI-Powered Citizen Engagement | Experience Preview",
    heading: "Minister of Finance",
    subheading: "AI Visual Agent",
    pageTitle: "Minister of Finance — AI Visual Agent Demonstration | SmartSense Technologies",
    metaDescription: "A SmartSense Technologies AI Visual Agent technology demonstration for government communication and citizen engagement. Not an official government service.",
    recipient: "Minister of Finance",
    experience: "AI Visual Agent",
    supporting: "",
    explanation: "",
    desktopIntro: "",
    launchLabel: "Launch Visual Agent",
    // Destination for /demo/finance-visual-agent — independent of all other demos; edit here only.
    destinationUrl: "https://personas.flamapp.ai/v2?avatar_id=aa091ca5-e128-459a-a0f6-eb95b78d9400&project_id=6aeb2df54a8d6ba60512019a&client_key=ak_q8d5mxri80aados&agent_name=Minister%27s%20Digital%20Rep",
    publicUrl: "https://smartsense.africa/demo/finance-visual-agent",
    agent: {
      kind: "visual",
      personName: "Professor Taiwo Oyedele",
      personRole: "Minister of Finance and Coordinating Minister of the Economy",
      photo: { src: "/assets/images/taiwo-oyedele.jpg", alt: "Professor Taiwo Oyedele, Minister of Finance and Coordinating Minister of the Economy" },
      topic: "Fuel Prices and the Subsidy Question",
      contextNote: "Explore how an AI-powered Visual Agent can make complex government policies more accessible through face-to-face conversational interaction.",
      instruction: "This demonstration draws on information from the Ministry of Finance press briefing of 8 October 2026.",
      starters: [
        "What factors are driving fuel prices in Nigeria?",
        "What reasons did the briefing give for caution over restoring fuel subsidies?",
        "What would reinstating fuel subsidies cost?",
        "What measures has the government outlined to moderate fuel costs?",
        "How would the proposed fuel price modulation mechanism work?",
      ],
      disclaimers: [
        "Demonstration only. This experience uses an AI-generated representation of Professor Taiwo Oyedele. You are interacting with artificial intelligence, not the Minister himself. This is not an official government communication channel and does not imply official endorsement.",
        "Responses are based on demonstration knowledge materials, including the Ministry of Finance press briefing of 8 October 2026, and may not reflect subsequent policy developments.",
      ],
      attribution: "An AI interactive experience demonstration by SmartSense Technologies.",
      technologyAttribution: "Powered by Flam",
    },
  },
  "finance-voice-agent": {
    eyebrow: "AI-Powered Citizen Engagement | Experience Preview",
    heading: "Minister of Finance",
    subheading: "AI Voice Agent",
    pageTitle: "Minister of Finance — AI Voice Agent Demonstration | SmartSense Technologies",
    metaDescription: "A SmartSense Technologies AI Voice Agent technology demonstration for government communication and citizen engagement. Not an official government service.",
    recipient: "Minister of Finance",
    experience: "AI Voice Agent",
    supporting: "",
    explanation: "",
    desktopIntro: "",
    launchLabel: "Launch Voice Agent",
    // Destination for /demo/finance-voice-agent — independent of all other demos; edit here only.
    destinationUrl: "https://app.talk.flamapp.ai/share?project_id=6aeb2df54a8d6ba60512019a&client_key=ak_q8d5mxri80aados",
    publicUrl: "https://smartsense.africa/demo/finance-voice-agent",
    agent: {
      kind: "voice",
      personName: "Professor Taiwo Oyedele",
      personRole: "Minister of Finance and Coordinating Minister of the Economy",
      photo: { src: "/assets/images/taiwo-oyedele.jpg", alt: "Professor Taiwo Oyedele, Minister of Finance and Coordinating Minister of the Economy" },
      contextNote: "Explore how AI-powered voice technology can make government information more accessible through natural, conversational interaction.",
      instruction: "Speak directly with the AI Voice Agent using your device's microphone.",
      disclaimers: ["Demonstration only. This experience uses an AI-generated representation of Professor Taiwo Oyedele. You are interacting with artificial intelligence, not the Minister himself. This is not an official government communication channel and does not imply official endorsement."],
      attribution: "An AI interactive experience demonstration by SmartSense Technologies.",
      technologyAttribution: "Powered by Flam",
    },
  },
  "hausa-voice-agent": {
    eyebrow: "AI Language Testing",
    heading: "Hausa Voice Agent",
    pageTitle: "Hausa Voice Agent | SmartSense Technologies",
    metaDescription: "Help SmartSense test the quality of AI-powered conversational interaction in Hausa.",
    recipient: "Hausa Voice Agent",
    experience: "AI Language Testing",
    supporting: "",
    explanation: "",
    desktopIntro: "",
    // Destination for /demo/hausa-voice-agent — independent of all other demos; edit here only.
    destinationUrl: "https://smartsense-hausa-voice-project.vercel.app/?name=Dr%20Seyi",
    publicUrl: "https://smartsense.africa/demo/hausa-voice-agent",
    // Text-only link preview: no image, so WhatsApp shows a compact title and description.
    linkPreview: {},
    languageTest: {
      languageCode: "ha",
      tagline: {
        local: "Gwada tattaunawa da AI cikin harshen Hausa.",
        english: "Try having a conversation with AI in Hausa.",
      },
      intro: {
        local: "Muna gwada yadda AI ke fahimta da magana da harshen Hausa. Da fatan za ka yi magana cikin Hausa kamar yadda ka saba.",
        english: "We are testing how well AI understands and speaks Hausa. Please speak naturally, as you would in an everyday conversation.",
      },
      disclosure: {
        local: "Wannan manhajar AI tana amfani da muryar Dr. Seyi da aka kwaikwaya ta hanyar fasahar AI, da bayanai daga taron manema labarai na Ma'aikatar Kuɗi kan farashin man fetur da tallafin man fetur.\n\nAI na iya ambaton Ma'aikatar Kuɗi yayin tattaunawa, amma wannan ba hanyar sadarwa ce ta gwamnati ba. Manufar wannan gwaji ita ce a tantance yadda AI ke fahimtar harshe da gudanar da tattaunawa.",
        english: "This AI Voice Agent uses Dr. Seyi's digital voice and sample knowledge materials from a Ministry of Finance briefing on fuel prices and subsidies.\n\nThe agent may refer to the Ministry of Finance during the conversation, but this is not an official government communication channel. The purpose of this exercise is to assess the AI's language and conversational capabilities.",
      },
      launch: { local: "Fara Tattaunawa", english: "Start Conversation" },
      microphoneNote: "Your browser may ask for permission to use your microphone so you can speak with the AI.",
      topics: {
        heading: { local: "Abubuwan da za a iya tattaunawa a kai", english: "Suggested conversation topics" },
        items: [
          { local: "Me ya sa farashin man fetur ya ƙaru?", english: "Why have fuel prices increased?" },
          { local: "Menene tallafin man fetur?", english: "What is fuel subsidy?" },
          { local: "Nawa ne kuɗin da za a kashe idan aka dawo da tallafin man fetur?", english: "What would it cost to reinstate fuel subsidy?" },
          { local: "Menene CNG, kuma ta yaya ake amfani da shi?", english: "What is CNG and how does it work?" },
        ],
      },
      switchingNote: {
        local: "A yayin tattaunawar, ana iya gwada sauyawa tsakanin Hausa da Turanci don ganin yadda AI ke amsawa.",
        english: "During your conversation, try switching between Hausa and English to see how the AI responds.",
      },
      feedback: {
        heading: { local: "Ra’ayinka yana da muhimmanci.", english: "Your feedback matters." },
        instructions: {
          local: "Bayan ka gama tattaunawa, koma WhatsApp ka aika saƙon murya ga wanda ya turo maka wannan hanyar haɗin.",
          english: "After your conversation, return to WhatsApp and send a short voice note to the person who shared this link with you.",
        },
        guidanceLabel: "In your voice note, tell us",
        guidance: [
          { english: "Naturalness, pronunciation and accent of the Hausa spoken by the AI." },
          { english: "How well the AI understood questions and responded." },
          { local: "Yadda AI ta iya sauyawa tsakanin Hausa da Turanci yayin tattaunawa.", english: "How well the AI handled switching between Hausa and English." },
          { english: "Anything the AI got wrong or could improve." },
        ],
      },
      privacyReminder: "Please do not share sensitive personal information during the AI conversation.",
      attribution: "An AI language-testing experience by SmartSense Technologies.",
      technologyAttribution: "Powered by Flam",
    },
  },
};
