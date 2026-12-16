/** Company + NZ licensed immigration adviser (IAA) — match Contact Details on the register. */

export const COMPANY = {
  /** Exact business name as on IAA Contact Details. */
  legalName: "Avenues Overseas, LegalMova - FZCO",
  /** Ads / short legal label Google referenced. */
  adsLegalName: "LegalMova - FZCO",
  /** Public brand on the website chrome. */
  dba: "GoVisa Europe",
  brand: "GoVisa Europe",
  brandMark: "GVE",
  licenseNumber: "87349",
  licenseAuthority: "Dubai Integrated Economic Zones Authority",
  legalStatus: "FZCO",
  manager: "Sarah Jellal",
  activities: "Immigration Services",
  /** Exact primary business address from IAA Contact Details. */
  officeAddress:
    "307 Aditya, B/H Sardar Patel Sewa Samaj, Mithakali Six Roads, Ahmedabad, Gujarat, 380006, India (Effective from 25 June 2026)",
  registeredAddress:
    '307 "Aditya", B/H Sardar Patel Seva Samaj, B/H Sardar Patel Seva Samaj, Mithakhali Six Roads, Ahmedabad, Gujarat, 380006, India (Effective from 14 October 2024)',
  postalAddress:
    '307 "Aditya", B/H Sardar Patel Seva Samaj, B/H Sardar Patel Seva Samaj, Mithakhali Six Roads, Ahmedabad, Gujarat, 380006, India (Effective from 25 June 2026)',
  /** Must match IAA Contact Details email (Google checks this against the footer). */
  email: "ambika@avenuesoverseas.com",
  businessPhone: "+91 9825130106",
  directDial: "+91 9879781717",
  mobilePhone: "+61 401876319",
  website: "https://govisaeurope.com",
  websiteAlt: "https://www.avenuesoverseas.com",
  governingLaw: "India",
  jurisdiction: "Ahmedabad, Gujarat, India",
  registrationLabel: "FZCO",
  siteName: "GoVisa Europe — New Zealand",
} as const;

export const IAA_ADVISER = {
  name: "Ambika Raghuvirsingh Kushwaha",
  nameShort: "Ambika Kushwaha",
  licenceNumber: "201000972",
  title: "Licensed Immigration Adviser",
  authority: "Immigration Advisers Authority (IAA)",
  authorityShort: "IAA",
  /** Exact relationship text from IAA Contact Details. */
  role: "Self employed",
  registerUrl:
    "https://app.mbieregisters.govt.nz/iaa/ext/adviser/view/201000972",
  registerLabel: "Verify IAA licence",
} as const;

export const OFFICIAL_NZ = {
  host: "immigration.govt.nz",
  url: "https://www.immigration.govt.nz/",
  nzetaUrl: "https://nzeta.immigration.govt.nz/",
} as const;

export const SERVICE_FEE = 99;

export const LAST_UPDATED = "December 16, 2026";
