export const COMPANY = {
  name: "Quadco Consults Limited",
  shortName: "Quadco Consults",
  tagline: "Transforming Ideas into Global Products",
  rc: "RC 1695301",
  tin: "23095381-0001",
  founded: 2020,
  vision:
    "To provide the most innovative customer focused offerings.",
  mission:
    "To become known as the best enabler for operational efficiency improvement through excellent customer service and collaboration.",
  coreMission: "Enabling Operational Efficiency for your Business",
  qualityPolicy:
    "Aiming to become the lead provider of Solutions in all Industries we are active in across Nigeria. We are committed to total quality excellence with a goal of zero non-conformities.",
  hsePolicy:
    "Long-term success depends on ability to continually improve quality of services while protecting people and the environment.",
  qualityDetails: [
    "Properly documented Quality Management System",
    "Regular audits for continuous improvement",
    "Highly competent personnel and periodic training",
  ],
  hseDetails: [
    "Protect health, safety and security of personnel",
    "Minimize environmental impact through reduction of emissions",
    "Respond and recover from any emergency or disruption",
  ],
  address: {
    street: "No 45, T.O.S Benson Crescent",
    district: "Utako District",
    city: "Abuja",
    country: "Nigeria",
    full: "No 45, T.O.S Benson Crescent, Utako District, Abuja, Nigeria",
  },
  email: {
    general: "info@quadcoconsults.com.ng",
    projects: "projects@quadcoconsults.com.ng",
  },
  phone: {
    office: "+234 (0) 80 383 13791",
    /** E.164 format for tel: links and structured data */
    officeTel: "+2348038313791",
  },
  compliance: ["CAC", "NITDA", "FIRS", "NUPRC", "COREN", "PENCOM", "BPP"],
  stats: [
    { label: "Industries Served", value: "6+", numericValue: 6 },
    { label: "Employees", value: "50+", numericValue: 50 },
    { label: "States Present", value: "36", numericValue: 36 },
    { label: "Founded", value: "2020", numericValue: 2020 },
  ],
} as const;
