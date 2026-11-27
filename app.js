import { firebaseConfig } from "./firebase-config.js";
import { categories, schemes as demoSchemes, categoryName } from "./schemes.js";
import { evaluateRule } from "./eligibility.js";

const translations = {
  en: {
    announcement:"Independent discovery platform · Not a government website",navHome:"Home",navFind:"Find Schemes",navScholarships:"Scholarships",navCategories:"Categories",navAbout:"About Us",login:"Log in",signUp:"Sign up",
    heroEyebrow:"A clearer path to public benefits",heroTitle:"The right support<br>can change <span>everything.</span>",heroText:"Explore scholarships and government schemes in one place. Understand what may fit your situation, what to prepare, and where to take your next step.",checkEligibility:"Check my eligibility",exploreSchemes:"Explore schemes",heroTrust:"Private by design",heroTrustTwo:"You stay in control",heroTrustThree:"Official sources linked",
    trustStatement:"A more confident way to find support",trustOne:"One profile, relevant possibilities",trustTwo:"Clear reasons, not promises",trustThree:"You apply through official portals",
    categoryEyebrow:"Support, across every chapter",categoryTitle:"Find your starting point.",categoryText:"Explore areas where public programmes may offer a helping hand.",allCategories:"All categories",featuredEyebrow:"A thoughtful place to begin",featuredTitle:"Explore a few possibilities.",featuredText:"Every listing points you toward its official source. Check the latest details there.",browseDirectory:"Browse the directory",
    howEyebrow:"Less searching. More clarity.",howTitle:"Support should feel easier to find.",howText:"Public schemes can be hard to navigate. BenefitBridge brings useful starting points together, explains what is known, and makes it easier to follow up with official sources.",stepOneTitle:"Tell us a little about you",stepOneText:"Share only what helps us find relevant opportunities.",stepTwoTitle:"See possible matches",stepTwoText:"Understand what fits, what is uncertain, and why.",stepThreeTitle:"Take your next step",stepThreeText:"Prepare with a checklist and visit the official source.",getStarted:"Get started",quote:"You don't need to know the name of a scheme to find a place to start.",quoteCredit:"THE BENEFITBRIDGE APPROACH",
    faqEyebrow:"Good to know",faqTitle:"A few questions,<br>answered plainly.",faqText:"Finding support starts with feeling informed. Here's what you should know about using BenefitBridge.",moreHelp:"More help & contact",faqQ1:"Is BenefitBridge a government website?",faqA1:"No. BenefitBridge is an independent discovery tool. It does not represent a government department or make decisions on applications. Always use official government portals to confirm details and apply.",faqQ2:"Does a possible match mean I am eligible?",faqA2:"No. A possible match is a starting point, not an approval or guarantee. Scheme rules can change and authorities make final eligibility decisions. We clearly flag details that need verification.",faqQ3:"What information do I need to share?",faqA3:"You can browse without an account. For personalized discovery, optional details like age range, state, education and income bracket can help. We never ask for Aadhaar numbers, bank details, portal passwords or sensitive documents.",faqQ4:"Are scheme details always up to date?",faqA4:"Government programmes and deadlines can change. Listings are marked with their data status; an unverified demo listing is not confirmed current. Follow the linked official source for authoritative, current information.",faqQ5:"Can I apply through BenefitBridge?",faqA5:"No. Applications are submitted to the relevant official department or portal. BenefitBridge can help you discover opportunities, prepare, and keep personal notes on your next steps.",
    contactEyebrow:"Here when you need us",contactTitle:"Questions or a correction?",contactText:"Tell us what would make this resource more useful.",contactCta:"Send feedback",directoryEyebrow:"A considered place to start",directoryTitle:"Find a scheme that fits.",directoryText:"Search the directory, explore by category, and verify every detail with its official source.",listings:"listings",directoryLabel:"Central & Karnataka focused",directoryStatus:"All demo records need verification",searchPlaceholder:"Search schemes, departments or keywords",filters:"Filters",refine:"Refine your search",clearAll:"Clear all",category:"Category",state:"State applicability",incomeLimit:"Income information",education:"Education",age:"Age condition",dataStatus:"Data status",filterNote:"This prototype's scheme records are clearly marked as demo and should be checked on the official portal.",sortBy:"Sort by",emptyTitle:"Nothing here just yet.",emptyText:"Try another search or clear a filter to explore more listings.",clearFilters:"Clear filters",
    footerPitch:"A thoughtful starting point for finding public support that may fit your life.",footerExplore:"EXPLORE",footerInfo:"INFORMATION",help:"Help & FAQs",privacy:"Privacy & data",feedback:"Feedback",disclaimerHeading:"A NOTE ON ACCURACY",footerDisclaimer:"BenefitBridge is independent and is not affiliated with any government. Eligibility is not guaranteed. Verify all details with official sources before applying.",footerRights:"Built to help people find their next step.",independentPlatform:"Independent platform",
    potential:"Potential match",needsVerification:"Needs verification",doesNotMatch:"Does not match",demoStatus:"Demo · verify details",officialSource:"Official source",department:"Department",benefits:"Benefits",eligibility:"Eligibility",documents:"Documents",applicationSteps:"Application steps",deadlines:"Deadline",unknownNotPublished:"Not provided in this demo record. Check the official source.",saveScheme:"Save scheme",removeScheme:"Remove saved",compare:"Compare",askAssistant:"Ask the assistant",checkThis:"Check my profile",backToSchemes:"Back to schemes",demoAuth:"Local demo account",profile:"My profile",stateLabel:"State / union territory",district:"District",ageRange:"Age range",educationLevel:"Education level",course:"Course / field",marks:"Marks / grade (optional)",institution:"Institution (optional)",income:"Annual household income range",occupation:"Occupation / livelihood",choose:"Choose an option",saveProfile:"Save profile",saveChanges:"Save changes",saving:"Saving…",next:"Continue",back:"Back",seeResults:"See possible matches",step:"Step",of:"of",pickCategories:"Which areas would you like to explore?",pickCategoryHint:"Choose one or more, or explore all categories.",tellAboutYou:"A little about your situation",privacyHint:"Your answers are used to find possible matches. Skip anything you are unsure about.",resultTitle:"Your discovery results",resultIntro:"These are starting points, not eligibility decisions. Confirm each detail with the official source.",noResults:"No records in this category yet. Try exploring all categories.",createAccount:"Create your account",welcomeBack:"Welcome back",name:"Name",email:"Email address",password:"Password",confirmPassword:"Confirm password",register:"Create account",loginAction:"Log in",forgotPassword:"Forgot password?",resetPassword:"Send reset link",haveAccount:"Already have an account?",noAccount:"New to BenefitBridge?",logOut:"Log out",dashboard:"Dashboard",savedSchemes:"Saved schemes",tracker:"Application tracker",notifications:"Notifications",completeProfile:"Complete your profile",profileCompletion:"Profile completion",recentMatches:"Recent results",noSaved:"Your saved schemes will appear here.",findSchemes:"Find schemes",myApplications:"My application tracker",status:"Status",applicationDate:"Application date",notes:"Notes",reminder:"Reminder date",addToTracker:"Track application",remove:"Remove",documentsChecklist:"Document checklist",prepared:"Prepared",notPrepared:"Not prepared",notApplicable:"Not applicable",compareTitle:"Compare schemes",compareEmpty:"Save and select up to three schemes to compare.",compareNow:"Compare selected",clearSelection:"Clear selection",assistantTitle:"Scheme assistant",assistantDisclaimer:"Informational support only. Responses use the scheme details available here and are not official advice.",askQuestion:"Ask a question about this scheme…",send:"Send",sourceLinks:"Official links",verifiedLabel:"Verification status",unknown:"Not specified",feedbackTitle:"Share feedback",feedbackText:"Tell us what worked, what was confusing, or which information needs attention.",feedbackCategory:"Feedback type",feedbackMessage:"Your message",submitFeedback:"Send feedback",feedbackThanks:"Thank you — your feedback was recorded on this device.",helpTitle:"Help & frequently asked questions",privacyTitle:"Privacy & data",adminTitle:"Scheme administration",adminOnly:"Administrator access is restricted to verified Firebase admin accounts.",emptySaved:"No saved schemes yet.",emptyTracker:"No applications being tracked.",saved:"Saved",unsaved:"Removed from saved schemes.",profileSaved:"Your profile was saved.",authDemoNote:"Demo mode: account data stays in this browser only. Configure Firebase for real email authentication.",noSensitiveData:"Do not enter Aadhaar, bank details, portal passwords or sensitive document numbers.",browseAll:"Browse all schemes",reminderNote:"Reminders are private notes in this app; they do not represent government deadline alerts.",allCategoriesOption:"All categories",central:"Central / All India",karnataka:"Karnataka",verified:"Verified",demo:"Demo — verify details",ageUnder18:"Under 18",age18to25:"18–25",age26to35:"26–35",age36to59:"36–59",age60plus:"60+",educationNone:"Not currently studying",educationSchool:"School",educationDiploma:"Diploma",educationUndergrad:"Undergraduate",educationPostgrad:"Postgraduate",educationOther:"Other",incomeUnder1:"Below ₹1 lakh",income1to2_5:"₹1–2.5 lakh",income2_5to5:"₹2.5–5 lakh",income5to8:"₹5–8 lakh",incomeOver8:"Above ₹8 lakh",incomeUnknown:"Prefer not to say / unsure",occupationStudent:"Student",occupationFarmer:"Farmer / agricultural worker",occupationEmployed:"Employed",occupationSelfEmployed:"Self-employed / business",occupationJobSeeker:"Job seeker",occupationHomemaker:"Homemaker",occupationOther:"Other",applicationStatuses:["Saved","Preparing documents","Ready to apply","Applied","Approved","Not approved","Closed"],languageName:"English"
  },
  kn: {
    announcement:"ಸ್ವತಂತ್ರ ಮಾಹಿತಿ ವೇದಿಕೆ · ಸರ್ಕಾರಿ ವೆಬ್‌ಸೈಟ್ ಅಲ್ಲ",navHome:"ಮುಖಪುಟ",navFind:"ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಿ",navScholarships:"ವಿದ್ಯಾರ್ಥಿವೇತನ",navCategories:"ವರ್ಗಗಳು",navAbout:"ನಮ್ಮ ಬಗ್ಗೆ",login:"ಲಾಗಿನ್",signUp:"ಸೈನ್ ಅಪ್",
    heroEyebrow:"ಸಾರ್ವಜನಿಕ ಸೌಲಭ್ಯಗಳಿಗೆ ಸ್ಪಷ್ಟ ದಾರಿ",heroTitle:"ಸರಿಯಾದ ನೆರವು<br><span>ಎಲ್ಲವನ್ನೂ ಬದಲಾಯಿಸಬಹುದು.</span>",heroText:"ವಿದ್ಯಾರ್ಥಿವೇತನ ಮತ್ತು ಸರ್ಕಾರಿ ಯೋಜನೆಗಳನ್ನು ಒಂದೇ ಸ್ಥಳದಲ್ಲಿ ಅನ್ವೇಷಿಸಿ. ನಿಮ್ಮ ಪರಿಸ್ಥಿತಿಗೆ ಯಾವುದು ಹೊಂದಬಹುದು ಮತ್ತು ಮುಂದಿನ ಹೆಜ್ಜೆ ಏನು ಎಂದು ತಿಳಿಯಿರಿ.",checkEligibility:"ನನ್ನ ಅರ್ಹತೆ ಪರಿಶೀಲಿಸಿ",exploreSchemes:"ಯೋಜನೆಗಳನ್ನು ಅನ್ವೇಷಿಸಿ",heroTrust:"ಗೌಪ್ಯತೆಗೆ ಆದ್ಯತೆ",heroTrustTwo:"ನಿಮ್ಮ ನಿಯಂತ್ರಣದಲ್ಲಿ",heroTrustThree:"ಅಧಿಕೃತ ಮೂಲಗಳ ಕೊಂಡಿಗಳು",
    trustStatement:"ನೆರವನ್ನು ಹುಡುಕುವ ಹೆಚ್ಚು ವಿಶ್ವಾಸಾರ್ಹ ಮಾರ್ಗ",trustOne:"ಒಂದು ಪ್ರೊಫೈಲ್, ಸೂಕ್ತ ಆಯ್ಕೆಗಳು",trustTwo:"ಸ್ಪಷ್ಟ ಮಾಹಿತಿ, ಭರವಸೆಗಳಿಲ್ಲ",trustThree:"ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ",
    categoryEyebrow:"ಪ್ರತಿ ಹಂತದಲ್ಲೂ ಬೆಂಬಲ",categoryTitle:"ನಿಮ್ಮ ಆರಂಭದ ಹಂತವನ್ನು ಕಂಡುಕೊಳ್ಳಿ.",categoryText:"ಸಾರ್ವಜನಿಕ ಯೋಜನೆಗಳು ನೆರವಾಗಬಹುದಾದ ಕ್ಷೇತ್ರಗಳನ್ನು ಅನ್ವೇಷಿಸಿ.",allCategories:"ಎಲ್ಲ ವರ್ಗಗಳು",featuredEyebrow:"ಆರಂಭಿಸಲು ಉತ್ತಮ ಸ್ಥಳ",featuredTitle:"ಕೆಲವು ಆಯ್ಕೆಗಳನ್ನು ನೋಡಿ.",featuredText:"ಪ್ರತಿ ಪಟ್ಟಿಯು ಅಧಿಕೃತ ಮೂಲಕ್ಕೆ ಕೊಂಡಿ ನೀಡುತ್ತದೆ. ಇತ್ತೀಚಿನ ವಿವರಗಳನ್ನು ಅಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.",browseDirectory:"ಎಲ್ಲ ಯೋಜನೆಗಳನ್ನು ನೋಡಿ",
    howEyebrow:"ಕಡಿಮೆ ಹುಡುಕಾಟ. ಹೆಚ್ಚು ಸ್ಪಷ್ಟತೆ.",howTitle:"ನೆರವನ್ನು ಹುಡುಕುವುದು ಸುಲಭವಾಗಲಿ.",howText:"ಸರ್ಕಾರಿ ಯೋಜನೆಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವುದು ಕಷ್ಟವಾಗಬಹುದು. BenefitBridge ಉಪಯುಕ್ತ ಆರಂಭಿಕ ಮಾಹಿತಿಯನ್ನು ಒಟ್ಟುಗೂಡಿಸಿ ಅಧಿಕೃತ ಮೂಲಗಳನ್ನು ಸಂಪರ್ಕಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.",stepOneTitle:"ನಿಮ್ಮ ಬಗ್ಗೆ ಸ್ವಲ್ಪ ತಿಳಿಸಿ",stepOneText:"ಸೂಕ್ತ ಅವಕಾಶಗಳನ್ನು ಹುಡುಕಲು ಅಗತ್ಯವಿರುವ ಮಾಹಿತಿಯನ್ನು ಮಾತ್ರ ನೀಡಿ.",stepTwoTitle:"ಸಂಭಾವ್ಯ ಹೊಂದಾಣಿಕೆಗಳನ್ನು ನೋಡಿ",stepTwoText:"ಯಾವುದು ಹೊಂದಬಹುದು, ಯಾವುದು ಅನಿಶ್ಚಿತ ಮತ್ತು ಏಕೆ ಎಂದು ತಿಳಿಯಿರಿ.",stepThreeTitle:"ಮುಂದಿನ ಹೆಜ್ಜೆ ಇಡಿ",stepThreeText:"ಪಟ್ಟಿಯೊಂದಿಗೆ ಸಿದ್ಧರಾಗಿ ಅಧಿಕೃತ ಮೂಲಕ್ಕೆ ಭೇಟಿ ನೀಡಿ.",getStarted:"ಪ್ರಾರಂಭಿಸಿ",quote:"ಯಾವುದೇ ಯೋಜನೆಯ ಹೆಸರನ್ನು ತಿಳಿಯದೆ ಇದ್ದರೂ ಹುಡುಕಾಟ ಆರಂಭಿಸಬಹುದು.",quoteCredit:"BENEFITBRIDGE ವಿಧಾನ",
    faqEyebrow:"ತಿಳಿದಿರಲಿ",faqTitle:"ಕೆಲವು ಪ್ರಶ್ನೆಗಳಿಗೆ<br>ಸರಳ ಉತ್ತರಗಳು.",faqText:"ನೆರವನ್ನು ಹುಡುಕಲು ಸರಿಯಾದ ಮಾಹಿತಿ ಮುಖ್ಯ. BenefitBridge ಬಳಕೆಯ ಬಗ್ಗೆ ತಿಳಿಯಬೇಕಾದ ವಿಷಯಗಳು.",moreHelp:"ಹೆಚ್ಚಿನ ಸಹಾಯ ಮತ್ತು ಸಂಪರ್ಕ",faqQ1:"BenefitBridge ಸರ್ಕಾರಿ ವೆಬ್‌ಸೈಟ್ ಆಗಿದೆಯೇ?",faqA1:"ಇಲ್ಲ. BenefitBridge ಒಂದು ಸ್ವತಂತ್ರ ಮಾಹಿತಿ ವೇದಿಕೆ. ಇದು ಯಾವುದೇ ಸರ್ಕಾರಿ ಇಲಾಖೆಯನ್ನು ಪ್ರತಿನಿಧಿಸುವುದಿಲ್ಲ. ವಿವರಗಳನ್ನು ದೃಢಪಡಿಸಲು ಮತ್ತು ಅರ್ಜಿ ಸಲ್ಲಿಸಲು ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ಗಳನ್ನು ಬಳಸಿ.",faqQ2:"ಸಂಭಾವ್ಯ ಹೊಂದಾಣಿಕೆ ಎಂದರೆ ನಾನು ಅರ್ಹನೇ?",faqA2:"ಇಲ್ಲ. ಇದು ಆರಂಭಿಕ ಸೂಚನೆ ಮಾತ್ರ, ಅನುಮೋದನೆ ಅಥವಾ ಖಾತರಿ ಅಲ್ಲ. ನಿಯಮಗಳು ಬದಲಾಗಬಹುದು; ಅಂತಿಮ ನಿರ್ಧಾರ ಸಂಬಂಧಿತ ಅಧಿಕಾರಿಗಳದ್ದು.",faqQ3:"ನಾನು ಯಾವ ಮಾಹಿತಿಯನ್ನು ಹಂಚಿಕೊಳ್ಳಬೇಕು?",faqA3:"ಖಾತೆ ಇಲ್ಲದೆಯೂ ಅನ್ವೇಷಿಸಬಹುದು. ವೈಯಕ್ತಿಕ ಮಾಹಿತಿಗೆ ವಯೋಮಿತಿ, ರಾಜ್ಯ, ಶಿಕ್ಷಣ ಮತ್ತು ಆದಾಯದ ಶ್ರೇಣಿ ಸಹಾಯ ಮಾಡಬಹುದು. ಆಧಾರ್, ಬ್ಯಾಂಕ್ ವಿವರ, ಪೋರ್ಟಲ್ ಪಾಸ್‌ವರ್ಡ್ ಅಥವಾ ಸೂಕ್ಷ್ಮ ದಾಖಲೆಗಳನ್ನು ನಾವು ಕೇಳುವುದಿಲ್ಲ.",faqQ4:"ಯೋಜನೆಗಳ ವಿವರಗಳು ಯಾವಾಗಲೂ ನವೀಕೃತವಾಗಿವೆಯೇ?",faqA4:"ಯೋಜನೆಗಳು ಮತ್ತು ಕೊನೆಯ ದಿನಾಂಕಗಳು ಬದಲಾಗಬಹುದು. ದೃಢೀಕರಿಸದ ಡೆಮೊ ಪಟ್ಟಿಯನ್ನು ಪ್ರಸ್ತುತ ಮಾಹಿತಿ ಎಂದು ಪರಿಗಣಿಸಬೇಡಿ. ಇತ್ತೀಚಿನ ವಿವರಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಮೂಲವನ್ನು ಪರಿಶೀಲಿಸಿ.",faqQ5:"BenefitBridge ಮೂಲಕ ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದೇ?",faqA5:"ಇಲ್ಲ. ಅರ್ಜಿಗಳನ್ನು ಸಂಬಂಧಿತ ಅಧಿಕೃತ ಇಲಾಖೆ ಅಥವಾ ಪೋರ್ಟಲ್‌ಗೆ ಸಲ್ಲಿಸಬೇಕು. ಅವಕಾಶಗಳನ್ನು ಹುಡುಕಲು, ಸಿದ್ಧತೆ ಮಾಡಲು ಮತ್ತು ಮುಂದಿನ ಹಂತಗಳನ್ನು ದಾಖಲಿಸಲು BenefitBridge ಸಹಾಯ ಮಾಡುತ್ತದೆ.",
    contactEyebrow:"ನಿಮಗೆ ಬೇಕಾದಾಗ ನಾವು ಇಲ್ಲಿದ್ದೇವೆ",contactTitle:"ಪ್ರಶ್ನೆ ಅಥವಾ ತಿದ್ದುಪಡಿ ಇದೆಯೇ?",contactText:"ಈ ಸಂಪನ್ಮೂಲವನ್ನು ಹೇಗೆ ಉತ್ತಮಗೊಳಿಸಬಹುದು ಎಂದು ತಿಳಿಸಿ.",contactCta:"ಪ್ರತಿಕ್ರಿಯೆ ಕಳುಹಿಸಿ",directoryEyebrow:"ಆರಂಭಿಸಲು ಮಾಹಿತಿಯುತ ಸ್ಥಳ",directoryTitle:"ನಿಮಗೆ ಹೊಂದುವ ಯೋಜನೆಯನ್ನು ಹುಡುಕಿ.",directoryText:"ಯೋಜನೆಗಳ ಡೈರೆಕ್ಟರಿಯಲ್ಲಿ ಹುಡುಕಿ, ವರ್ಗದ ಮೂಲಕ ನೋಡಿ ಮತ್ತು ಅಧಿಕೃತ ಮೂಲದಲ್ಲಿ ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.",listings:"ಪಟ್ಟಿಗಳು",directoryLabel:"ಕೇಂದ್ರ ಮತ್ತು ಕರ್ನಾಟಕಕ್ಕೆ ಆದ್ಯತೆ",directoryStatus:"ಡೆಮೊ ದಾಖಲೆಗಳನ್ನು ಪರಿಶೀಲಿಸಬೇಕು",searchPlaceholder:"ಯೋಜನೆ, ಇಲಾಖೆ ಅಥವಾ ಪದಗಳ ಮೂಲಕ ಹುಡುಕಿ",filters:"ಫಿಲ್ಟರ್‌ಗಳು",refine:"ಹುಡುಕಾಟವನ್ನು ಸಂಸ್ಕರಿಸಿ",clearAll:"ಎಲ್ಲ ತೆರವು",category:"ವರ್ಗ",state:"ರಾಜ್ಯ",incomeLimit:"ಆದಾಯ ಮಾಹಿತಿ",education:"ಶಿಕ್ಷಣ",age:"ವಯಸ್ಸಿನ ನಿಯಮ",dataStatus:"ಮಾಹಿತಿ ಸ್ಥಿತಿ",filterNote:"ಈ ಮಾದರಿಯ ಯೋಜನೆಗಳ ಪಟ್ಟಿಗಳು ಡೆಮೊ ಎಂದು ಗುರುತಿಸಲ್ಪಟ್ಟಿವೆ. ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.",sortBy:"ಕ್ರಮ",emptyTitle:"ಇಲ್ಲಿ ಈಗ ಏನೂ ಇಲ್ಲ.",emptyText:"ಬೇರೆ ಹುಡುಕಾಟ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ಫಿಲ್ಟರ್ ತೆರವುಗೊಳಿಸಿ.",clearFilters:"ಫಿಲ್ಟರ್ ತೆರವು",
    footerPitch:"ನಿಮ್ಮ ಜೀವನಕ್ಕೆ ಹೊಂದಬಹುದಾದ ಸಾರ್ವಜನಿಕ ನೆರವನ್ನು ಹುಡುಕಲು ಒಂದು ಉತ್ತಮ ಆರಂಭ.",footerExplore:"ಅನ್ವೇಷಿಸಿ",footerInfo:"ಮಾಹಿತಿ",help:"ಸಹಾಯ ಮತ್ತು FAQ",privacy:"ಗೌಪ್ಯತೆ ಮತ್ತು ಮಾಹಿತಿ",feedback:"ಪ್ರತಿಕ್ರಿಯೆ",disclaimerHeading:"ಮಾಹಿತಿ ನಿಖರತೆ",footerDisclaimer:"BenefitBridge ಸ್ವತಂತ್ರ ವೇದಿಕೆ; ಯಾವುದೇ ಸರ್ಕಾರದೊಂದಿಗೆ ಸಂಬಂಧ ಹೊಂದಿಲ್ಲ. ಅರ್ಹತೆ ಖಚಿತವಲ್ಲ. ಅರ್ಜಿಗೂ ಮೊದಲು ಅಧಿಕೃತ ಮೂಲಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.",footerRights:"ನಿಮ್ಮ ಮುಂದಿನ ಹೆಜ್ಜೆ ಹುಡುಕಲು ನಿರ್ಮಿಸಲಾಗಿದೆ.",independentPlatform:"ಸ್ವತಂತ್ರ ವೇದಿಕೆ",
    potential:"ಸಂಭಾವ್ಯ ಹೊಂದಾಣಿಕೆ",needsVerification:"ಪರಿಶೀಲನೆ ಅಗತ್ಯ",doesNotMatch:"ಹೊಂದಾಣಿಕೆಯಾಗಿಲ್ಲ",demoStatus:"ಡೆಮೊ · ವಿವರ ಪರಿಶೀಲಿಸಿ",officialSource:"ಅಧಿಕೃತ ಮೂಲ",department:"ಇಲಾಖೆ",benefits:"ಪ್ರಯೋಜನಗಳು",eligibility:"ಅರ್ಹತೆ",documents:"ದಾಖಲೆಗಳು",applicationSteps:"ಅರ್ಜಿ ಹಂತಗಳು",deadlines:"ಕೊನೆಯ ದಿನಾಂಕ",unknownNotPublished:"ಡೆಮೊ ಪಟ್ಟಿಯಲ್ಲಿ ನೀಡಿಲ್ಲ. ಅಧಿಕೃತ ಮೂಲ ಪರಿಶೀಲಿಸಿ.",saveScheme:"ಯೋಜನೆ ಉಳಿಸಿ",removeScheme:"ಉಳಿಸಿದ ಪಟ್ಟಿಯಿಂದ ತೆಗೆದುಹಾಕಿ",compare:"ಹೋಲಿಸಿ",askAssistant:"ಸಹಾಯಕನನ್ನು ಕೇಳಿ",checkThis:"ನನ್ನ ಪ್ರೊಫೈಲ್ ಪರಿಶೀಲಿಸಿ",backToSchemes:"ಯೋಜನೆಗಳಿಗೆ ಹಿಂತಿರುಗಿ",demoAuth:"ಸ್ಥಳೀಯ ಡೆಮೊ ಖಾತೆ",profile:"ನನ್ನ ಪ್ರೊಫೈಲ್",stateLabel:"ರಾಜ್ಯ / ಕೇಂದ್ರಾಡಳಿತ ಪ್ರದೇಶ",district:"ಜಿಲ್ಲೆ",ageRange:"ವಯಸ್ಸಿನ ಶ್ರೇಣಿ",educationLevel:"ಶಿಕ್ಷಣ ಮಟ್ಟ",course:"ಕೋರ್ಸ್ / ಕ್ಷೇತ್ರ",marks:"ಅಂಕ / ಗ್ರೇಡ್ (ಐಚ್ಛಿಕ)",institution:"ಸಂಸ್ಥೆ (ಐಚ್ಛಿಕ)",income:"ವಾರ್ಷಿಕ ಕುಟುಂಬ ಆದಾಯದ ಶ್ರೇಣಿ",occupation:"ಉದ್ಯೋಗ / ಜೀವನೋಪಾಯ",choose:"ಒಂದು ಆಯ್ಕೆ ಮಾಡಿ",saveProfile:"ಪ್ರೊಫೈಲ್ ಉಳಿಸಿ",saveChanges:"ಬದಲಾವಣೆ ಉಳಿಸಿ",saving:"ಉಳಿಸಲಾಗುತ್ತಿದೆ…",next:"ಮುಂದುವರಿಸಿ",back:"ಹಿಂದೆ",seeResults:"ಸಂಭಾವ್ಯ ಹೊಂದಾಣಿಕೆ ನೋಡಿ",step:"ಹಂತ",of:"ರಲ್ಲಿ",pickCategories:"ಯಾವ ಕ್ಷೇತ್ರಗಳನ್ನು ಅನ್ವೇಷಿಸಲು ಬಯಸುತ್ತೀರಿ?",pickCategoryHint:"ಒಂದು ಅಥವಾ ಹೆಚ್ಚಿನದನ್ನು ಆರಿಸಿ, ಅಥವಾ ಎಲ್ಲವನ್ನೂ ನೋಡಿ.",tellAboutYou:"ನಿಮ್ಮ ಪರಿಸ್ಥಿತಿಯ ಬಗ್ಗೆ ಸ್ವಲ್ಪ ಮಾಹಿತಿ",privacyHint:"ಸಂಭಾವ್ಯ ಹೊಂದಾಣಿಕೆ ಹುಡುಕಲು ಮಾತ್ರ ಬಳಸಲಾಗುತ್ತದೆ. ಖಚಿತವಿಲ್ಲದಿದ್ದರೆ ಬಿಟ್ಟುಬಿಡಿ.",resultTitle:"ನಿಮ್ಮ ಹುಡುಕಾಟದ ಫಲಿತಾಂಶ",resultIntro:"ಇವು ಆರಂಭಿಕ ಆಯ್ಕೆಗಳು ಮಾತ್ರ. ಅಧಿಕೃತ ಮೂಲದಲ್ಲಿ ವಿವರಗಳನ್ನು ದೃಢಪಡಿಸಿ.",noResults:"ಈ ವರ್ಗದಲ್ಲಿ ದಾಖಲೆಗಳಿಲ್ಲ. ಎಲ್ಲ ವರ್ಗಗಳನ್ನು ನೋಡಿ.",createAccount:"ಖಾತೆ ತೆರೆಯಿರಿ",welcomeBack:"ಮರಳಿ ಸ್ವಾಗತ",name:"ಹೆಸರು",email:"ಇಮೇಲ್ ವಿಳಾಸ",password:"ಪಾಸ್‌ವರ್ಡ್",confirmPassword:"ಪಾಸ್‌ವರ್ಡ್ ದೃಢಪಡಿಸಿ",register:"ಖಾತೆ ತೆರೆಯಿರಿ",loginAction:"ಲಾಗಿನ್",forgotPassword:"ಪಾಸ್‌ವರ್ಡ್ ಮರೆತಿರಾ?",resetPassword:"ಮರುಹೊಂದಿಸುವ ಕೊಂಡಿ ಕಳುಹಿಸಿ",haveAccount:"ಈಗಾಗಲೇ ಖಾತೆ ಇದೆಯೇ?",noAccount:"BenefitBridgeಗೆ ಹೊಸಬರೇ?",logOut:"ಲಾಗ್‌ಔಟ್",dashboard:"ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",savedSchemes:"ಉಳಿಸಿದ ಯೋಜನೆಗಳು",tracker:"ಅರ್ಜಿ ಟ್ರ್ಯಾಕರ್",notifications:"ಅಧಿಸೂಚನೆಗಳು",completeProfile:"ಪ್ರೊಫೈಲ್ ಪೂರ್ಣಗೊಳಿಸಿ",profileCompletion:"ಪ್ರೊಫೈಲ್ ಪೂರ್ಣತೆ",recentMatches:"ಇತ್ತೀಚಿನ ಫಲಿತಾಂಶ",noSaved:"ಉಳಿಸಿದ ಯೋಜನೆಗಳು ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ.",findSchemes:"ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಿ",myApplications:"ನನ್ನ ಅರ್ಜಿ ಟ್ರ್ಯಾಕರ್",status:"ಸ್ಥಿತಿ",applicationDate:"ಅರ್ಜಿ ದಿನಾಂಕ",notes:"ಟಿಪ್ಪಣಿಗಳು",reminder:"ಜ್ಞಾಪನೆ ದಿನಾಂಕ",addToTracker:"ಅರ್ಜಿಯನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ",remove:"ತೆಗೆದುಹಾಕಿ",documentsChecklist:"ದಾಖಲೆ ಪರಿಶೀಲನಾ ಪಟ್ಟಿ",prepared:"ಸಿದ್ಧ",notPrepared:"ಸಿದ್ಧವಿಲ್ಲ",notApplicable:"ಅನ್ವಯಿಸುವುದಿಲ್ಲ",compareTitle:"ಯೋಜನೆಗಳನ್ನು ಹೋಲಿಸಿ",compareEmpty:"ಹೋಲಿಸಲು ಗರಿಷ್ಠ ಮೂರು ಯೋಜನೆಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ.",compareNow:"ಆಯ್ಕೆಗಳನ್ನು ಹೋಲಿಸಿ",clearSelection:"ಆಯ್ಕೆ ತೆರವು",assistantTitle:"ಯೋಜನೆ ಸಹಾಯಕ",assistantDisclaimer:"ಇಲ್ಲಿ ಲಭ್ಯವಿರುವ ಯೋಜನೆ ಮಾಹಿತಿಯ ಆಧಾರದ ಮೇಲೆ ಮಾಹಿತಿ ಮಾತ್ರ. ಇದು ಅಧಿಕೃತ ಸಲಹೆಯಲ್ಲ.",askQuestion:"ಈ ಯೋಜನೆಯ ಬಗ್ಗೆ ಪ್ರಶ್ನೆ ಕೇಳಿ…",send:"ಕಳುಹಿಸಿ",sourceLinks:"ಅಧಿಕೃತ ಕೊಂಡಿಗಳು",verifiedLabel:"ಪರಿಶೀಲನೆ ಸ್ಥಿತಿ",unknown:"ನಿರ್ದಿಷ್ಟಪಡಿಸಿಲ್ಲ",feedbackTitle:"ಪ್ರತಿಕ್ರಿಯೆ ಹಂಚಿಕೊಳ್ಳಿ",feedbackText:"ಏನು ಉಪಯುಕ್ತವಾಗಿತ್ತು ಅಥವಾ ಯಾವ ಮಾಹಿತಿ ಗಮನಿಸಬೇಕು ಎಂದು ತಿಳಿಸಿ.",feedbackCategory:"ಪ್ರತಿಕ್ರಿಯೆಯ ವಿಧ",feedbackMessage:"ನಿಮ್ಮ ಸಂದೇಶ",submitFeedback:"ಪ್ರತಿಕ್ರಿಯೆ ಕಳುಹಿಸಿ",feedbackThanks:"ಧನ್ಯವಾದಗಳು — ನಿಮ್ಮ ಪ್ರತಿಕ್ರಿಯೆ ಈ ಸಾಧನದಲ್ಲಿ ದಾಖಲಿಸಲಾಗಿದೆ.",helpTitle:"ಸಹಾಯ ಮತ್ತು ಪದೇಪದೇ ಕೇಳುವ ಪ್ರಶ್ನೆಗಳು",privacyTitle:"ಗೌಪ್ಯತೆ ಮತ್ತು ಮಾಹಿತಿ",adminTitle:"ಯೋಜನೆ ನಿರ್ವಹಣೆ",adminOnly:"ನಿರ್ವಾಹಕರ ಪ್ರವೇಶ Firebase ನಿರ್ವಾಹಕ ಖಾತೆಗಳಿಗೆ ಮಾತ್ರ.",emptySaved:"ಯೋಜನೆಗಳನ್ನು ಇನ್ನೂ ಉಳಿಸಿಲ್ಲ.",emptyTracker:"ಯಾವ ಅರ್ಜಿಯನ್ನೂ ಟ್ರ್ಯಾಕ್ ಮಾಡುತ್ತಿಲ್ಲ.",saved:"ಉಳಿಸಲಾಗಿದೆ",unsaved:"ಉಳಿಸಿದ ಪಟ್ಟಿಯಿಂದ ತೆಗೆದುಹಾಕಲಾಗಿದೆ.",profileSaved:"ನಿಮ್ಮ ಪ್ರೊಫೈಲ್ ಉಳಿಸಲಾಗಿದೆ.",authDemoNote:"ಡೆಮೊ ಮೋಡ್: ಖಾತೆ ಮಾಹಿತಿ ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಷ್ಟೇ ಇರುತ್ತದೆ. ನಿಜವಾದ ಇಮೇಲ್ ದೃಢೀಕರಣಕ್ಕೆ Firebase ಹೊಂದಿಸಿ.",noSensitiveData:"ಆಧಾರ್, ಬ್ಯಾಂಕ್ ವಿವರ, ಪೋರ್ಟಲ್ ಪಾಸ್‌ವರ್ಡ್ ಅಥವಾ ಸೂಕ್ಷ್ಮ ದಾಖಲೆ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಬೇಡಿ.",browseAll:"ಎಲ್ಲ ಯೋಜನೆಗಳನ್ನು ನೋಡಿ",reminderNote:"ಜ್ಞಾಪನೆಗಳು ನಿಮ್ಮ ಖಾಸಗಿ ಟಿಪ್ಪಣಿಗಳು; ಸರ್ಕಾರಿ ಗಡುವಿನ ಎಚ್ಚರಿಕೆಗಳಲ್ಲ.",allCategoriesOption:"ಎಲ್ಲ ವರ್ಗಗಳು",central:"ಕೇಂದ್ರ / ಭಾರತದೆಲ್ಲೆಡೆ",karnataka:"ಕರ್ನಾಟಕ",verified:"ಪರಿಶೀಲಿಸಲಾಗಿದೆ",demo:"ಡೆಮೊ — ವಿವರ ಪರಿಶೀಲಿಸಿ",ageUnder18:"18ಕ್ಕಿಂತ ಕಡಿಮೆ",age18to25:"18–25",age26to35:"26–35",age36to59:"36–59",age60plus:"60+",educationNone:"ಪ್ರಸ್ತುತ ಓದುತ್ತಿಲ್ಲ",educationSchool:"ಶಾಲೆ",educationDiploma:"ಡಿಪ್ಲೊಮಾ",educationUndergrad:"ಪದವಿ",educationPostgrad:"ಸ್ನಾತಕೋತ್ತರ",educationOther:"ಇತರೆ",incomeUnder1:"₹1 ಲಕ್ಷಕ್ಕಿಂತ ಕಡಿಮೆ",income1to2_5:"₹1–2.5 ಲಕ್ಷ",income2_5to5:"₹2.5–5 ಲಕ್ಷ",income5to8:"₹5–8 ಲಕ್ಷ",incomeOver8:"₹8 ಲಕ್ಷಕ್ಕಿಂತ ಹೆಚ್ಚು",incomeUnknown:"ಹೇಳಲು ಇಚ್ಛೆಯಿಲ್ಲ / ಖಚಿತವಿಲ್ಲ",occupationStudent:"ವಿದ್ಯಾರ್ಥಿ",occupationFarmer:"ರೈತ / ಕೃಷಿ ಕಾರ್ಮಿಕ",occupationEmployed:"ಉದ್ಯೋಗಿ",occupationSelfEmployed:"ಸ್ವಯಂ ಉದ್ಯೋಗಿ / ವ್ಯವಹಾರ",occupationJobSeeker:"ಉದ್ಯೋಗ ಹುಡುಕುವವರು",occupationHomemaker:"ಗೃಹಿಣಿ / ಗೃಹಸ್ಥ",occupationOther:"ಇತರೆ",applicationStatuses:["ಉಳಿಸಲಾಗಿದೆ","ದಾಖಲೆ ಸಿದ್ಧತೆ","ಅರ್ಜಿ ಸಲ್ಲಿಸಲು ಸಿದ್ಧ","ಅರ್ಜಿ ಸಲ್ಲಿಸಲಾಗಿದೆ","ಅನುಮೋದನೆ","ಅನುಮೋದನೆಯಾಗಿಲ್ಲ","ಮುಚ್ಚಲಾಗಿದೆ"],languageName:"ಕನ್ನಡ"
  },
  hi: {
    announcement:"स्वतंत्र खोज मंच · सरकारी वेबसाइट नहीं",navHome:"होम",navFind:"योजनाएँ खोजें",navScholarships:"छात्रवृत्तियाँ",navCategories:"श्रेणियाँ",navAbout:"हमारे बारे में",login:"लॉग इन",signUp:"साइन अप",
    heroEyebrow:"सार्वजनिक सहायता तक एक स्पष्ट राह",heroTitle:"सही सहायता<br><span>सब कुछ बदल सकती है।</span>",heroText:"छात्रवृत्तियाँ और सरकारी योजनाएँ एक ही जगह देखें। जानें कि आपके लिए क्या उपयुक्त हो सकता है, क्या तैयार करना है और अगला कदम कहाँ है।",checkEligibility:"मेरी पात्रता जाँचें",exploreSchemes:"योजनाएँ देखें",heroTrust:"गोपनीयता का ध्यान",heroTrustTwo:"नियंत्रण आपके हाथ में",heroTrustThree:"आधिकारिक स्रोतों के लिंक",
    trustStatement:"सहायता खोजने का अधिक भरोसेमंद तरीका",trustOne:"एक प्रोफ़ाइल, उपयोगी विकल्प",trustTwo:"स्पष्ट कारण, कोई वादा नहीं",trustThree:"आधिकारिक पोर्टल पर आवेदन करें",
    categoryEyebrow:"हर पड़ाव पर सहायता",categoryTitle:"अपनी शुरुआत का रास्ता खोजें।",categoryText:"उन क्षेत्रों को देखें जहाँ सार्वजनिक कार्यक्रम मदद कर सकते हैं।",allCategories:"सभी श्रेणियाँ",featuredEyebrow:"शुरुआत के लिए एक अच्छी जगह",featuredTitle:"कुछ विकल्पों को देखें।",featuredText:"हर सूची आधिकारिक स्रोत से जोड़ती है। नवीनतम जानकारी वहाँ जाँचें।",browseDirectory:"सभी योजनाएँ देखें",
    howEyebrow:"कम खोजें। अधिक स्पष्टता पाएँ।",howTitle:"सहायता ढूँढ़ना आसान होना चाहिए।",howText:"सार्वजनिक योजनाएँ समझना कठिन हो सकता है। BenefitBridge उपयोगी शुरुआती जानकारी एक जगह लाता है और आधिकारिक स्रोतों से जुड़ने में मदद करता है।",stepOneTitle:"अपने बारे में थोड़ा बताएँ",stepOneText:"उपयुक्त अवसर खोजने के लिए ज़रूरी जानकारी ही साझा करें।",stepTwoTitle:"संभावित मेल देखें",stepTwoText:"जानें क्या उपयुक्त है, क्या अनिश्चित है और क्यों।",stepThreeTitle:"अगला कदम उठाएँ",stepThreeText:"सूची के साथ तैयारी करें और आधिकारिक स्रोत देखें।",getStarted:"शुरू करें",quote:"शुरुआत करने के लिए योजना का नाम जानना ज़रूरी नहीं।",quoteCredit:"BENEFITBRIDGE का तरीका",
    faqEyebrow:"जानना उपयोगी है",faqTitle:"कुछ सवालों के<br>सीधे जवाब।",faqText:"सहायता खोजने के लिए सही जानकारी ज़रूरी है। BenefitBridge के बारे में जानें।",moreHelp:"और सहायता व संपर्क",faqQ1:"क्या BenefitBridge सरकारी वेबसाइट है?",faqA1:"नहीं। BenefitBridge एक स्वतंत्र खोज मंच है। यह किसी सरकारी विभाग का प्रतिनिधित्व नहीं करता। जानकारी की पुष्टि और आवेदन के लिए हमेशा आधिकारिक पोर्टल का उपयोग करें।",faqQ2:"संभावित मेल का मतलब है कि मैं पात्र हूँ?",faqA2:"नहीं। यह केवल शुरुआत है, मंज़ूरी या गारंटी नहीं। नियम बदल सकते हैं और अंतिम निर्णय संबंधित अधिकारी लेते हैं।",faqQ3:"मुझे कौन सी जानकारी साझा करनी होगी?",faqA3:"बिना खाते के भी देख सकते हैं। वैयक्तिक खोज के लिए उम्र का दायरा, राज्य, शिक्षा और आय की सीमा उपयोगी हो सकती है। हम आधार, बैंक जानकारी, पोर्टल पासवर्ड या संवेदनशील दस्तावेज़ नहीं माँगते।",faqQ4:"क्या योजना की जानकारी हमेशा नवीनतम होती है?",faqA4:"सरकारी कार्यक्रम और समय-सीमाएँ बदल सकती हैं। अपुष्ट डेमो सूची को नवीनतम न मानें। वर्तमान जानकारी के लिए आधिकारिक स्रोत देखें।",faqQ5:"क्या BenefitBridge से आवेदन कर सकते हैं?",faqA5:"नहीं। आवेदन संबंधित विभाग या आधिकारिक पोर्टल पर जमा होते हैं। BenefitBridge अवसर खोजने, तैयारी और अगले कदम दर्ज करने में मदद करता है।",
    contactEyebrow:"ज़रूरत पड़ने पर हम यहाँ हैं",contactTitle:"सवाल या सुधार?",contactText:"बताएँ कि इस संसाधन को कैसे बेहतर बनाया जाए।",contactCta:"प्रतिक्रिया भेजें",directoryEyebrow:"शुरू करने के लिए सोच-समझकर चुनी जगह",directoryTitle:"अपने अनुकूल योजना खोजें।",directoryText:"निर्देशिका खोजें, श्रेणी के अनुसार देखें और आधिकारिक स्रोत से जानकारी की पुष्टि करें।",listings:"सूचियाँ",directoryLabel:"केंद्र और कर्नाटक पर केंद्रित",directoryStatus:"सभी डेमो रिकॉर्ड की पुष्टि ज़रूरी",searchPlaceholder:"योजना, विभाग या शब्द खोजें",filters:"फ़िल्टर",refine:"खोज को सीमित करें",clearAll:"सब हटाएँ",category:"श्रेणी",state:"राज्य",incomeLimit:"आय जानकारी",education:"शिक्षा",age:"आयु शर्त",dataStatus:"जानकारी की स्थिति",filterNote:"इस प्रोटोटाइप की योजनाएँ डेमो के रूप में चिह्नित हैं। आधिकारिक पोर्टल पर जाँचें।",sortBy:"क्रम",emptyTitle:"अभी यहाँ कुछ नहीं है।",emptyText:"दूसरी खोज आज़माएँ या फ़िल्टर हटाएँ।",clearFilters:"फ़िल्टर हटाएँ",
    footerPitch:"आपके जीवन के अनुकूल सार्वजनिक सहायता खोजने की एक अच्छी शुरुआत।",footerExplore:"खोजें",footerInfo:"जानकारी",help:"सहायता और FAQ",privacy:"गोपनीयता और डेटा",feedback:"प्रतिक्रिया",disclaimerHeading:"सटीकता के बारे में",footerDisclaimer:"BenefitBridge स्वतंत्र है और किसी सरकार से संबद्ध नहीं है। पात्रता की गारंटी नहीं। आवेदन से पहले आधिकारिक स्रोत से पुष्टि करें।",footerRights:"आपका अगला कदम खोजने में मदद के लिए बनाया गया।",independentPlatform:"स्वतंत्र मंच",
    potential:"संभावित मेल",needsVerification:"पुष्टि आवश्यक",doesNotMatch:"मेल नहीं खाता",demoStatus:"डेमो · जानकारी जाँचें",officialSource:"आधिकारिक स्रोत",department:"विभाग",benefits:"लाभ",eligibility:"पात्रता",documents:"दस्तावेज़",applicationSteps:"आवेदन के चरण",deadlines:"समय-सीमा",unknownNotPublished:"डेमो रिकॉर्ड में नहीं दिया गया। आधिकारिक स्रोत देखें।",saveScheme:"योजना सहेजें",removeScheme:"सहेजी सूची से हटाएँ",compare:"तुलना करें",askAssistant:"सहायक से पूछें",checkThis:"मेरी प्रोफ़ाइल जाँचें",backToSchemes:"योजनाओं पर लौटें",demoAuth:"स्थानीय डेमो खाता",profile:"मेरी प्रोफ़ाइल",stateLabel:"राज्य / केंद्र शासित प्रदेश",district:"ज़िला",ageRange:"आयु सीमा",educationLevel:"शिक्षा स्तर",course:"पाठ्यक्रम / क्षेत्र",marks:"अंक / ग्रेड (वैकल्पिक)",institution:"संस्थान (वैकल्पिक)",income:"वार्षिक पारिवारिक आय सीमा",occupation:"पेशा / आजीविका",choose:"विकल्प चुनें",saveProfile:"प्रोफ़ाइल सहेजें",saveChanges:"बदलाव सहेजें",saving:"सहेज रहे हैं…",next:"जारी रखें",back:"पीछे",seeResults:"संभावित मेल देखें",step:"चरण",of:"में से",pickCategories:"आप किन क्षेत्रों को देखना चाहते हैं?",pickCategoryHint:"एक या अधिक चुनें, या सभी देखें।",tellAboutYou:"आपकी स्थिति के बारे में थोड़ा बताएँ",privacyHint:"जवाबों का उपयोग संभावित मेल खोजने के लिए है। अनिश्चित हों तो छोड़ दें।",resultTitle:"आपके खोज परिणाम",resultIntro:"ये शुरुआत के विकल्प हैं, पात्रता का निर्णय नहीं। आधिकारिक स्रोत से पुष्टि करें।",noResults:"इस श्रेणी में रिकॉर्ड नहीं हैं। सभी श्रेणियाँ देखें।",createAccount:"खाता बनाएँ",welcomeBack:"वापस स्वागत है",name:"नाम",email:"ईमेल पता",password:"पासवर्ड",confirmPassword:"पासवर्ड की पुष्टि",register:"खाता बनाएँ",loginAction:"लॉग इन",forgotPassword:"पासवर्ड भूल गए?",resetPassword:"रीसेट लिंक भेजें",haveAccount:"पहले से खाता है?",noAccount:"BenefitBridge पर नए हैं?",logOut:"लॉग आउट",dashboard:"डैशबोर्ड",savedSchemes:"सहेजी योजनाएँ",tracker:"आवेदन ट्रैकर",notifications:"सूचनाएँ",completeProfile:"प्रोफ़ाइल पूरी करें",profileCompletion:"प्रोफ़ाइल पूर्णता",recentMatches:"हाल के परिणाम",noSaved:"आपकी सहेजी योजनाएँ यहाँ दिखेंगी।",findSchemes:"योजनाएँ खोजें",myApplications:"मेरा आवेदन ट्रैकर",status:"स्थिति",applicationDate:"आवेदन की तारीख",notes:"नोट्स",reminder:"रिमाइंडर तारीख",addToTracker:"आवेदन ट्रैक करें",remove:"हटाएँ",documentsChecklist:"दस्तावेज़ सूची",prepared:"तैयार",notPrepared:"तैयार नहीं",notApplicable:"लागू नहीं",compareTitle:"योजनाओं की तुलना",compareEmpty:"तुलना के लिए तीन तक योजनाएँ चुनें।",compareNow:"चयनित की तुलना",clearSelection:"चयन हटाएँ",assistantTitle:"योजना सहायक",assistantDisclaimer:"यहाँ उपलब्ध योजना जानकारी पर आधारित सहायता मात्र। आधिकारिक सलाह नहीं।",askQuestion:"इस योजना के बारे में पूछें…",send:"भेजें",sourceLinks:"आधिकारिक लिंक",verifiedLabel:"पुष्टि की स्थिति",unknown:"निर्दिष्ट नहीं",feedbackTitle:"प्रतिक्रिया दें",feedbackText:"बताएँ क्या उपयोगी था या किस जानकारी पर ध्यान देना चाहिए।",feedbackCategory:"प्रतिक्रिया का प्रकार",feedbackMessage:"आपका संदेश",submitFeedback:"प्रतिक्रिया भेजें",feedbackThanks:"धन्यवाद — आपकी प्रतिक्रिया इस डिवाइस पर दर्ज हुई।",helpTitle:"सहायता और सामान्य प्रश्न",privacyTitle:"गोपनीयता और डेटा",adminTitle:"योजना प्रबंधन",adminOnly:"व्यवस्थापक पहुँच केवल सत्यापित Firebase व्यवस्थापक खातों तक सीमित है।",emptySaved:"अभी कोई योजना सहेजी नहीं गई।",emptyTracker:"कोई आवेदन ट्रैक नहीं किया जा रहा।",saved:"सहेजा गया",unsaved:"सहेजी सूची से हटा दिया गया।",profileSaved:"आपकी प्रोफ़ाइल सहेजी गई।",authDemoNote:"डेमो मोड: खाते का डेटा केवल इस ब्राउज़र में रहता है। ईमेल प्रमाणीकरण के लिए Firebase सेट करें।",noSensitiveData:"आधार, बैंक जानकारी, पोर्टल पासवर्ड या संवेदनशील दस्तावेज़ संख्या न डालें।",browseAll:"सभी योजनाएँ देखें",reminderNote:"रिमाइंडर निजी नोट हैं, सरकारी समय-सीमा अलर्ट नहीं।",allCategoriesOption:"सभी श्रेणियाँ",central:"केंद्र / पूरे भारत में",karnataka:"कर्नाटक",verified:"सत्यापित",demo:"डेमो — जानकारी जाँचें",ageUnder18:"18 से कम",age18to25:"18–25",age26to35:"26–35",age36to59:"36–59",age60plus:"60+",educationNone:"अभी पढ़ाई नहीं कर रहे",educationSchool:"स्कूल",educationDiploma:"डिप्लोमा",educationUndergrad:"स्नातक",educationPostgrad:"स्नातकोत्तर",educationOther:"अन्य",incomeUnder1:"₹1 लाख से कम",income1to2_5:"₹1–2.5 लाख",income2_5to5:"₹2.5–5 लाख",income5to8:"₹5–8 लाख",incomeOver8:"₹8 लाख से अधिक",incomeUnknown:"नहीं बताना चाहते / अनिश्चित",occupationStudent:"विद्यार्थी",occupationFarmer:"किसान / कृषि मज़दूर",occupationEmployed:"नौकरीपेशा",occupationSelfEmployed:"स्वरोज़गार / व्यवसाय",occupationJobSeeker:"नौकरी खोज रहे हैं",occupationHomemaker:"गृहकार्य",occupationOther:"अन्य",applicationStatuses:["सहेजा","दस्तावेज़ तैयार हो रहे","आवेदन के लिए तैयार","आवेदन किया","स्वीकृत","स्वीकृत नहीं","बंद"],languageName:"हिन्दी"
  }
};

const state = {
  lang: localStorage.getItem("bb.language") || "en",
  schemes: [...demoSchemes],
  user: null,
  profile: {},
  saved: [],
  tracker: [],
  results: [],
  admin: false,
  feedback: [],
  firebase: null,
  modalReturnHash: "",
  compareSelection: [],
  directoryPage: 1,
  checklists: {},
  resultCategory: "",
  resultSort: "relevance"
};
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const t = key => translations[state.lang]?.[key] ?? translations.en[key] ?? key;
const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[char]));
const localKey = suffix => `bb.${state.user?.uid || "guest"}.${suffix}`;
const getLocal = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
const saveLocal = (key, value) => localStorage.setItem(key, JSON.stringify(value));
const schemeById = id => state.schemes.find(scheme => scheme.id === id);
const isFirebaseConfigured = () => Boolean(firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.appId);
const categoryLabel = id => categoryName(id, state.lang);
const stateNames = ["Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Goa","Gujarat","Haryana","Himachal Pradesh","Jharkhand","Karnataka","Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh","Uttarakhand","West Bengal","Other / Union Territory"];
const profileSelects = {
  ageRange:[["under18","ageUnder18"],["18-25","age18to25"],["26-35","age26to35"],["36-59","age36to59"],["60+","age60plus"]],
  education:[["none","educationNone"],["school","educationSchool"],["diploma","educationDiploma"],["undergraduate","educationUndergrad"],["postgraduate","educationPostgrad"],["other","educationOther"]],
  income:[["lt1","incomeUnder1"],["1-2.5","income1to2_5"],["2.5-5","income2_5to5"],["5-8","income5to8"],["gt8","incomeOver8"],["unknown","incomeUnknown"]],
  occupation:[["student","occupationStudent"],["farmer","occupationFarmer"],["employed","occupationEmployed"],["self-employed","occupationSelfEmployed"],["job-seeker","occupationJobSeeker"],["homemaker","occupationHomemaker"],["other","occupationOther"]]
};
const choiceOptions = (items, value) => `<option value="">${escapeHTML(t("choose"))}</option>${items.map(([key,label]) => `<option value="${escapeHTML(key)}" ${value === key ? "selected" : ""}>${escapeHTML(t(label))}</option>`).join("")}`;
const stateOptions = value => `<option value="">${escapeHTML(t("choose"))}</option>${stateNames.map(item => `<option value="${escapeHTML(item)}" ${value === item ? "selected" : ""}>${escapeHTML(item)}</option>`).join("")}`;

function toast(message, error = false) {
  const node = document.createElement("div");
  node.className = `toast${error ? " error" : ""}`;
  node.textContent = message;
  $("#toast-region").append(node);
  setTimeout(() => node.remove(), 3900);
}

function applyLanguage() {
  document.documentElement.lang = state.lang;
  $$("[data-i18n]").forEach(node => {
    const key = node.dataset.i18n;
    if (translations[state.lang]?.[key] !== undefined) node.innerHTML = t(key);
  });
  $$("[data-i18n-placeholder]").forEach(node => node.placeholder = t(node.dataset.i18nPlaceholder));
  $("#language-select").value = state.lang;
  renderCategories();
  renderFeatured();
  renderDirectory();
  if (location.hash.startsWith("#scheme/")) renderDetail(location.hash.slice("#scheme/".length));
  if (location.hash === "#dashboard") renderDashboard();
  if (location.hash === "#saved") renderSaved();
  if (location.hash === "#compare") renderCompare();
  if (location.hash === "#privacy") renderPrivacy();
  if (location.hash === "#help") renderHelp();
}

function renderCategories() {
  const descriptions = {
    kn:["ವಿದ್ಯಾರ್ಥಿವೇತನ, ಶುಲ್ಕ ನೆರವು ಮತ್ತು ಕಲಿಕಾ ಅವಕಾಶಗಳು","ರೈತರು ಮತ್ತು ಕೃಷಿ ಜೀವನೋಪಾಯಕ್ಕೆ ಬೆಂಬಲ","ಕೌಶಲ್ಯ, ಉದ್ಯೋಗ ಮತ್ತು ಜೀವನೋಪಾಯ ಮಾರ್ಗಗಳು","ವ್ಯವಹಾರ ಆರಂಭಿಸಲು ಅಥವಾ ಬೆಳೆಸಲು ಬೆಂಬಲ","ವಸತಿ ಮತ್ತು ಮನೆಯ ಅಗತ್ಯಗಳ ನೆರವು","ಸಾಮಾಜಿಕ ಭದ್ರತೆ ಮತ್ತು ಸಮುದಾಯ ಬೆಂಬಲ","ಪ್ರವೇಶಸಾಧ್ಯತೆ, ನೆರವು ಮತ್ತು ಒಳಗೊಳ್ಳುವಿಕೆ","ಆರೋಗ್ಯ ರಕ್ಷಣೆ ಮತ್ತು ಕುಟುಂಬ ನೆರವು"],
    hi:["छात्रवृत्ति, शुल्क सहायता और सीखने के अवसर","किसानों और कृषि आजीविका के लिए सहायता","कौशल, नौकरी और आजीविका के रास्ते","व्यवसाय शुरू करने या बढ़ाने में सहायता","आवास और घरेलू ज़रूरतों के लिए सहायता","सामाजिक सुरक्षा और सामुदायिक सहायता","सुगम्यता, सहायता और समावेशन","स्वास्थ्य सुरक्षा और परिवार सहायता"]
  };
  $("#category-grid").innerHTML = categories.map(category => `
    <button class="category-card ${category.color}" data-action="category" data-category="${category.id}" aria-label="${escapeHTML(categoryLabel(category.id))}">
      <span class="category-icon" aria-hidden="true">${category.icon}</span>
      <span><strong>${escapeHTML(categoryLabel(category.id))}</strong><small>${escapeHTML(descriptions[state.lang]?.[categories.indexOf(category)] || category.description)}</small></span><span class="category-arrow" aria-hidden="true">↗</span>
    </button>`).join("");
  const select = $("#filter-category");
  if (select) {
    const current = select.value;
    select.innerHTML = `<option value="">${escapeHTML(t("allCategoriesOption"))}</option>` + categories.map(category => `<option value="${category.id}">${escapeHTML(categoryLabel(category.id))}</option>`).join("");
    select.value = current;
  }
}

function renderFeatured() {
  const featuredIds = ["nsp", "pm-kisan", "pmay-u"];
  $("#featured-grid").innerHTML = featuredIds.map(id => {
    const scheme = schemeById(id);
    if (!scheme) return "";
    return `<article class="featured-card"><div class="featured-card-top"><span>${escapeHTML(categoryLabel(scheme.category))}</span><span>${escapeHTML(t("demoStatus"))}</span></div><h3>${escapeHTML(scheme.name)}</h3><p>${escapeHTML(t("unknownNotPublished"))}</p><div class="featured-card-foot"><a href="#scheme/${scheme.id}">${escapeHTML(t("officialSource"))} <span aria-hidden="true">↗</span></a><span>${scheme.states === "Karnataka" ? "Karnataka" : "Central"}</span></div></article>`;
  }).join("");
}

function readFilters() {
  const search = ($("#scheme-search")?.value || "").trim().toLowerCase();
  const category = $("#filter-category")?.value || "";
  const region = $("#filter-state")?.value || "";
  const income = $("#filter-income")?.value || "";
  const education = $("#filter-education")?.value || "";
  const age = $("#filter-age")?.value || "";
  const status = $("#filter-status")?.value || "";
  let list = state.schemes.filter(scheme => {
    const haystack = `${scheme.name} ${scheme.department} ${scheme.summary} ${categoryLabel(scheme.category)}`.toLowerCase();
    return (!search || haystack.includes(search)) &&
      (!category || scheme.category === category) &&
      (!region || scheme.states === region || (region === "Central" && scheme.states === "Central")) &&
      (!income || (income === "unknown" ? !scheme.eligibility?.incomeCondition : Boolean(scheme.eligibility?.incomeCondition))) &&
      (!education || (education === "relevant" ? scheme.category === "education" : scheme.category !== "education")) &&
      (!age || (age === "unknown" ? !scheme.eligibility?.ageCondition : Boolean(scheme.eligibility?.ageCondition))) &&
      (!status || scheme.dataStatus === status);
  });
  const sort = $("#sort-select")?.value || "relevance";
  if (sort === "name") list.sort((a,b) => a.name.localeCompare(b.name));
  if (sort === "category") list.sort((a,b) => categoryLabel(a.category).localeCompare(categoryLabel(b.category)));
  return list;
}

function schemeCard(scheme, options = {}) {
  const saved = state.saved.includes(scheme.id);
  const selected = state.compareSelection.includes(scheme.id);
  return `<article class="scheme-card">
    <div class="scheme-card-top"><span class="scheme-category">${escapeHTML(categoryLabel(scheme.category))}</span><span class="${scheme.dataStatus === "verified" ? "verified-pill" : "demo-pill"}">${escapeHTML(scheme.dataStatus === "verified" ? t("verified") : t("demo"))}</span></div>
    <h3>${escapeHTML(scheme.name)}</h3><p>${escapeHTML(scheme.summary || t("unknownNotPublished"))}</p>
    <div class="scheme-card-bottom"><span class="scheme-source">${escapeHTML(scheme.department || t("unknown"))}</span><div class="scheme-actions">
      <button data-action="save-scheme" data-id="${escapeHTML(scheme.id)}" aria-label="${saved ? t("removeScheme") : t("saveScheme")}">${saved ? "♥" : "♡"}</button>
      <button data-action="compare-scheme" data-id="${escapeHTML(scheme.id)}" aria-pressed="${selected}" aria-label="${t("compare")}">${selected ? "✓" : "⇄"}</button>
      <button data-action="detail" data-id="${escapeHTML(scheme.id)}">${escapeHTML(t("officialSource"))} ↗</button>
    </div></div></article>`;
}

function renderDirectory() {
  if (!$("#scheme-grid")) return;
  const list = readFilters();
  $("#results-count").textContent = `${list.length} ${t("listings")}`;
  const pageSize = 8;
  const pageCount = Math.max(1, Math.ceil(list.length / pageSize));
  state.directoryPage = Math.min(state.directoryPage, pageCount);
  const start = (state.directoryPage - 1) * pageSize;
  $("#scheme-grid").innerHTML = list.slice(start, start + pageSize).map(scheme => schemeCard(scheme)).join("");
  $("#pagination").innerHTML = pageCount > 1 ? `<button class="button button-outline button-small" data-action="directory-page" data-page="${state.directoryPage-1}" ${state.directoryPage===1?"disabled":""}>← ${escapeHTML(t("back"))}</button><span>${state.directoryPage} / ${pageCount}</span><button class="button button-outline button-small" data-action="directory-page" data-page="${state.directoryPage+1}" ${state.directoryPage===pageCount?"disabled":""}>${escapeHTML(t("next"))} →</button>` : "";
  $("#empty-results").classList.toggle("hidden", list.length > 0);
  $("#scheme-grid").classList.toggle("hidden", list.length === 0);
}

function setRoute(hash = location.hash || "#home") {
  const route = hash.replace(/^#/, "").split("?")[0] || "home";
  const anchorRoutes = ["about","categories","faqs","help"];
  const viewId = route.startsWith("scheme/") ? "detail-view" : anchorRoutes.includes(route) ? "home-view" : `${route}-view`;
  $$(".view").forEach(view => view.classList.toggle("hidden", view.id !== viewId));
  if (!$("#" + viewId)) $("#home-view").classList.remove("hidden");
  const navRoute = route === "scheme" || route.startsWith("scheme/") ? "schemes" : route;
  $$(".main-nav a").forEach(link => link.classList.toggle("active", link.dataset.nav === navRoute));
  $(".main-nav").classList.remove("open");
  $(".mobile-menu").setAttribute("aria-expanded", "false");
  if (route === "schemes") {
    const params = new URLSearchParams(location.hash.split("?")[1] || "");
    if (params.get("category") === "scholarships") $("#filter-category").value = "education";
    if (categories.some(category => category.id === params.get("category"))) $("#filter-category").value = params.get("category");
    renderDirectory();
  }
  if (route === "dashboard") renderDashboard();
  if (route === "saved") renderSaved();
  if (route === "compare") renderCompare();
  if (route === "privacy") renderPrivacy();
  if (route === "help") renderHelp();
  if (route === "admin") renderAdmin();
  if (route.startsWith("scheme/")) renderDetail(route.slice(7));
  if (anchorRoutes.includes(route)) {
    setTimeout(() => document.getElementById(route)?.scrollIntoView({ behavior:"smooth",block:"start" }), 0);
  } else window.scrollTo({ top: 0, behavior: "smooth" });
}

function profileCompletion(profile = state.profile) {
  const fields = ["state", "district", "ageRange", "education", "income", "occupation"];
  return Math.round(fields.filter(key => profile[key]).length / fields.length * 100);
}

function updateHeader() {
  const old = $("#dashboard-link");
  if (old) old.remove();
  const oldLogout = $("#logout-link");
  if (oldLogout) oldLogout.remove();
  const signup = $(".signup-button");
  const login = $(".login-button");
  if (state.user) {
    signup.classList.add("hidden");
    login.classList.add("hidden");
    const dashboard = document.createElement("button");
    dashboard.id = "dashboard-link";
    dashboard.className = "button button-small button-primary";
    dashboard.dataset.action = "dashboard";
    dashboard.textContent = t("dashboard");
    $(".header-actions").append(dashboard);
    const logout = document.createElement("button");
    logout.id = "logout-link";
    logout.className = "button button-quiet";
    logout.dataset.action = "logout";
    logout.textContent = t("logOut");
    $(".header-actions").append(logout);
  } else {
    signup.classList.remove("hidden");
    login.classList.remove("hidden");
    login.textContent = t("login");
    login.dataset.action = "login";
  }
}

function renderDashboard() {
  const view = $("#dashboard-view");
  if (!state.user) {
    view.innerHTML = `<div class="page-content"><div class="page-title-row"><div><div class="eyebrow"><span class="eyebrow-line"></span>${escapeHTML(t("dashboard"))}</div><h1>${escapeHTML(t("welcomeBack"))}</h1><p>${escapeHTML(t("authDemoNote"))}</p></div><button class="button button-primary" data-action="login">${escapeHTML(t("login"))}</button></div></div>`;
    return;
  }
  const percent = profileCompletion();
  const savedSchemes = state.saved.map(schemeById).filter(Boolean);
  const recent = state.results.slice(0,3);
  const notifications = [];
  if (percent < 100) notifications.push(t("completeProfile"));
  state.tracker.filter(item => item.reminder && item.reminder >= new Date().toISOString().slice(0,10)).forEach(item => notifications.push(`${schemeById(item.schemeId)?.name || item.schemeId}: ${t("reminder")} ${item.reminder}`));
  view.innerHTML = `<div class="page-content"><div class="page-title-row"><div><div class="eyebrow"><span class="eyebrow-line"></span>${escapeHTML(t("dashboard"))}</div><h1>${escapeHTML(t("welcomeBack"))}, ${escapeHTML(state.user.displayName || state.profile.name || "")}</h1><p>${escapeHTML(t("authDemoNote"))}</p></div><button class="button button-primary" data-action="eligibility">${escapeHTML(t("checkEligibility"))} →</button></div>
    <div class="dashboard-grid">
      <article class="dashboard-card"><h2>${escapeHTML(t("profileCompletion"))}</h2><div class="metric">${percent}%</div><div class="completion-bar"><span style="width:${percent}%"></span></div><p>${percent === 100 ? escapeHTML(t("profileSaved")) : escapeHTML(t("privacyHint"))}</p><div class="dashboard-actions"><button class="button button-outline" data-action="profile">${escapeHTML(t("profile"))}</button></div></article>
      <article class="dashboard-card"><h2>${escapeHTML(t("savedSchemes"))}</h2><div class="metric">${savedSchemes.length}</div><p>${escapeHTML(t("noSaved"))}</p><div class="dashboard-actions"><a class="button button-outline" href="#saved">${escapeHTML(t("savedSchemes"))}</a></div></article>
      <article class="dashboard-card"><h2>${escapeHTML(t("tracker"))}</h2><div class="metric">${state.tracker.length}</div><p>${escapeHTML(t("reminderNote"))}</p><div class="dashboard-actions"><a class="button button-outline" href="#saved">${escapeHTML(t("myApplications"))}</a></div></article>
      <article class="dashboard-card dashboard-card-wide"><h2>${escapeHTML(t("recentMatches"))}</h2>${recent.length ? `<div class="dashboard-list">${recent.map(result => `<div class="dashboard-list-item"><span>${escapeHTML(result.scheme.name)} · ${escapeHTML(t(result.statusKey))}</span><a href="#scheme/${encodeURIComponent(result.scheme.id)}">${escapeHTML(t("officialSource"))} ↗</a></div>`).join("")}</div>` : `<p>${escapeHTML(t("resultIntro"))}</p><div class="dashboard-actions"><button class="button button-outline" data-action="eligibility">${escapeHTML(t("checkEligibility"))}</button></div>`}</article>
      <article class="dashboard-card"><h2>${escapeHTML(t("notifications"))}</h2>${notifications.length ? notifications.map(item => `<p>• ${escapeHTML(item)}</p>`).join("") : `<p>${escapeHTML(t("reminderNote"))}</p>`}<p class="notice-small">${escapeHTML(t("reminderNote"))}</p></article>
    </div></div>`;
}

function renderSaved() {
  const view = $("#saved-view");
  if (!state.user) {
    view.innerHTML = `<div class="page-content"><div class="page-title-row"><div><div class="eyebrow"><span class="eyebrow-line"></span>${escapeHTML(t("savedSchemes"))}</div><h1>${escapeHTML(t("savedSchemes"))}</h1><p>${escapeHTML(t("authDemoNote"))}</p></div><button class="button button-primary" data-action="login">${escapeHTML(t("login"))}</button></div></div>`;
    return;
  }
  const saved = state.saved.map(schemeById).filter(Boolean);
  const trackerMarkup = state.tracker.length ? state.tracker.map(item => trackerRow(item)).join("") : `<div class="saved-empty">${escapeHTML(t("emptyTracker"))}</div>`;
  view.innerHTML = `<div class="page-content"><div class="page-title-row"><div><div class="eyebrow"><span class="eyebrow-line"></span>${escapeHTML(t("savedSchemes"))}</div><h1>${escapeHTML(t("savedSchemes"))}</h1><p>${escapeHTML(t("reminderNote"))}</p></div><div class="dashboard-actions"><a class="button button-outline" href="#compare">${escapeHTML(t("compareTitle"))}</a><a class="button button-primary" href="#schemes">${escapeHTML(t("findSchemes"))}</a></div></div>
  ${saved.length ? `<div class="scheme-grid">${saved.map(scheme => schemeCard(scheme)).join("")}</div>` : `<div class="saved-empty">${escapeHTML(t("emptySaved"))}<p><a class="text-link" href="#schemes">${escapeHTML(t("browseAll"))} ↗</a></p></div>`}
  <div class="dashboard-card" style="margin-top:24px"><h2>${escapeHTML(t("myApplications"))}</h2><p>${escapeHTML(t("reminderNote"))}</p><div class="tracker-row"><strong>${escapeHTML(t("schemeName") || "Scheme")}</strong><strong>${escapeHTML(t("status"))}</strong><strong>${escapeHTML(t("reminder"))}</strong><strong>${escapeHTML(t("remove"))}</strong></div>${trackerMarkup}</div></div>`;
}

function trackerRow(item) {
  const statusOptions = (t("applicationStatuses") || translations.en.applicationStatuses).map((label, index) => `<option value="${["Saved","Preparing Documents","Ready to Apply","Applied","Approved","Not Approved","Closed"][index]}" ${item.status === ["Saved","Preparing Documents","Ready to Apply","Applied","Approved","Not Approved","Closed"][index] ? "selected" : ""}>${escapeHTML(label)}</option>`).join("");
  return `<div class="tracker-row" data-tracker-id="${escapeHTML(item.id)}"><strong>${escapeHTML(schemeById(item.schemeId)?.name || item.schemeId)}</strong><select data-tracker-field="status" aria-label="${escapeHTML(t("status"))}">${statusOptions}</select><input data-tracker-field="reminder" type="date" value="${escapeHTML(item.reminder || "")}" aria-label="${escapeHTML(t("reminder"))}"><button data-action="remove-tracker" data-id="${escapeHTML(item.id)}">${escapeHTML(t("remove"))}</button><input data-tracker-field="date" type="date" value="${escapeHTML(item.date || "")}" aria-label="${escapeHTML(t("applicationDate"))}"><input data-tracker-field="notes" type="text" value="${escapeHTML(item.notes || "")}" placeholder="${escapeHTML(t("notes"))}" aria-label="${escapeHTML(t("notes"))}"><span></span><span></span></div>`;
}

function renderCompare() {
  const view = $("#compare-view");
  const selected = state.compareSelection.map(schemeById).filter(Boolean).slice(0,3);
  view.innerHTML = `<div class="page-content"><div class="page-title-row"><div><div class="eyebrow"><span class="eyebrow-line"></span>${escapeHTML(t("compareTitle"))}</div><h1>${escapeHTML(t("compareTitle"))}</h1><p>${escapeHTML(t("resultIntro"))}</p></div><a class="button button-outline" href="#schemes">${escapeHTML(t("findSchemes"))}</a></div>${selected.length < 2 ? `<div class="saved-empty">${escapeHTML(t("compareEmpty"))} <a class="text-link" href="#schemes">${escapeHTML(t("findSchemes"))} ↗</a></div>` : `<div style="overflow-x:auto"><table class="compare-table"><thead><tr><th>${escapeHTML(t("compareTitle"))}</th>${selected.map(scheme => `<th>${escapeHTML(scheme.name)}<br><button data-action="compare-scheme" data-id="${escapeHTML(scheme.id)}" class="clear-filters">${escapeHTML(t("remove"))}</button></th>`).join("")}</tr></thead><tbody>${comparisonRow(t("category"), selected.map(s => categoryLabel(s.category)))}${comparisonRow(t("department"), selected.map(s => s.department))}${comparisonRow(t("benefits"), selected.map(s => s.benefits?.join(", ") || t("unknownNotPublished")))}${comparisonRow(t("eligibility"), selected.map(s => s.summary || t("unknownNotPublished")))}${comparisonRow(t("incomeLimit"), selected.map(s => s.eligibility?.incomeCondition || t("unknownNotPublished")))}${comparisonRow(t("state"), selected.map(s => s.states))}${comparisonRow(t("documents"), selected.map(s => s.documents?.join(", ") || t("unknownNotPublished")))}${comparisonRow(t("deadlines"), selected.map(s => s.deadline || t("unknownNotPublished")))}${comparisonRow(t("applicationSteps"), selected.map(s => s.applicationSteps?.join(" → ") || t("unknownNotPublished")))}${comparisonRow(t("verifiedLabel"), selected.map(s => s.dataStatus === "verified" ? t("verified") : t("demoStatus")))}${comparisonRow(t("sourceLinks"), selected.map(s => `<a href="${escapeHTML(s.officialUrl)}" target="_blank" rel="noopener noreferrer">${escapeHTML(t("officialSource"))} ↗</a>`), true)}</tbody></table></div>`}</div>`;
}

function comparisonRow(label, values, allowHtml = false) {
  return `<tr><td>${escapeHTML(label)}</td>${values.map(value => `<td>${allowHtml ? value : escapeHTML(value)}</td>`).join("")}</tr>`;
}

function renderPrivacy() {
  $("#privacy-view").innerHTML = `<div class="page-content privacy-copy"><div class="eyebrow"><span class="eyebrow-line"></span>${escapeHTML(t("privacy"))}</div><h1>${escapeHTML(t("privacyTitle"))}</h1><p>${escapeHTML(t("authDemoNote"))}</p><h2>Data minimisation</h2><p>Personalized discovery uses only the profile details you choose to provide, such as state, district, age range, education, income range and occupation. You may browse the public directory without registering. The prototype does not request Aadhaar numbers, bank account information, government portal passwords or uploads of sensitive documents.</p><h2>Storage and account control</h2><p>In local demo mode, your profile, saved items, tracker and preferences are stored in this browser's local storage. Avoid using a shared device for personal information; use the in-app logout and clear browser data when needed. When Firebase is configured, authenticated records are associated with your account and protected by the included Firestore rules.</p><h2>Purpose and limitations</h2><p>Profile information is used to calculate rule-based discovery suggestions. It is not sold or used to make official decisions. BenefitBridge is an independent platform, not a government service. Review all information on official portals before sharing it with a government department or applying.</p><h2>Contact and feedback</h2><p>Use the feedback form to report corrections or privacy concerns. Do not include sensitive identity, financial or login information in your feedback.</p></div>`;
}

function renderHelp() {
  $("#help-view").innerHTML = `<div class="page-content"><div class="eyebrow"><span class="eyebrow-line"></span>${escapeHTML(t("help"))}</div><h1>${escapeHTML(t("helpTitle"))}</h1><div class="faq-list" style="margin-top:20px">${$$(".faq-list details", $("#home-view")).map(item => item.outerHTML).join("")}</div><div class="dashboard-card" style="margin-top:25px"><h2>${escapeHTML(t("contactTitle"))}</h2><p>${escapeHTML(t("contactText"))}</p><button class="button button-primary" data-action="feedback">${escapeHTML(t("contactCta"))}</button></div></div>`;
}

function renderAdmin() {
  const view = $("#admin-view");
  if (!state.admin || !state.firebase) {
    view.innerHTML = `<div class="page-content"><div class="eyebrow"><span class="eyebrow-line"></span>${escapeHTML(t("adminTitle"))}</div><h1>${escapeHTML(t("adminOnly"))}</h1><p>${escapeHTML(t("authDemoNote"))}</p></div>`;
    return;
  }
  const verified=state.schemes.filter(scheme=>scheme.dataStatus==="verified").length;
  const needsReview=state.schemes.filter(scheme=>scheme.dataStatus!=="verified"||!scheme.verifiedAt).length;
  view.innerHTML = `<div class="page-content"><div class="page-title-row"><div><div class="eyebrow"><span class="eyebrow-line"></span>${escapeHTML(t("adminTitle"))}</div><h1>${escapeHTML(t("adminTitle"))}</h1><p>${state.schemes.length} ${escapeHTML(t("listings"))}</p></div><button class="button button-primary" data-action="admin-add">+ ${escapeHTML(t("addScheme") || "Add scheme")}</button></div>
    <div class="dashboard-grid" style="margin-bottom:20px"><article class="dashboard-card"><h2>Published records</h2><div class="metric">${state.schemes.filter(scheme=>scheme.published).length}</div></article><article class="dashboard-card"><h2>Verified records</h2><div class="metric">${verified}</div></article><article class="dashboard-card"><h2>Review required</h2><div class="metric">${needsReview}</div><p>Unverified or missing a verification date</p></article></div>
    <div class="dashboard-card" style="margin-bottom:20px"><h2>User feedback (${state.feedback.length})</h2>${state.feedback.length?state.feedback.slice(0,8).map(item=>`<div class="dashboard-list-item"><span><strong>${escapeHTML(item.type||"Feedback")}</strong> · ${escapeHTML(item.message||"")}</span><span>${escapeHTML(item.createdAt||"")}</span></div>`).join(""):"<p>No feedback received yet.</p>"}</div>
    <div class="scheme-grid">${state.schemes.map(scheme => `<article class="scheme-card"><div class="scheme-card-top"><span class="scheme-category">${escapeHTML(categoryLabel(scheme.category))}</span><span class="${scheme.dataStatus === "verified" ? "verified-pill" : "demo-pill"}">${escapeHTML(scheme.dataStatus)}</span></div><h3>${escapeHTML(scheme.name)}</h3><p>${escapeHTML(scheme.department)}</p><p>Verified: ${escapeHTML(scheme.verifiedAt||"No verification date")}</p><div class="scheme-actions"><button data-action="admin-edit" data-id="${escapeHTML(scheme.id)}">${escapeHTML(t("saveChanges"))}</button><button data-action="admin-toggle" data-id="${escapeHTML(scheme.id)}">${scheme.published ? "Unpublish" : "Publish"}</button><button data-action="admin-delete" data-id="${escapeHTML(scheme.id)}">${escapeHTML(t("remove"))}</button></div></article>`).join("")}</div></div>`;
}

function formatSchemeDetails(scheme, inModal = false) {
  const source = scheme.officialUrl ? `<a href="${escapeHTML(scheme.officialUrl)}" target="_blank" rel="noopener noreferrer">${escapeHTML(scheme.sourceName || scheme.officialUrl)} ↗</a>` : escapeHTML(t("unknownNotPublished"));
  const list = values => values?.length ? `<ul>${values.map(item => `<li>${escapeHTML(item)}</li>`).join("")}</ul>` : `<p>${escapeHTML(t("unknownNotPublished"))}</p>`;
  return `<div class="modal-kicker">${escapeHTML(categoryLabel(scheme.category))} · ${escapeHTML(scheme.dataStatus === "verified" ? t("verified") : t("demoStatus"))}</div><h2 id="${inModal?"dialog-title":"scheme-detail-title"}">${escapeHTML(scheme.name)}</h2><p class="modal-intro">${escapeHTML(scheme.summary || t("unknownNotPublished"))}</p>
    <div class="status-banner"><span>ⓘ</span><div><strong>${escapeHTML(t("verifiedLabel"))}: ${escapeHTML(scheme.dataStatus === "verified" ? t("verified") : t("demoStatus"))}</strong>${escapeHTML(t("footerDisclaimer"))}</div></div>
    <div class="scheme-detail-grid">
    <section class="detail-block"><h3>${escapeHTML(t("department"))}</h3><p>${escapeHTML(scheme.department || t("unknown"))}</p><p>${escapeHTML(t("state"))}: ${escapeHTML(scheme.states === "Karnataka" ? t("karnataka") : t("central"))}</p></section>
    <section class="detail-block"><h3>${escapeHTML(t("benefits"))}</h3>${list(scheme.benefits)}</section>
    <section class="detail-block"><h3>${escapeHTML(t("eligibility"))}</h3><p>${escapeHTML(scheme.eligibility?.summary || t("unknownNotPublished"))}</p>${list((scheme.eligibility?.mandatory || []).map(item => item.explanation || `${item.field} ${item.operator} ${item.value}`))}</section>
    <section class="detail-block"><h3>${escapeHTML(t("documents"))}</h3>${list(scheme.documents)}</section>
    <section class="detail-block"><h3>${escapeHTML(t("deadlines"))}</h3><p>${escapeHTML(scheme.deadline || t("unknownNotPublished"))}</p></section>
    <section class="detail-block"><h3>${escapeHTML(t("applicationSteps"))}</h3>${list(scheme.applicationSteps)}</section>
    <section class="detail-block"><h3>${escapeHTML(t("officialSource"))}</h3><p>${source}</p></section></div>
    <p class="notice-small">${escapeHTML(t("footerDisclaimer"))}</p>
    <div class="modal-actions"><div><button class="button button-outline button-small" data-action="save-scheme" data-id="${escapeHTML(scheme.id)}">${escapeHTML(state.saved.includes(scheme.id) ? t("removeScheme") : t("saveScheme"))}</button><button class="button button-outline button-small" data-action="compare-scheme" data-id="${escapeHTML(scheme.id)}">${escapeHTML(t("compare"))}</button></div><button class="button button-primary button-small" data-action="assistant" data-id="${escapeHTML(scheme.id)}">${escapeHTML(t("askAssistant"))} ↗</button></div>`;
}

function renderDetail(id) {
  const scheme = schemeById(decodeURIComponent(id));
  const view = $("#detail-view");
  if (!view) return;
  if (!scheme) {
    view.innerHTML = `<div class="page-content"><h1>${escapeHTML(t("emptyTitle"))}</h1><a class="text-link" href="#schemes">${escapeHTML(t("backToSchemes"))}</a></div>`;
    return;
  }
  const checks = scheme.documents?.length ? `<section class="dashboard-card" style="margin-top:14px"><h2>${escapeHTML(t("documentsChecklist"))}</h2><p>${escapeHTML(t("noSensitiveData"))}</p>${scheme.documents.map((documentName,index) => checklistRow(scheme,index,typeof documentName==="string"?documentName:documentName.name)).join("")}</section>` : `<section class="dashboard-card" style="margin-top:14px"><h2>${escapeHTML(t("documentsChecklist"))}</h2><p>${escapeHTML(t("unknownNotPublished"))}</p></section>`;
  view.innerHTML = `<div class="page-content"><a class="text-link" href="#schemes">← ${escapeHTML(t("backToSchemes"))}</a><div style="max-width:760px;margin:17px auto 0">${formatSchemeDetails(scheme)}${checks}</div></div>`;
}

function checklistRow(scheme,index,name) {
  const key=`${scheme.id}:${index}`;
  const value=state.checklists[key] || "Not prepared";
  const options=[["Prepared",t("prepared")],["Not prepared",t("notPrepared")],["Not applicable",t("notApplicable")]];
  return `<label class="checklist-row"><span>${escapeHTML(name)}</span><select data-checklist-key="${escapeHTML(key)}" aria-label="${escapeHTML(name)}">${options.map(([id,label])=>`<option value="${id}" ${value===id?"selected":""}>${escapeHTML(label)}</option>`).join("")}</select></label>`;
}

async function loadChecklist(user) {
  state.checklists=getLocal(`bb.${user?.uid||"guest"}.checklists`,{});
  if(state.firebase&&user&&!user.uid.startsWith("demo-")) {
    const docs=await state.firebase.getDocs(state.firebase.query(state.firebase.collection(state.firebase.db,"documentChecklists"),state.firebase.where("userId","==",user.uid)));
    docs.docs.forEach(document=>Object.assign(state.checklists,document.data().items||{}));
  }
}

function openModal(html, returnHash = location.hash) {
  state.modalReturnHash = returnHash;
  $("#modal-content").innerHTML = html;
  $("#modal-backdrop").classList.remove("hidden");
  document.body.style.overflow = "hidden";
  setTimeout(() => $(".modal-close").focus(), 0);
}

function closeModal() {
  $("#modal-backdrop").classList.add("hidden");
  document.body.style.overflow = "";
  if (location.hash.startsWith("#scheme/") && state.modalReturnHash !== location.hash) {
    history.replaceState(null, "", state.modalReturnHash || "#schemes");
    setRoute();
  }
}

function showScheme(id) {
  const scheme = schemeById(id);
  if (!scheme) return;
  location.hash = `scheme/${encodeURIComponent(id)}`;
}

function profileForm(profile = state.profile, modal = true) {
  return `<div class="modal-kicker">${escapeHTML(t("profile"))}</div><h2 id="dialog-title">${escapeHTML(t("tellAboutYou"))}</h2><p class="modal-intro">${escapeHTML(t("privacyHint"))}</p><p class="profile-notice">${escapeHTML(t("noSensitiveData"))}</p>
  <form id="profile-form"><div class="form-grid">
    <div class="field"><label for="profile-state">${escapeHTML(t("stateLabel"))}</label><select id="profile-state" name="state">${stateOptions(profile.state)}</select></div>
    <div class="field"><label for="profile-district">${escapeHTML(t("district"))}</label><input id="profile-district" name="district" maxlength="70" value="${escapeHTML(profile.district || "")}" autocomplete="address-level2"><button type="button" class="clear-filters" data-action="voice" data-target="profile-district">🎙 Voice input</button></div>
    <div class="field"><label for="profile-age">${escapeHTML(t("ageRange"))}</label><select id="profile-age" name="ageRange">${choiceOptions(profileSelects.ageRange, profile.ageRange)}</select></div>
    <div class="field"><label for="profile-education">${escapeHTML(t("educationLevel"))}</label><select id="profile-education" name="education">${choiceOptions(profileSelects.education, profile.education)}</select></div>
    <div class="field education-extra ${["school","diploma","undergraduate","postgraduate"].includes(profile.education) ? "" : "hidden"}"><label for="profile-course">${escapeHTML(t("course"))}</label><input id="profile-course" name="course" maxlength="100" value="${escapeHTML(profile.course || "")}"></div>
    <div class="field education-extra ${["school","diploma","undergraduate","postgraduate"].includes(profile.education) ? "" : "hidden"}"><label for="profile-institution">${escapeHTML(t("institution"))}</label><input id="profile-institution" name="institution" maxlength="120" value="${escapeHTML(profile.institution || "")}"></div>
    <div class="field"><label for="profile-income">${escapeHTML(t("income"))}</label><select id="profile-income" name="income">${choiceOptions(profileSelects.income, profile.income)}</select></div>
    <div class="field"><label for="profile-occupation">${escapeHTML(t("occupation"))}</label><select id="profile-occupation" name="occupation">${choiceOptions(profileSelects.occupation, profile.occupation)}</select></div>
    <div class="field full"><label for="profile-category">${escapeHTML(t("category"))}</label><select id="profile-category" name="category"><option value="">${escapeHTML(t("allCategoriesOption"))}</option>${categories.map(cat => `<option value="${cat.id}" ${profile.category === cat.id ? "selected" : ""}>${escapeHTML(categoryLabel(cat.id))}</option>`).join("")}</select></div>
  </div><p class="form-error" id="profile-error" role="alert"></p><div class="modal-actions"><button type="button" class="button button-outline button-small" data-action="close-modal">${escapeHTML(t("back"))}</button><button type="submit" class="button button-primary button-small">${escapeHTML(t("saveProfile"))} →</button></div></form>`;
}

function openProfile() {
  openModal(profileForm());
}

function profileValues(form) {
  const data = Object.fromEntries(new FormData(form).entries());
  for (const key of ["course","institution","marks"]) if (!data[key]) delete data[key];
  return { ...state.profile, ...data, updatedAt: new Date().toISOString() };
}

function beginEligibility() {
  const savedProgress = getLocal(localKey("eligibility-progress"), null);
  const initial = savedProgress || { step: 1, categories: [], profile: { ...state.profile } };
  renderEligibilityStep(initial);
}

function renderEligibilityStep(check) {
  const total = 3;
  const step = check.step;
  const progress = Math.round((step - 1) / (total - 1) * 100);
  let body = "";
  if (step === 1) {
    body = `<div class="modal-kicker">${escapeHTML(t("step"))} 1 ${escapeHTML(t("of"))} ${total}</div><h2 id="dialog-title">${escapeHTML(t("pickCategories"))}</h2><p class="modal-intro">${escapeHTML(t("pickCategoryHint"))}</p><div class="radio-grid">${categories.map(category => `<label class="radio-card"><input type="checkbox" name="check-category" value="${category.id}" ${check.categories.includes(category.id) ? "checked" : ""}><span>${escapeHTML(categoryLabel(category.id))}</span></label>`).join("")}<label class="radio-card"><input type="checkbox" name="check-all" value="all" ${check.categories.length === 0 ? "checked" : ""}><span>${escapeHTML(t("allCategoriesOption"))}</span></label></div>`;
  } else if (step === 2) {
    const subset = check.categories.length ? check.categories : categories.map(category => category.id);
    const showEducation = subset.includes("education");
    const showAgriculture = subset.includes("agriculture");
    const showEmployment = subset.includes("employment");
    const showBusiness = subset.includes("entrepreneurship");
    body = `<div class="modal-kicker">${escapeHTML(t("step"))} 2 ${escapeHTML(t("of"))} ${total}</div><h2 id="dialog-title">${escapeHTML(t("tellAboutYou"))}</h2><p class="modal-intro">${escapeHTML(t("privacyHint"))}</p><form id="eligibility-profile-form"><div class="form-grid">
      <div class="field"><label for="check-state">${escapeHTML(t("stateLabel"))} *</label><select name="state" id="check-state" required>${stateOptions(check.profile.state)}</select></div>
      <div class="field"><label for="check-district">${escapeHTML(t("district"))}</label><input name="district" id="check-district" maxlength="70" value="${escapeHTML(check.profile.district || "")}"><button type="button" class="clear-filters" data-action="voice" data-target="check-district">🎙 Voice input</button></div>
      <div class="field"><label for="check-age">${escapeHTML(t("ageRange"))} *</label><select name="ageRange" id="check-age" required>${choiceOptions(profileSelects.ageRange, check.profile.ageRange)}</select></div>
      ${showEducation ? `<div class="field"><label for="check-education">${escapeHTML(t("educationLevel"))} *</label><select name="education" id="check-education" required>${choiceOptions(profileSelects.education, check.profile.education)}</select></div><div class="field"><label for="check-course">${escapeHTML(t("course"))}</label><input name="course" id="check-course" maxlength="100" value="${escapeHTML(check.profile.course || "")}"></div><div class="field"><label for="check-marks">${escapeHTML(t("marks"))}</label><input name="marks" id="check-marks" maxlength="30" value="${escapeHTML(check.profile.marks || "")}"></div><div class="field"><label for="check-institution">${escapeHTML(t("institution"))}</label><input name="institution" id="check-institution" maxlength="120" value="${escapeHTML(check.profile.institution || "")}"></div>` : ""}
      ${showAgriculture || showEmployment || showBusiness ? `<div class="field"><label for="check-occupation">${escapeHTML(t("occupation"))}</label><select name="occupation" id="check-occupation">${choiceOptions(profileSelects.occupation, check.profile.occupation)}</select></div>` : ""}
      <div class="field full"><label for="check-income">${escapeHTML(t("income"))} *</label><select name="income" id="check-income" required>${choiceOptions(profileSelects.income, check.profile.income)}</select></div>
      <div class="field full"><span class="field-help">${escapeHTML(t("noSensitiveData"))}</span></div>
      </div><p class="form-error" id="eligibility-error" role="alert"></p></form>`;
  } else {
    const matchingSchemes = state.schemes.filter(scheme => !check.categories.length || check.categories.includes(scheme.category));
    const results = matchingSchemes.map(scheme => ({ scheme, ...evaluateRule(scheme, check.profile) }));
    results.sort((a,b) => ({ potential:0, needsVerification:1, doesNotMatch:2 }[a.statusKey] - ({ potential:0, needsVerification:1, doesNotMatch:2 }[b.statusKey])));
    state.results = results;
    saveLocal(localKey("results"), results.map(({scheme,statusKey,reason}) => ({schemeId:scheme.id,statusKey,reason})));
    body = `<div class="modal-kicker">${escapeHTML(t("step"))} 3 ${escapeHTML(t("of"))} ${total}</div><h2 id="dialog-title">${escapeHTML(t("resultTitle"))}</h2><p class="modal-intro">${escapeHTML(t("resultIntro"))}</p><div class="status-banner"><span>ⓘ</span><div>${escapeHTML(t("footerDisclaimer"))}</div></div><div class="results-toolbar"><div class="sort-control"><label for="result-category">${escapeHTML(t("category"))}</label><select id="result-category"><option value="">${escapeHTML(t("allCategoriesOption"))}</option>${categories.map(category=>`<option value="${category.id}">${escapeHTML(categoryLabel(category.id))}</option>`).join("")}</select></div><div class="sort-control"><label for="result-sort">${escapeHTML(t("sortBy"))}</label><select id="result-sort"><option value="relevance">Relevance</option><option value="category">${escapeHTML(t("category"))}</option><option value="deadline">${escapeHTML(t("deadlines"))}</option><option value="status">${escapeHTML(t("status"))}</option></select></div></div><div class="result-list" id="eligibility-results">${eligibilityResultsMarkup()}</div>`;
  }
  const html = `<div class="step-indicator"><strong>${escapeHTML(t("step"))} ${step}</strong><span>·</span><span>${Math.round((step/total)*100)}%</span></div><div class="progress-track"><span style="width:${progress}%"></span></div>${body}<div class="modal-actions"><button class="button button-outline button-small" data-action="eligibility-back" data-step="${step}" ${step===1 ? "disabled" : ""}>← ${escapeHTML(t("back"))}</button>${step<3 ? `<button class="button button-primary button-small" data-action="eligibility-next" data-step="${step}">${escapeHTML(t("next"))} →</button>` : `<button class="button button-outline button-small" data-action="close-modal">${escapeHTML(t("backToSchemes"))}</button><button class="button button-primary button-small" data-action="eligibility-save">${escapeHTML(t("saveProfile"))}</button>`}</div>`;
  openModal(html);
  const allToggle = $('input[name="check-all"]');
  if (allToggle) allToggle.addEventListener("change", () => {
    if (allToggle.checked) $$('input[name="check-category"]').forEach(input => input.checked = false);
    else if (!$$('input[name="check-category"]:checked').length) allToggle.checked = true;
  });
  $$('input[name="check-category"]').forEach(input => input.addEventListener("change", () => {
    if ($$('input[name="check-category"]:checked').length) allToggle.checked = false;
    else allToggle.checked = true;
  }));
}

function eligibilityResultsMarkup() {
  let results=state.results.filter(result=>!state.resultCategory||result.scheme.category===state.resultCategory);
  if(state.resultSort==="category")results.sort((a,b)=>categoryLabel(a.scheme.category).localeCompare(categoryLabel(b.scheme.category)));
  if(state.resultSort==="deadline")results.sort((a,b)=>(a.scheme.deadline||"9999-12-31").localeCompare(b.scheme.deadline||"9999-12-31"));
  if(state.resultSort==="status")results.sort((a,b)=>a.statusKey.localeCompare(b.statusKey));
  if(state.resultSort==="relevance") {
    const rank={potential:0,needsVerification:1,doesNotMatch:2};
    results.sort((a,b)=>rank[a.statusKey]-rank[b.statusKey]);
  }
  return results.slice(0,20).map(result=>`<article class="result-item"><span class="result-indicator ${result.statusKey==="potential"?"match":result.statusKey==="doesNotMatch"?"no-match":""}"></span><div><strong>${escapeHTML(result.scheme.name)} <span class="notice-small">· ${escapeHTML(t(result.statusKey))}</span></strong><p>${escapeHTML(result.reason)}</p><p>${escapeHTML(categoryLabel(result.scheme.category))} · ${escapeHTML(result.scheme.department)}</p><div class="result-actions"><button data-action="save-scheme" data-id="${escapeHTML(result.scheme.id)}">${escapeHTML(t("saveScheme"))}</button><button data-action="detail" data-id="${escapeHTML(result.scheme.id)}">${escapeHTML(t("officialSource"))} ↗</button></div></div></article>`).join("")||`<p>${escapeHTML(t("noResults"))}</p>`;
}

function getCheckState() {
  const currentStep = Number($(".modal-kicker")?.textContent.match(/\d+/)?.[0] || 1);
  const prev = getLocal(localKey("eligibility-progress"), { categories: [], profile: { ...state.profile } });
  if (currentStep === 1) {
    const categoriesSelected = $$('input[name="check-category"]:checked').map(input => input.value);
    return { step: 1, categories: categoriesSelected, profile: prev.profile || { ...state.profile } };
  }
  if (currentStep === 2) {
    const form = $("#eligibility-profile-form");
    if (!form.reportValidity()) return null;
    return { step: 2, categories: prev.categories || [], profile: { ...state.profile, ...Object.fromEntries(new FormData(form).entries()) } };
  }
  return { ...prev, step: 3 };
}

function authForm(mode = "signup", error = "") {
  const signup = mode === "signup";
  const reset = mode === "reset";
  return `<div class="modal-kicker">BenefitBridge · ${escapeHTML(t("demoAuth"))}</div><h2 id="dialog-title">${escapeHTML(reset ? t("forgotPassword") : signup ? t("createAccount") : t("welcomeBack"))}</h2><p class="modal-intro">${escapeHTML(t("authDemoNote"))}</p><form id="auth-form" data-mode="${mode}"><div class="form-grid">
    ${signup ? `<div class="field full"><label for="auth-name">${escapeHTML(t("name"))}</label><input id="auth-name" name="name" required maxlength="80" autocomplete="name"></div>` : ""}
    <div class="field full"><label for="auth-email">${escapeHTML(t("email"))}</label><input id="auth-email" name="email" type="email" required autocomplete="email"></div>
    ${!reset ? `<div class="field full"><label for="auth-password">${escapeHTML(t("password"))}</label><input id="auth-password" name="password" type="password" required minlength="8" autocomplete="${signup ? "new-password" : "current-password"}"></div>` : ""}
    ${signup ? `<div class="field full"><label for="auth-confirm">${escapeHTML(t("confirmPassword"))}</label><input id="auth-confirm" name="confirm" type="password" required minlength="8" autocomplete="new-password"></div>` : ""}
    </div><p class="form-error" id="auth-error" role="alert">${escapeHTML(error)}</p><div class="modal-actions"><button type="button" class="button button-outline button-small" data-action="close-modal">${escapeHTML(t("back"))}</button><button type="submit" class="button button-primary button-small">${escapeHTML(reset ? t("resetPassword") : signup ? t("register") : t("loginAction"))} →</button></div></form>
    ${!reset ? `<p class="auth-footnote">${signup ? escapeHTML(t("haveAccount")) : escapeHTML(t("noAccount"))} <button class="clear-filters" data-action="${signup ? "login" : "signup"}">${escapeHTML(signup ? t("loginAction") : t("register"))}</button>${!signup ? ` · <button class="clear-filters" data-action="reset">${escapeHTML(t("forgotPassword"))}</button>` : ""}</p>` : `<p class="auth-footnote">${escapeHTML(t("authDemoNote"))}</p>`}`;
}

function openAuth(mode) { openModal(authForm(mode)); }

async function passwordHash(password, salt) {
  if (!crypto?.subtle) throw new Error("Secure browser cryptography is unavailable. Use localhost or HTTPS.");
  const bytes = new TextEncoder().encode(`${salt}:${password}`);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(digest)].map(byte => byte.toString(16).padStart(2,"0")).join("");
}

async function handleAuthSubmit(form) {
  const mode = form.dataset.mode;
  const data = Object.fromEntries(new FormData(form).entries());
  const error = $("#auth-error");
  try {
    if (mode === "signup" && data.password !== data.confirm) throw new Error("Passwords do not match.");
    if (mode === "reset") {
      if (state.firebase) {
        await state.firebase.sendPasswordResetEmail(state.firebase.auth, data.email);
        toast(t("resetEmailSent") || "If the account exists, a reset email will be sent.");
      } else {
        toast(t("resetDemo") || "Demo mode cannot send email. Configure Firebase Authentication to enable password reset.", true);
      }
      closeModal();
      return;
    }
    if (state.firebase) {
      if (mode === "signup") {
        const credential = await state.firebase.createUserWithEmailAndPassword(state.firebase.auth, data.email, data.password);
        await state.firebase.updateProfile(credential.user, { displayName: data.name.trim() });
        await state.firebase.setDoc(state.firebase.doc(state.firebase.db, "users", credential.user.uid), { name: data.name.trim(), email: data.email, createdAt: new Date().toISOString(), profile: {} }, { merge: true });
      } else {
        await state.firebase.signInWithEmailAndPassword(state.firebase.auth, data.email, data.password);
      }
      closeModal();
      toast(mode === "signup" ? "Account created." : t("welcomeBack"));
      return;
    }
    const accounts = getLocal("bb.demo-accounts", []);
    if (mode === "signup") {
      if (accounts.some(account => account.email.toLowerCase() === data.email.toLowerCase())) throw new Error("An account with this email already exists on this browser.");
      const salt = crypto.getRandomValues(new Uint8Array(16));
      const saltText = [...salt].map(byte => byte.toString(16).padStart(2,"0")).join("");
      const hash = await passwordHash(data.password, saltText);
      accounts.push({ email: data.email, name: data.name.trim(), salt: saltText, hash });
      saveLocal("bb.demo-accounts", accounts);
      await establishDemoUser(data.email, data.name.trim());
    } else {
      const account = accounts.find(item => item.email.toLowerCase() === data.email.toLowerCase());
      if (!account || await passwordHash(data.password, account.salt) !== account.hash) throw new Error("Email or password is incorrect.");
      await establishDemoUser(account.email, account.name);
    }
    closeModal();
    toast(mode === "signup" ? "Demo account created on this device." : t("welcomeBack"));
  } catch (problem) {
    error.textContent = problem.message || "Authentication failed. Please try again.";
  }
}

async function establishDemoUser(email, displayName) {
  const uid = `demo-${btoa(email.toLowerCase()).replace(/[^a-z0-9]/gi,"").slice(0,25)}`;
  state.user = { uid, email, displayName };
  state.profile = getLocal(`bb.${uid}.profile`, { name: displayName, email });
  state.saved = getLocal(`bb.${uid}.saved`, []);
  state.tracker = getLocal(`bb.${uid}.tracker`, []);
  saveLocal("bb.demo-session", { uid, email, displayName });
  updateHeader();
  renderDashboard();
}

function saveUserData(collection, data) {
  if (!state.firebase || !state.user || state.user.uid.startsWith("demo-")) return Promise.resolve();
  const { db, doc, setDoc } = state.firebase;
  return setDoc(doc(db, collection, data.id), { ...data, userId: state.user.uid }, { merge: true });
}

async function persistProfile(profile) {
  state.profile = profile;
  if (state.user?.uid.startsWith("demo-")) saveLocal(localKey("profile"), profile);
  else if (state.firebase && state.user) {
    await state.firebase.setDoc(state.firebase.doc(state.firebase.db, "users", state.user.uid), { profile, name: profile.name || state.user.displayName, email: state.user.email }, { merge: true });
  }
}

async function persistSaved(removedId = null) {
  saveLocal(localKey("saved"), state.saved);
  if (state.firebase && state.user && !state.user.uid.startsWith("demo-")) {
    if (removedId) await state.firebase.deleteDoc(state.firebase.doc(state.firebase.db,"savedSchemes",`${state.user.uid}_${removedId}`));
    else {
      const id=state.saved[state.saved.length-1];
      if(id) await saveUserData("savedSchemes", { id: `${state.user.uid}_${id}`, schemeId: id });
    }
  }
}

function toggleSaved(id) {
  if (!state.user) { openAuth("signup"); toast(t("authDemoNote")); return; }
  const wasSaved=state.saved.includes(id);
  state.saved = state.saved.includes(id) ? state.saved.filter(item => item !== id) : [...state.saved, id];
  persistSaved(wasSaved?id:null).catch(error => toast(`Could not save this scheme: ${error.message}`, true));
  toast(state.saved.includes(id) ? t("saved") : t("unsaved"));
  renderDirectory();
  renderSaved();
  if (location.hash.startsWith("#scheme/")) renderDetail(location.hash.slice(8));
  if (!$("#modal-backdrop").classList.contains("hidden") && $("#modal-title")?.textContent === schemeById(id)?.name) {
    $("#modal-content").innerHTML = formatSchemeDetails(schemeById(id),true);
  }
}

function toggleCompare(id) {
  if (state.compareSelection.includes(id)) state.compareSelection = state.compareSelection.filter(item => item !== id);
  else if (state.compareSelection.length < 3) state.compareSelection.push(id);
  else { toast("You can compare up to three schemes.", true); return; }
  saveLocal(localKey("compare"), state.compareSelection);
  renderDirectory();
  renderSaved();
  renderCompare();
  if (!$("#modal-backdrop").classList.contains("hidden") && schemeById(id)) $("#modal-content").innerHTML = formatSchemeDetails(schemeById(id),true);
}

async function saveTracker(item) {
  const index = state.tracker.findIndex(existing => existing.id === item.id);
  if (index >= 0) state.tracker[index] = item;
  else state.tracker.push(item);
  saveLocal(localKey("tracker"), state.tracker);
  await saveUserData("applicationTrackers", item);
  renderSaved();
}

function ensureTracking(schemeId) {
  if (!state.user) { openAuth("signup"); return; }
  if (state.tracker.some(item => item.schemeId === schemeId)) { location.hash = "saved"; return; }
  const id = `${state.user.uid}_${schemeId}`;
  saveTracker({ id, schemeId, status: "Saved", date: "", notes: "", reminder: "", updatedAt: new Date().toISOString() }).then(() => toast(t("saved")));
}

function feedbackForm() {
  return `<div class="modal-kicker">BenefitBridge</div><h2 id="dialog-title">${escapeHTML(t("feedbackTitle"))}</h2><p class="modal-intro">${escapeHTML(t("feedbackText"))}</p><form id="feedback-form"><div class="form-grid"><div class="field full"><label for="feedback-type">${escapeHTML(t("feedbackCategory"))}</label><select id="feedback-type" name="type"><option>Correction</option><option>Suggestion</option><option>Accessibility</option><option>Privacy concern</option><option>Other</option></select></div><div class="field full"><label for="feedback-message">${escapeHTML(t("feedbackMessage"))}</label><textarea id="feedback-message" name="message" minlength="5" maxlength="1200" required></textarea></div><div class="field full"><span class="field-help">${escapeHTML(t("noSensitiveData"))}</span></div></div><p class="form-error" id="feedback-error" role="alert"></p><div class="modal-actions"><button type="button" class="button button-outline button-small" data-action="close-modal">${escapeHTML(t("back"))}</button><button class="button button-primary button-small" type="submit">${escapeHTML(t("submitFeedback"))}</button></div></form>`;
}

function openFeedback() { openModal(feedbackForm()); }

function assistantForm(scheme) {
  return `<div class="modal-kicker">${escapeHTML(categoryLabel(scheme.category))} · ${escapeHTML(t("demoStatus"))}</div><h2 id="dialog-title">${escapeHTML(t("assistantTitle"))}</h2><p class="modal-intro">${escapeHTML(scheme.name)} · ${escapeHTML(t("assistantDisclaimer"))}</p><div id="assistant-messages"><div class="assistant-answer">${escapeHTML(t("footerDisclaimer"))}<br><br>${escapeHTML(t("unknownNotPublished"))}<br><a href="${escapeHTML(scheme.officialUrl)}" target="_blank" rel="noopener noreferrer">${escapeHTML(t("officialSource"))} ↗</a><button type="button" class="clear-filters" data-action="speak">${escapeHTML(t("readAloud")||"Read aloud")}</button></div></div><form id="assistant-form" data-scheme-id="${escapeHTML(scheme.id)}"><div class="field"><label for="assistant-question">${escapeHTML(t("askQuestion"))}</label><textarea id="assistant-question" name="question" maxlength="700" required placeholder="${escapeHTML(t("askQuestion"))}"></textarea><button type="button" class="clear-filters" data-action="voice" data-target="assistant-question">🎙 Voice input</button></div><div class="modal-actions"><button type="button" class="button button-outline button-small" data-action="close-modal">${escapeHTML(t("back"))}</button><button type="submit" class="button button-primary button-small">${escapeHTML(t("send"))} →</button></div></form><p class="auth-footnote">${escapeHTML(t("assistantDisclaimer"))}</p>`;
}

async function getAIAnswer(scheme, question) {
  if (state.firebase && state.user && !state.user.uid.startsWith("demo-")) {
    const token = await state.user.getIdToken();
    const endpoint = `https://us-central1-${firebaseConfig.projectId}.cloudfunctions.net/explainScheme`;
    const response = await fetch(endpoint, { method:"POST", headers:{ "Content-Type":"application/json", "Authorization":`Bearer ${token}` }, body:JSON.stringify({ schemeId:scheme.id, question, language:state.lang }) });
    if (!response.ok) throw new Error("The secure assistant is unavailable. Please try again later.");
    const result = await response.json();
    return result.answer;
  }
  return state.lang === "kn"
    ? `ಈ ಡೆಮೊ ದಾಖಲೆಯಲ್ಲಿ ${scheme.name} ಕುರಿತು ದೃಢೀಕರಿಸಿದ ಪ್ರಯೋಜನಗಳು, ಅರ್ಹತಾ ನಿಯಮಗಳು ಅಥವಾ ದಾಖಲೆಗಳ ವಿವರಗಳಿಲ್ಲ. ದಯವಿಟ್ಟು ಅಧಿಕೃತ ಮೂಲವನ್ನು ಪರಿಶೀಲಿಸಿ: ${scheme.officialUrl} ಎಲ್ಲಾ ಅಂತಿಮ ನಿರ್ಧಾರಗಳನ್ನು ಸಂಬಂಧಿತ ಅಧಿಕಾರಿಗಳು ತೆಗೆದುಕೊಳ್ಳುತ್ತಾರೆ.`
    : state.lang === "hi"
      ? `इस डेमो रिकॉर्ड में ${scheme.name} के पुष्ट लाभ, पात्रता नियम या दस्तावेज़ उपलब्ध नहीं हैं। कृपया आधिकारिक स्रोत देखें: ${scheme.officialUrl} अंतिम निर्णय संबंधित अधिकारी लेते हैं।`
      : `This demo record does not contain verified benefits, eligibility rules, or document requirements for ${scheme.name}. Please check the official source: ${scheme.officialUrl} The relevant authorities make all final decisions.`;
}

function createAdminForm(scheme) {
  const isNew = !scheme;
  const item = scheme || { id:"", name:"", category:"education", department:"", states:"Central", officialUrl:"", summary:"", dataStatus:"demo", deadline:"", benefits:[], documents:[], applicationSteps:[] };
  const categoryOptions = categories.map(category => `<option value="${category.id}" ${category.id===item.category?"selected":""}>${escapeHTML(categoryLabel(category.id))}</option>`).join("");
  return `<div class="modal-kicker">${escapeHTML(t("adminTitle"))}</div><h2 id="dialog-title">${escapeHTML(isNew ? t("addScheme") || "Add scheme" : t("saveChanges"))}</h2><form id="admin-form" data-id="${escapeHTML(item.id)}"><div class="form-grid">
  <div class="field"><label>Scheme ID</label><input name="id" value="${escapeHTML(item.id)}" required pattern="[a-z0-9-]+" ${isNew?"":"readonly"}></div><div class="field"><label>${escapeHTML(t("category"))}</label><select name="category">${categoryOptions}</select></div>
  <div class="field full"><label>Scheme name</label><input name="name" value="${escapeHTML(item.name)}" required maxlength="180"></div><div class="field full"><label>${escapeHTML(t("department"))}</label><input name="department" value="${escapeHTML(item.department)}" required maxlength="180"></div>
  <div class="field"><label>${escapeHTML(t("state"))}</label><select name="states"><option ${item.states==="Central"?"selected":""}>Central</option><option ${item.states==="Karnataka"?"selected":""}>Karnataka</option></select></div><div class="field"><label>Data status</label><select name="dataStatus"><option value="demo" ${item.dataStatus==="demo"?"selected":""}>Demo / unverified</option><option value="verified" ${item.dataStatus==="verified"?"selected":""}>Verified</option></select></div><div class="field"><label>Publication</label><select name="published"><option value="false" ${!item.published?"selected":""}>Unpublished</option><option value="true" ${item.published?"selected":""}>Published</option></select></div>
  <div class="field full"><label>Official source URL</label><input name="officialUrl" type="url" value="${escapeHTML(item.officialUrl)}" required></div><div class="field full"><label>Summary</label><textarea name="summary" required maxlength="1200">${escapeHTML(item.summary)}</textarea></div><div class="field"><label>Deadline (verified only)</label><input name="deadline" type="date" value="${escapeHTML(item.deadline || "")}"></div>
  <div class="field"><label>Benefits (one per line)</label><textarea name="benefits">${escapeHTML((item.benefits||[]).join("\n"))}</textarea></div><div class="field"><label>Documents (one per line)</label><textarea name="documents">${escapeHTML((item.documents||[]).map(doc=>typeof doc==="string"?doc:doc.name).join("\n"))}</textarea></div><div class="field full"><label>Application steps (one per line)</label><textarea name="applicationSteps">${escapeHTML((item.applicationSteps||[]).join("\n"))}</textarea></div>
  <div class="field full"><label>Eligibility rules (JSON)</label><textarea name="eligibility" spellcheck="false">${escapeHTML(JSON.stringify(item.eligibility||{operator:"AND",mandatory:[],optional:[],exceptions:[]},null,2))}</textarea><span class="field-help">Allowed operators: equals, in, gte, lte, not. Rule fields must match profile field keys. Use explanations and exceptions explicitly; never publish unverified rules.</span></div>
  <div class="field full"><span class="field-help">${escapeHTML(t("footerDisclaimer"))}</span></div></div><p class="form-error" id="admin-error" role="alert"></p><div class="modal-actions"><button type="button" class="button button-outline button-small" data-action="close-modal">${escapeHTML(t("back"))}</button><button class="button button-primary button-small" type="submit">${escapeHTML(t("saveChanges"))}</button></div></form>`;
}

function adminGuard() {
  return Boolean(state.admin && state.firebase && state.user && !state.user.uid.startsWith("demo-"));
}

async function loadUserRecords(user) {
  if (!state.firebase || user.uid.startsWith("demo-")) {
    state.profile = getLocal(`bb.${user.uid}.profile`, { name:user.displayName || "", email:user.email });
    state.saved = getLocal(`bb.${user.uid}.saved`, []);
    state.tracker = getLocal(`bb.${user.uid}.tracker`, []);
    state.compareSelection = getLocal(`bb.${user.uid}.compare`, []);
    await loadChecklist(user);
    state.results = (getLocal(`bb.${user.uid}.results`, [])).map(result => ({...result, scheme:schemeById(result.schemeId)})).filter(result=>result.scheme);
    return;
  }
  const { db, doc, getDoc, collection, getDocs, query, where } = state.firebase;
  const profileDoc = await getDoc(doc(db,"users",user.uid));
  state.profile = profileDoc.exists() ? (profileDoc.data().profile || {}) : {};
  const savedDocs = await getDocs(query(collection(db,"savedSchemes"),where("userId","==",user.uid)));
  state.saved = savedDocs.docs.map(item=>item.data().schemeId).filter(Boolean);
  const trackerDocs = await getDocs(query(collection(db,"applicationTrackers"),where("userId","==",user.uid)));
  state.tracker = trackerDocs.docs.map(item=>item.data());
  await loadChecklist(user);
  state.compareSelection = [];
}

async function initFirebase() {
  if (!isFirebaseConfigured()) {
    const demoUser = getLocal("bb.demo-session", null);
    if (demoUser) await establishDemoUser(demoUser.email,demoUser.displayName);
    return;
  }
  try {
    const version = "10.14.1";
    const [appSdk, authSdk, firestoreSdk] = await Promise.all([
      import(`https://www.gstatic.com/firebasejs/${version}/firebase-app.js`),
      import(`https://www.gstatic.com/firebasejs/${version}/firebase-auth.js`),
      import(`https://www.gstatic.com/firebasejs/${version}/firebase-firestore.js`)
    ]);
    const app = appSdk.initializeApp(firebaseConfig);
    const auth = authSdk.getAuth(app);
    const db = firestoreSdk.getFirestore(app);
    state.firebase = { ...authSdk, ...firestoreSdk, auth, db, app };
    authSdk.onAuthStateChanged(auth, async user => {
      state.user = user;
      state.admin = false;
      if (user) {
        try {
          const token = await user.getIdTokenResult();
          state.admin = token.claims.admin === true;
          await loadUserRecords(user);
          const schemeSnapshot = state.admin
            ? await firestoreSdk.getDocs(firestoreSdk.collection(db,"schemes"))
            : await firestoreSdk.getDocs(firestoreSdk.query(firestoreSdk.collection(db,"schemes"),firestoreSdk.where("published","==",true)));
          if (!schemeSnapshot.empty) state.schemes = schemeSnapshot.docs.map(document => ({ id:document.id,...document.data() }));
          if(state.admin) {
            const feedbackSnapshot=await firestoreSdk.getDocs(firestoreSdk.collection(db,"feedback"));
            state.feedback=feedbackSnapshot.docs.map(document=>document.data()).sort((a,b)=>(b.createdAt||"").localeCompare(a.createdAt||""));
          }
        } catch (error) {
          console.error("Firebase data loading failed", error);
          toast(`Could not load your account data: ${error.message}`, true);
        }
      }
      updateHeader();
      setRoute();
    });
  } catch (error) {
    console.error("Firebase initialization failed",error);
    toast("Firebase configuration was found, but the service could not be loaded. Check the network and configuration.",true);
  }
}

document.addEventListener("click", async event => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const action = button.dataset.action;
  if (action === "login" || action === "signup" || action === "reset") { openAuth(action); return; }
  if (action === "directory-page") { state.directoryPage=Number(button.dataset.page)||1;renderDirectory();return; }
  if (action === "dashboard") { location.hash = "dashboard"; return; }
  if (action === "logout") {
    if (state.firebase && state.user && !state.user.uid.startsWith("demo-")) await state.firebase.signOut(state.firebase.auth);
    state.user = null; state.admin = false; state.profile = {}; state.saved = []; state.tracker = [];
    saveLocal("bb.demo-session", null); updateHeader(); toast(t("logOut")); location.hash = "home"; return;
  }
  if (action === "eligibility") { beginEligibility(); return; }
  if (action === "profile") { openProfile(); return; }
  if (action === "feedback") { openFeedback(); return; }
  if (action === "close-modal") { closeModal(); return; }
  if (action === "category") { location.hash = `schemes?category=${encodeURIComponent(button.dataset.category)}`; return; }
  if (action === "detail") { closeModal(); showScheme(button.dataset.id); return; }
  if (action === "save-scheme") { toggleSaved(button.dataset.id); return; }
  if (action === "compare-scheme") { toggleCompare(button.dataset.id); return; }
  if (action === "assistant") {
    const scheme = schemeById(button.dataset.id);
    if (scheme) openModal(assistantForm(scheme));
    return;
  }
  if (action === "eligibility-next") {
    const step = Number(button.dataset.step);
    let check = getCheckState();
    if (!check) return;
    if (step === 2 && !check.profile.state) { $("#eligibility-error").textContent = "Please select your state."; return; }
    check.step = step + 1;
    saveLocal(localKey("eligibility-progress"), check);
    renderEligibilityStep(check); return;
  }
  if (action === "eligibility-back") {
    const saved = getLocal(localKey("eligibility-progress"), { step:1,categories:[],profile:{...state.profile} });
    const step = Number(button.dataset.step);
    if (step === 2) saved.profile = { ...saved.profile, ...Object.fromEntries(new FormData($("#eligibility-profile-form") || document.createElement("form")).entries()) };
    saved.step = Math.max(1,step-1);
    saveLocal(localKey("eligibility-progress"),saved);
    renderEligibilityStep(saved); return;
  }
  if (action === "eligibility-save") {
    const check = getLocal(localKey("eligibility-progress"),null);
    if (check?.profile) await persistProfile(check.profile);
    localStorage.removeItem(localKey("eligibility-progress"));
    closeModal(); toast(t("profileSaved")); renderDashboard(); return;
  }
  if (action === "voice") {
    const Recognition=window.SpeechRecognition||window.webkitSpeechRecognition;
    if(!Recognition){toast("Voice input is not supported in this browser.",true);return;}
    const recognition=new Recognition();
    recognition.lang=state.lang==="kn"?"kn-IN":state.lang==="hi"?"hi-IN":"en-IN";
    recognition.onresult=event=>{const target=document.getElementById(button.dataset.target);if(target)target.value=event.results[0][0].transcript;};
    recognition.onerror=()=>toast("Voice input could not be captured. Please type your answer.",true);
    recognition.start();return;
  }
  if (action === "speak") {
    if(!("speechSynthesis" in window)){toast("Text to speech is not supported in this browser.",true);return;}
    const text=button.dataset.text||$("#assistant-messages")?.textContent||"";
    const utterance=new SpeechSynthesisUtterance(text);
    utterance.lang=state.lang==="kn"?"kn-IN":state.lang==="hi"?"hi-IN":"en-IN";
    speechSynthesis.speak(utterance);return;
  }
  if (action === "remove-tracker") {
    state.tracker = state.tracker.filter(item=>item.id!==button.dataset.id);
    saveLocal(localKey("tracker"),state.tracker);
    if(state.firebase&&state.user&&!state.user.uid.startsWith("demo-")) {
      try { await state.firebase.deleteDoc(state.firebase.doc(state.firebase.db,"applicationTrackers",button.dataset.id)); }
      catch(error) { toast(`Could not remove tracker: ${error.message}`,true); }
    }
    renderSaved(); return;
  }
  if (action === "admin-add") { if (adminGuard()) openModal(createAdminForm(null)); else toast(t("adminOnly"),true); return; }
  if (action === "admin-edit") { if (adminGuard()) openModal(createAdminForm(schemeById(button.dataset.id))); else toast(t("adminOnly"),true); return; }
  if (action === "admin-toggle") {
    if (!adminGuard()) { toast(t("adminOnly"),true); return; }
    const scheme = schemeById(button.dataset.id);
    try { await state.firebase.updateDoc(state.firebase.doc(state.firebase.db,"schemes",scheme.id),{published:!scheme.published,updatedAt:new Date().toISOString()}); scheme.published=!scheme.published; renderAdmin(); }
    catch(error) { toast(`Could not update scheme: ${error.message}`,true); }
    return;
  }
  if (action === "admin-delete") {
    if (!adminGuard() || !confirm("Delete this scheme from Firestore?")) return;
    try { await state.firebase.deleteDoc(state.firebase.doc(state.firebase.db,"schemes",button.dataset.id)); state.schemes=state.schemes.filter(item=>item.id!==button.dataset.id); renderAdmin(); }
    catch(error) { toast(`Could not delete scheme: ${error.message}`,true); }
  }
});

document.addEventListener("submit", async event => {
  const form = event.target;
  if (!form.matches("form")) return;
  if (form.id === "auth-form") { event.preventDefault(); await handleAuthSubmit(form); return; }
  if (form.id === "profile-form") {
    event.preventDefault();
    try {
      await persistProfile(profileValues(form));
      closeModal(); toast(t("profileSaved")); renderDashboard();
    } catch (error) { $("#profile-error").textContent = `Could not save profile: ${error.message}`; }
    return;
  }
  if (form.id === "feedback-form") {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    if (data.message.trim().length < 5) { $("#feedback-error").textContent = "Please add a little more detail."; return; }
    const entry = { ...data, createdAt:new Date().toISOString(), userId:state.user?.uid || null };
    try {
      if (state.firebase) await state.firebase.addDoc(state.firebase.collection(state.firebase.db,"feedback"),entry);
      else { const messages = getLocal("bb.feedback",[]); messages.push(entry); saveLocal("bb.feedback",messages); }
      closeModal(); toast(t("feedbackThanks"));
    } catch(error) { $("#feedback-error").textContent = `Could not submit feedback: ${error.message}`; }
    return;
  }
  if (form.id === "assistant-form") {
    event.preventDefault();
    const question = new FormData(form).get("question").trim();
    const scheme = schemeById(form.dataset.schemeId);
    const messages = $("#assistant-messages");
    const waiting = document.createElement("div"); waiting.className="assistant-answer"; waiting.textContent="…"; messages.append(waiting);
    try { waiting.textContent = await getAIAnswer(scheme,question); }
    catch(error) { waiting.textContent=error.message; waiting.classList.add("error"); }
    form.reset(); return;
  }
  if (form.id === "admin-form") {
    event.preventDefault();
    if (!adminGuard()) { $("#admin-error").textContent=t("adminOnly"); return; }
    const item = Object.fromEntries(new FormData(form).entries());
    item.id = item.id.toLowerCase();
    try { item.eligibility=JSON.parse(item.eligibility); }
    catch { $("#admin-error").textContent="Eligibility rules must be valid JSON.";return; }
    for(const field of ["benefits","documents","applicationSteps"]) item[field]=item[field].split(/\r?\n/).map(value=>value.trim()).filter(Boolean);
    item.published=item.published==="true";
    item.verifiedAt = item.dataStatus === "verified" ? new Date().toISOString() : null;
    item.sourceName = "Official government source";
    try {
      await state.firebase.setDoc(state.firebase.doc(state.firebase.db,"schemes",item.id),item,{merge:true});
      const index=state.schemes.findIndex(s=>s.id===item.id);
      if(index<0) state.schemes.push(item); else state.schemes[index]={...state.schemes[index],...item};
      closeModal(); renderAdmin(); toast("Scheme record saved as unpublished.");
    } catch(error) { $("#admin-error").textContent=`Could not save scheme: ${error.message}`; }
    return;
  }
});

document.addEventListener("change", async event => {
  const target = event.target;
  if (target.id === "language-select") {
    state.lang=target.value;localStorage.setItem("bb.language",state.lang);applyLanguage();setRoute();return;
  }
  if (["filter-category","filter-state","filter-income","filter-education","filter-age","filter-status","sort-select"].includes(target.id)) { state.directoryPage=1;renderDirectory(); return; }
  if(target.id==="result-category"||target.id==="result-sort") {
    if(target.id==="result-category")state.resultCategory=target.value;
    else state.resultSort=target.value;
    $("#eligibility-results").innerHTML=eligibilityResultsMarkup();
    return;
  }
  if (target.id === "profile-education") {
    $$(".education-extra").forEach(node=>node.classList.toggle("hidden",!["school","diploma","undergraduate","postgraduate"].includes(target.value))); return;
  }
  if(target.dataset.checklistKey) {
    const key=target.dataset.checklistKey;
    state.checklists[key]=target.value;
    saveLocal(`bb.${state.user?.uid||"guest"}.checklists`,state.checklists);
    if(state.firebase&&state.user&&!state.user.uid.startsWith("demo-")) {
      try {
        const id=`${state.user.uid}_${key.split(":")[0]}`;
        await state.firebase.setDoc(state.firebase.doc(state.firebase.db,"documentChecklists",id),{id,userId:state.user.uid,items:state.checklists,updatedAt:new Date().toISOString()},{merge:true});
      } catch(error) { toast(`Could not save document status: ${error.message}`,true); }
    }
    return;
  }
  const trackerRowNode = target.closest("[data-tracker-id]");
  if (trackerRowNode && target.dataset.trackerField) {
    const item=state.tracker.find(row=>row.id===trackerRowNode.dataset.trackerId);
    if (!item) return;
    item[target.dataset.trackerField]=target.value;
    item.updatedAt=new Date().toISOString();
    try { await saveTracker(item); } catch(error) { toast(`Could not update tracker: ${error.message}`,true); }
  }
});

document.addEventListener("input", event => {
  if (event.target.id === "scheme-search") { state.directoryPage=1;renderDirectory(); }
});

$("#clear-filters").addEventListener("click", () => {
  state.directoryPage=1;
  ["filter-category","filter-state","filter-income","filter-education","filter-age","filter-status"].forEach(id=>$("#"+id).value="");
  $("#scheme-search").value="";renderDirectory();
});
$("#empty-clear").addEventListener("click", () => $("#clear-filters").click());
$("#filter-toggle").addEventListener("click", () => {
  const panel=$("#filters-panel");
  const open=panel.classList.toggle("mobile-open");
  $("#filter-toggle").setAttribute("aria-expanded",String(open));
});
$(".mobile-menu").addEventListener("click", () => {
  const nav=$(".main-nav");const open=nav.classList.toggle("open");
  $(".mobile-menu").setAttribute("aria-expanded",String(open));
});
$(".announcement-close").addEventListener("click", () => $(".announcement").remove());
$("#modal-backdrop").addEventListener("click", event => { if(event.target.id==="modal-backdrop")closeModal(); });
document.addEventListener("keydown", event => {
  if (event.key==="Escape" && !$("#modal-backdrop").classList.contains("hidden")) closeModal();
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase()==="k") { event.preventDefault(); location.hash="schemes"; setTimeout(()=>$("#scheme-search").focus(),50); }
});
window.addEventListener("hashchange", () => setRoute());

renderCategories();
renderFeatured();
renderDirectory();
applyLanguage();
updateHeader();
setRoute();
initFirebase();
