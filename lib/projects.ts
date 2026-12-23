// Projects shown in the home page register, in display order.
export type Project = {
  name: string;
  industry: string;
  built: string;
  stack: string;
  summary: string;
  image: string;
  alt: string;
  site: string;
  caseStudy?: string;
};

export const PROJECTS: Project[] = [
  {"name": "Wankel Energy Systems", "industry": "Industrial energy", "built": "Calculator tool", "stack": "Next.js", "summary": "Green Genie, a calculator that turns 10 plant inputs into estimated energy recovered, savings and CO₂ avoided from a factory's wasted steam.", "image": "/images/green-genie-calculator.webp", "alt": "Green Genie energy savings calculator built for Wankel Energy Systems", "site": "https://wankel.in/", "caseStudy": "/work/wankel-green-genie"},
  {"name": "VIA INDIGOS", "industry": "Manufacturing", "built": "Website + RFQ system", "stack": "WordPress", "summary": "A quote desk for US buyers sourcing machined, cast and molded parts, with drawing upload and process pages.", "image": "/images/via-indigos.webp", "alt": "VIA INDIGOS home page: contract manufacturing for US buyers, with Send your RFQ and Book a call buttons", "site": "https://www.viaindigos.com", "caseStudy": "/work/via-indigos"},
  {"name": "Kulphis", "industry": "Food & beverage", "built": "Ordering site", "stack": "WordPress", "summary": "Flavour menu, pickup ordering and party and catering enquiries for a frozen dessert shop in Redmond, Washington.", "image": "/images/kulphis.webp", "alt": "Kulphis home page: cookie and cream kulfi hero with a flavour menu strip", "site": "https://www.kulphis.com"},
  {"name": "Zona Bath Accessories", "industry": "Home & bath products", "built": "eCommerce", "stack": "WordPress + WooCommerce", "summary": "An online store for a bath accessories brand, browsable by product type and by product range, with search and cart.", "image": "/images/zona.webp", "alt": "Zona home page: Get inspired and redesign your space, with product categories and product ranges either side", "site": "https://www.zonabath.com"},
  {"name": "Dalmia Technologies", "industry": "Electronics manufacturing", "built": "Corporate site", "stack": "Wix", "summary": "Capabilities, manufacturing ecosystem and quote requests for an OEM/ODM electronics manufacturer.", "image": "/images/dalmia-technologies.webp", "alt": "Dalmia Technologies home page: Innovate, design, deliver headline over the factory building", "site": "https://www.dalmiatechnologies.com"},
  {"name": "MediGuide Worldwide", "industry": "Healthcare", "built": "Patient enquiry site", "stack": "WordPress", "summary": "Treatment plan requests, hospital and specialty listings and case submission for international patients.", "image": "/images/mediguide-worldwide.webp", "alt": "MediGuide Worldwide home page: Get a personalized treatment plan before you travel", "site": "https://www.mediguideworldwide.com"},
  {"name": "Gaira Chemicals", "industry": "Chemicals", "built": "B2B catalogue", "stack": "WordPress + WooCommerce", "summary": "A categorised product catalogue with certifications, PDF downloads and bulk quote requests for lab and industrial chemicals.", "image": "/images/gaira-chemicals.webp", "alt": "Gaira Chemicals home page: laboratory chemicals banner with quality badges", "site": "https://www.gairachemicals.com"},
  {"name": "Wrapped Theory", "industry": "Gifting", "built": "Catalogue + order flow", "stack": "WordPress", "summary": "A build-your-own hamper site for a Dubai gifting studio, with a product shelf, occasion ideas and WhatsApp ordering.", "image": "/images/wrapped-theory.webp", "alt": "Wrapped Theory home page: Hampers built around your list, over a gift hamper photo", "site": "https://wrappedtheory.ae"},
  {"name": "Master Stroke", "industry": "Fintech", "built": "Trading platform site", "stack": "WordPress", "summary": "Account registration, market and product pages, a partner programme and support for an online trading platform.", "image": "/images/master-stroke.webp", "alt": "Master Stroke home page: Master the markets with precision and confidence", "site": "https://masterstrokeglobal.com"},
];
