import { QuizQuestion, MythFact, NewsArticle, EmergencyNumber, NearbyHospital } from "./types";

export const PREVENTION_TIPS = [
  {
    id: "tip-1",
    title: "Wear a Protective Mask",
    description: "Wear a well-fitted three-ply mask or N95 respirator in indoor public spaces and closed environments with poor ventilation.",
    bullets: ["Covers mouth and nose fully", "Avoid touching the front of the mask", "Replace or wash masks regularly"],
    iconName: "MaskIcon",
    color: "text-blue-600 bg-blue-50 dark:bg-blue-950/40 dark:text-blue-300"
  },
  {
    id: "tip-2",
    title: "Wash Hands Frequently",
    description: "Keep hands clean by scrubbing with antibacterial soap and running water for at least 20 seconds, or use an alcohol-rich sanitizer.",
    bullets: ["Before eating or preparing food", "After using high-touch public items", "Wash front, back, and between fingers"],
    iconName: "SoapIcon",
    color: "text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 dark:text-emerald-300"
  },
  {
    id: "tip-3",
    title: "Maintain Social Distancing",
    description: "Stay at least 6 feet (2 meters) away from individuals in public spaces, especially those coughing, sneezing, or displaying symptoms.",
    bullets: ["Avoid close handshakes and hugs", "Position yourself in ventilated zones", "Wait in low-occupancy queues"],
    iconName: "SpaceIcon",
    color: "text-violet-600 bg-violet-50 dark:bg-violet-950/40 dark:text-violet-300"
  },
  {
    id: "tip-4",
    title: "Get Vaccinated & Boosted",
    description: "Follow local healthcare authority guidelines to secure primary vaccine doses and recommended booster shots.",
    bullets: ["Dramatically reduces hospitalization risk", "Safe, tested, and approved global formulations", "Protects immunocompromised relatives"],
    iconName: "VaccineIcon",
    color: "text-rose-600 bg-rose-50 dark:bg-rose-950/40 dark:text-rose-300"
  },
  {
    id: "tip-5",
    title: "Avoid Crowded Places",
    description: "Limit time spent in high-density indoor public venues with restricted air circulation to lower virus transmission chances.",
    bullets: ["Prefer outdoor assemblies", "Keep windows open when hosting guests", "Maintain respiratory hygiene protocols"],
    iconName: "CrowdIcon",
    color: "text-amber-600 bg-amber-50 dark:bg-amber-950/40 dark:text-amber-300"
  }
];

export const SYMPTOMS_LIST = [
  {
    title: "Common Symptoms",
    type: "common",
    items: [
      { name: "High Fever", desc: "A temperature above 100.4°F (38°C); is the most frequent symptom.", iconName: "Thermometer" },
      { name: "Dry Cough", desc: "A persistent, hacking cough without phlegm that strains the bronchial tubes.", iconName: "Wind" },
      { name: "Chronic Fatigue", desc: "Feeling severely exhausted, sleepy, or weak despite resting.", iconName: "Milestone" }
    ]
  },
  {
    title: "Moderate symptoms",
    type: "moderate",
    items: [
      { name: "Loss of Taste/Smell", desc: "Anosmia or ageusia; sudden loss of sensory pathways, highly specific to COVID.", iconName: "EyeOff" },
      { name: "Sore Throat", desc: "Pain, irritation, or scratchiness in the throat that worsens during swallowing.", iconName: "VolumeX" },
      { name: "Body Aches", desc: "Generalized muscle fatigue or joints discomfort as the immune system fights the virus.", iconName: "Activity" }
    ]
  },
  {
    title: "Critical Symptoms",
    type: "critical",
    items: [
      { name: "Shortness of Breath", desc: "Difficulty drawing full breaths, experiencing panic or air hunger.", iconName: "AlertTriangle", critical: true },
      { name: "Continuous Chest Pain", desc: "Persistent pressure, tightness, or pain in the thoracic region.", iconName: "ShieldAlert", critical: true },
      { name: "Confusion/Cyanosis", desc: "Inability to wake up fully, sluggishness, or bluish coloration around lips or face.", iconName: "Clock", critical: true }
    ]
  }
];

export const MYTHS_FACTS: MythFact[] = [
  {
    id: "mf-1",
    myth: "COVID-19 vaccines are insecure because they were researched and developed too rapidly.",
    fact: "The vaccines are fully tested, safe, and built upon decades of existing coronavirus research.",
    explanation: "Vaccine pipelines moved with record speed due to massive global funding, prior research on SARS/MERS, accelerated trial overlaps, and immediate regulatory priority, without skipping safety or quality audits."
  },
  {
    id: "mf-2",
    myth: "Drinking high-concentration alcohol or eating garlic wards off coronavirus infections.",
    fact: "Neither alcohol ingestion nor garlic consumption provides any protection against COVID-19.",
    explanation: "While garlic has some mild antimicrobial properties, COVID-19 is a respiratory virus. Ingesting alcohol is harmful and does not kill viruses within the lung tissues — it actually weakens the immune system."
  },
  {
    id: "mf-3",
    myth: "The virus only affects elderly citizens; young people can go about without protection.",
    fact: "Young and healthy individuals can contract, spread, and suffer chronic symptoms of COVID-19.",
    explanation: "While the elderly are at statistically higher risk for mortality, thousands of young adults have required critical care, and many experience 'long COVID' (residual neurological or cardiovascular symptoms lasting months)."
  },
  {
    id: "mf-4",
    myth: "Wearing a mask for long durations cause carbon dioxide poisoning or hypoxia.",
    fact: "Standard surgical masks, cloth masks, and certified N95 respirators are fully breathable.",
    explanation: "Mask fabrics allow carbon dioxide molecules to pass through harmlessly. Healthcare staff wear masks for long shifts daily without drops in blood oxygen saturation."
  },
  {
    id: "mf-5",
    myth: "Once you have recovered from COVID-19, you have life-long immunity and don't need vaccines.",
    fact: "Natural immunity decays over time and provides weak protection against new viral variants.",
    explanation: "Studies show that recovering patients can be reinfected within months. Vaccinations offer a more robust, stable, and standardized immune response."
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    text: "Are you experiencing any respiratory difficulties, such as noticeable shortness of breath or air hunger?",
    category: "critical",
    options: [
      { text: "Yes, severe shortness of breath during resting or light talk", score: 10, isCritical: true },
      { text: "Yes, mild difficulty breathing when walking or performing chore tasks", score: 5 },
      { text: "No, breathing is fully normal", score: 0 }
    ]
  },
  {
    id: 2,
    text: "What is your current body temperature?",
    category: "symptom",
    options: [
      { text: "High Fever (Above 100.4°F / 38°C)", score: 5 },
      { text: "Mild feverish sensation or chills (99°F - 100.3°F)", score: 3 },
      { text: "Normal temperature (97°F - 98.9°F)", score: 0 }
    ]
  },
  {
    id: 3,
    text: "Do you have a persistent dry cough, or has a chronic cough suddenly worsened in the last 48 hours?",
    category: "symptom",
    options: [
      { text: "Yes, a deep continuous dry cough", score: 4 },
      { text: "Yes, a mild occasional throat cough", score: 2 },
      { text: "No cough symptoms", score: 0 }
    ]
  },
  {
    id: 4,
    text: "Have you recently noticed a sudden reduction in your sense of taste or smell?",
    category: "symptom",
    options: [
      { text: "Yes, complete loss of sense of taste and/or smell", score: 6 },
      { text: "Yes, partially diminished or altered taste/smell", score: 3 },
      { text: "No, taste and smell are fully intact", score: 0 }
    ]
  },
  {
    id: 5,
    text: "In the past 14 days, have you been in close or direct contact (within 6 feet for >15 minutes) with a confirmed COVID-19 patient?",
    category: "exposure",
    options: [
      { text: "Yes, definitely in close contact", score: 8 },
      { text: "Possibly/Unsure", score: 4 },
      { text: "No contact exposure", score: 0 }
    ]
  },
  {
    id: 6,
    text: "Are you experiencing other systemic challenges like muscle soreness, sore throat, severe fatigue, or congestion?",
    category: "symptom",
    options: [
      { text: "Yes, multiple moderate symptoms simultaneously", score: 3 },
      { text: "Yes, one mild symptom", score: 1 },
      { text: "No, feeling fully energetic and clear", score: 0 }
    ]
  }
];

export const NEWS_UPDATES: NewsArticle[] = [
  {
    id: "news-1",
    title: "WHO Outlines Updated Guidelines on Ventilation & Mask Safety in Enclosed Offices",
    source: "World Health Organization",
    summary: "A fresh regulatory circular highlights the importance of structural HVAC audits and air filters in preventing droplet accumulation, alongside N95 guidelines in critical indoor conditions.",
    date: "May 15, 2026",
    category: "WHO",
    url: "https://www.who.int"
  },
  {
    id: "news-2",
    title: "New Monoclonal Antibody Combination Shows Extreme Efficacy Against Mutated Strains",
    source: "Global Virology Research Institute",
    summary: "Clinical trials with antibodies designed for fast-decay targets yield a 89% reduction in virus progression in patients with high-risk underlying medical conditions.",
    date: "April 28, 2026",
    category: "Research",
    url: "https://www.cdc.gov"
  },
  {
    id: "news-3",
    title: "CDC Recommends Bivalent COVID Vaccine Boosters For Immunocompromised Families",
    source: "Center for Disease Control",
    summary: "Specialist health panel updates clinical recommendations for kids under 12 who live alongside high-risk senior citizen relatives, recommending booster doses.",
    date: "April 11, 2026",
    category: "CDC",
    url: "https://www.cdc.gov"
  },
  {
    id: "news-4",
    title: "Multi-layered Surveillance Dashboard Launched to Track International Infection Sprints",
    source: "Public Health Ministry Bulletin",
    summary: "Unified viral database integrates wastewater metagenomics and self-reported testing results to forecast local outbreaks weeks before formal hospital intake swells.",
    date: "March 20, 2026",
    category: "General",
    url: "https://www.who.int"
  }
];

export const EMERGENCY_NUMBERS: EmergencyNumber[] = [
  {
    name: "National COVID-19 Emergency Helpline",
    number: "1-800-232-4636",
    description: "Inquiries related to medical care, nearest vaccination slots, and testing site operations.",
    available: "24/7 National Coverage"
  },
  {
    name: "Emergency Medical & Ambulance Transport Services",
    number: "911",
    description: "Call immediately if a patient is experiencing choking, chest pressure, severe cyanosis, or high-risk respiratory crisis.",
    available: "Immediate Emergency Dispatch"
  },
  {
    name: "CDC Official Public Health Info hot desk",
    number: "1-800-CDC-INFO",
    description: "Assistance with vaccination registers, standard booster frequencies, travel guidelines, and self-quarantine timelines.",
    available: "8:00 AM - 8:00 PM EST"
  },
  {
    name: "Mental Health Guidance & Crisis Advisory Helpline",
    number: "988",
    description: "Support for citizens dealing with isolation stress, grief, or fatigue relates to pandemic consequences.",
    available: "24/7 Free & Confidential"
  }
];

export const NEARBY_HOSPITALS: NearbyHospital[] = [
  {
    name: "Saint Luke's Memorial Hospital",
    distance: "1.2 miles",
    address: "450 Medical Heights Blvd, Sector 4",
    phone: "(555) 910-2300",
    type: "Critical Care & ICU Centers",
    bedsAvailable: 14
  },
  {
    name: "Metro General Medical Center",
    distance: "2.8 miles",
    address: "98 Express Ave, Downtown Junction",
    phone: "(555) 120-4560",
    type: "Pandemic Response Isolation Ward",
    bedsAvailable: 8
  },
  {
    name: "Grace Pediatrics & Family Respiratory Clinic",
    distance: "3.5 miles",
    address: "1002 Oak Dr, Garden Valley",
    phone: "(555) 345-0900",
    type: "Vaccination & Rapid Diagnostics clinic",
    bedsAvailable: 22
  },
  {
    name: "Broadview Community Health Center",
    distance: "5.1 miles",
    address: "23 Horizon Way, Northern Ridge",
    phone: "(555) 670-8911",
    type: "Primary Care & Testing Lab",
    bedsAvailable: 5
  }
];
