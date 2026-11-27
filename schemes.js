export const categories = [
  { id: "education", label: "Education & scholarships", icon: "✳", color: "lavender", description: "Scholarships, fee support and learning opportunities" },
  { id: "agriculture", label: "Agriculture", icon: "❋", color: "green", description: "Support for farmers and agricultural livelihoods" },
  { id: "employment", label: "Employment", icon: "↗", color: "blue", description: "Skills, jobs and livelihood pathways" },
  { id: "entrepreneurship", label: "Entrepreneurship", icon: "◇", color: "peach", description: "Support to start or grow a business" },
  { id: "housing", label: "Housing", icon: "⌂", color: "sand", description: "Housing and essential household support" },
  { id: "social", label: "Social welfare", icon: "♡", color: "rose", description: "Social protection and community support" },
  { id: "disability", label: "Disability support", icon: "◉", color: "sky", description: "Accessibility, assistance and inclusion" },
  { id: "health", label: "Health & family", icon: "✚", color: "mint", description: "Health coverage and family-related support" }
];

const record = (id, name, category, department, states, url, sourceName = "Official government source") => ({
  id, name, category, department, states, officialUrl: url, sourceName,
  dataStatus: "demo", verifiedAt: null, deadline: null, benefits: [],
  eligibility: { operator: "AND", mandatory: [], optional: [] },
  documents: [], applicationSteps: [],
  summary: "This directory entry is a discovery starting point, not verified scheme guidance. Check the official source for current benefits, eligibility, documents, application steps and deadlines.",
  statusLabel: "Demo listing · Verify on official source"
});

export const schemes = [
  record("nsp", "National Scholarship Portal — central schemes", "education", "Ministry of Education & other participating ministries", "Central", "https://scholarships.gov.in/"),
  record("ssp-karnataka", "Karnataka State Scholarship Portal (SSP)", "education", "Government of Karnataka", "Karnataka", "https://ssp.karnataka.gov.in/"),
  record("pm-vidyalaxmi", "PM-Vidyalaxmi", "education", "Ministry of Education", "Central", "https://www.vidyalakshmi.co.in/"),
  record("pm-usha", "Pradhan Mantri Uchchatar Shiksha Abhiyan (PM-USHA)", "education", "Ministry of Education", "Central", "https://www.education.gov.in/pm-usha"),
  record("aicte-pragati", "AICTE Pragati Scholarship", "education", "All India Council for Technical Education", "Central", "https://www.aicte-india.org/schemes/students-development-schemes"),
  record("aicte-saksham", "AICTE Saksham Scholarship", "education", "All India Council for Technical Education", "Central", "https://www.aicte-india.org/schemes/students-development-schemes"),
  record("pm-kisan", "Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)", "agriculture", "Department of Agriculture & Farmers Welfare", "Central", "https://pmkisan.gov.in/"),
  record("pmfby", "Pradhan Mantri Fasal Bima Yojana (PMFBY)", "agriculture", "Department of Agriculture & Farmers Welfare", "Central", "https://pmfby.gov.in/"),
  record("kisan-credit-card", "Kisan Credit Card (KCC)", "agriculture", "Department of Financial Services", "Central", "https://www.myscheme.gov.in/"),
  record("soil-health-card", "Soil Health Card Scheme", "agriculture", "Department of Agriculture & Farmers Welfare", "Central", "https://soilhealth.dac.gov.in/"),
  record("pm-kusum", "PM-KUSUM", "agriculture", "Ministry of New and Renewable Energy", "Central", "https://pmkusum.mnre.gov.in/"),
  record("nrega", "Mahatma Gandhi National Rural Employment Guarantee Scheme", "employment", "Ministry of Rural Development", "Central", "https://nrega.nic.in/"),
  record("pmkvy", "Pradhan Mantri Kaushal Vikas Yojana (PMKVY)", "employment", "Ministry of Skill Development & Entrepreneurship", "Central", "https://www.msde.gov.in/"),
  record("apprenticeship", "National Apprenticeship Promotion Scheme", "employment", "Ministry of Skill Development & Entrepreneurship", "Central", "https://www.apprenticeshipindia.gov.in/"),
  record("karnataka-kaushalkar", "Karnataka Kaushalkar skill development programmes", "employment", "Government of Karnataka", "Karnataka", "https://kaushalkar.com/"),
  record("pmegp", "Prime Minister's Employment Generation Programme (PMEGP)", "entrepreneurship", "Ministry of Micro, Small & Medium Enterprises", "Central", "https://www.kviconline.gov.in/pmegpeportal/"),
  record("mudra", "Pradhan Mantri MUDRA Yojana", "entrepreneurship", "Department of Financial Services", "Central", "https://www.mudra.org.in/"),
  record("stand-up-india", "Stand-Up India", "entrepreneurship", "Department of Financial Services", "Central", "https://www.standupmitra.in/"),
  record("startup-india", "Startup India initiatives", "entrepreneurship", "Department for Promotion of Industry and Internal Trade", "Central", "https://www.startupindia.gov.in/"),
  record("pm-vishwakarma", "PM Vishwakarma", "entrepreneurship", "Ministry of Micro, Small & Medium Enterprises", "Central", "https://pmvishwakarma.gov.in/"),
  record("pmay-g", "Pradhan Mantri Awaas Yojana — Gramin (PMAY-G)", "housing", "Ministry of Rural Development", "Central", "https://pmayg.nic.in/"),
  record("pmay-u", "Pradhan Mantri Awas Yojana — Urban 2.0", "housing", "Ministry of Housing & Urban Affairs", "Central", "https://pmay-urban.gov.in/"),
  record("pm-svanidhi", "PM Street Vendor's AtmaNirbhar Nidhi (PM SVANidhi)", "social", "Ministry of Housing & Urban Affairs", "Central", "https://pmsvanidhi.mohua.gov.in/"),
  record("atal-pension", "Atal Pension Yojana", "social", "Department of Financial Services", "Central", "https://www.npscra.nsdl.co.in/scheme-details.php"),
  record("pmjjby", "Pradhan Mantri Jeevan Jyoti Bima Yojana", "social", "Department of Financial Services", "Central", "https://www.jansuraksha.gov.in/"),
  record("pmsby", "Pradhan Mantri Suraksha Bima Yojana", "social", "Department of Financial Services", "Central", "https://www.jansuraksha.gov.in/"),
  record("disability-udid", "Unique Disability ID (UDID) programme", "disability", "Department of Empowerment of Persons with Disabilities", "Central", "https://swavlambancard.gov.in/"),
  record("nipun-bharat", "Assistance and services via the National Handicapped Finance and Development Corporation", "disability", "Department of Empowerment of Persons with Disabilities", "Central", "https://www.nhfdc.nic.in/"),
  record("pmjay", "Ayushman Bharat — Pradhan Mantri Jan Arogya Yojana", "health", "National Health Authority", "Central", "https://pmjay.gov.in/"),
  record("janaushadhi", "Pradhan Mantri Bhartiya Janaushadhi Pariyojana", "health", "Department of Pharmaceuticals", "Central", "https://janaushadhi.gov.in/")
];

export const categoryName = (id, language = "en") => {
  const category = categories.find(item => item.id === id);
  if (!category) return id;
  const localized = {
    kn: { education: "ಶಿಕ್ಷಣ ಮತ್ತು ವಿದ್ಯಾರ್ಥಿವೇತನ", agriculture: "ಕೃಷಿ", employment: "ಉದ್ಯೋಗ", entrepreneurship: "ಉದ್ಯಮಶೀಲತೆ", housing: "ವಸತಿ", social: "ಸಾಮಾಜಿಕ ಕಲ್ಯಾಣ", disability: "ಅಂಗವೈಕಲ್ಯ ಬೆಂಬಲ", health: "ಆರೋಗ್ಯ ಮತ್ತು ಕುಟುಂಬ" },
    hi: { education: "शिक्षा और छात्रवृत्ति", agriculture: "कृषि", employment: "रोज़गार", entrepreneurship: "उद्यमिता", housing: "आवास", social: "सामाजिक कल्याण", disability: "दिव्यांग सहायता", health: "स्वास्थ्य और परिवार" }
  };
  return localized[language]?.[id] || category.label;
};
