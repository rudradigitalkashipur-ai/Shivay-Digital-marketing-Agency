import {
  BlogArticle,
  GalleryItem,
  LanguageCode,
  LocalizedText,
  PortfolioProject,
  ServiceItem,
} from '../types/agency';

export const AGENCY_IMAGES = {
  heroStudio: '/src/assets/images/hero_agency_studio_1796369322188.jpg',
  ecommerceWeb: '/src/assets/images/portfolio_ecommerce_web_1796369321575.jpg',
  videoReels: '/src/assets/images/portfolio_video_reels_1796369323470.jpg',
  brandContent: '/src/assets/images/portfolio_brand_content_1796369323641.jpg',
  teamStrategy: '/src/assets/images/gallery_team_strategy_1796369324954.jpg',
};

export function pickText(text: LocalizedText, lang: LanguageCode): string {
  return text[lang];
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'social',
    number: '01.',
    title: {
      en: 'Social Media Management',
      hi: 'सोशल मीडिया प्रबंधन',
      hinglish: 'Social Media Management',
    },
    subtitle: {
      en: 'Consistent reach, viral hooks, and daily audience engagement across Instagram, YouTube Shorts, and LinkedIn.',
      hi: 'इंस्टाग्राम, यूट्यूब शॉर्ट्स और लिंक्डइन पर नियमित रीच, वायरल हुक्स और सक्रिय ग्राहक जुड़ाव।',
      hinglish:
        'Instagram, YouTube Shorts aur LinkedIn par regular reach, viral hooks aur daily audience engagement.',
    },
    outcome: {
      en: 'Built to turn passive scrollers into warm daily DM and WhatsApp enquiries.',
      hi: 'सामान्य दर्शकों को रोज़मर्रा के DM और व्हाट्सएप लीड्स में बदलने के लिए तैयार।',
      hinglish: 'Passive scrollers ko rozana ke DM aur WhatsApp enquiries mein badalne ke liye design kiya gaya.',
    },
    deliverables: {
      en: [
        'Posts & Educational Carousels',
        'Reels, Short-form Videos & Paid Ads',
        'Poster Scripts, Captions, Thumbnails & Banners',
        'Monthly Content Calendar',
        'Viral Hooks & Retention Scripting',
        'Basic Content Performance Reports',
      ],
      hi: [
        'पोस्ट्स और जानकारीपूर्ण कैरोसेल डिज़ाइन',
        'रील्स, शॉर्ट-फॉर्म वीडियो और पेड विज्ञापन',
        'पोस्टर स्क्रिप्ट, कैप्शन, थंबनेल और बैनर',
        'मासिक कंटेंट कैलेंडर',
        'वायरल हुक्स और रिटेंशन स्क्रिप्टिंग',
        'बेसिक कंटेंट परफॉर्मेंस रिपोर्ट्स',
      ],
      hinglish: [
        'Posts & Educational Carousels',
        'Reels, Short-form Videos & Ads',
        'Poster Scripts, Captions, Thumbnails & Banners',
        'Monthly Content Calendar',
        'Viral Hooks & Retention Scripting',
        'Basic Content Performance Reports',
      ],
    },
  },
  {
    id: 'content',
    number: '02.',
    title: {
      en: 'Content Creation',
      hi: 'कंटेंट क्रिएशन स्टूडियो',
      hinglish: 'Content Creation',
    },
    subtitle: {
      en: 'Complete written, visual, and digital product assets—from logos and UGC ads to full online courses.',
      hi: 'लोगो और UGC विज्ञापनों से लेकर ई-बुक, सर्टिफिकेट और ऑनलाइन कोर्स तक संपूर्ण क्रिएटिव सामग्री।',
      hinglish:
        'Logo aur UGC ads se lekar eBooks, certificates aur complete online courses tak har digital asset.',
    },
    outcome: {
      en: 'Gives your brand cohesive authority across print, PDFs, video, and digital education.',
      hi: 'प्रिंट, PDF, वीडियो और डिजिटल कोर्स में आपके ब्रांड को विश्वसनीय और पेशेवर पहचान देता है।',
      hinglish: 'Print, PDFs, video aur digital courses mein aapke brand ko premium aur trusted look deta hai.',
    },
    deliverables: {
      en: [
        'SEO Blogs & Industry Articles',
        'Logo, Brochure & Reusable Template Design',
        'UGC Videos & High-Converting Ad Creatives',
        'EBooks & Business Content Writing',
        'Branded PDFs & Completion Certificates',
        'AI Avatars & Custom Graphic Design',
        'Monthly Performance Reports',
        'Online Course Creation & Curriculum Structuring',
      ],
      hi: [
        'SEO ब्लॉग्स और बिज़नेस लेख',
        'लोगो, ब्रोशर और टेम्पलेट डिज़ाइन',
        'UGC वीडियो और हाई-कन्वर्टिंग विज्ञापन',
        'ई-बुक्स और बिज़नेस कंटेंट राइटिंग',
        'ब्रांडेड PDF और प्रमाणपत्र (Certificates)',
        'AI अवतार और ग्राफिक डिज़ाइन',
        'मासिक रिपोर्ट्स और विश्लेषण',
        'ऑनलाइन कोर्स निर्माण और संरचना',
      ],
      hinglish: [
        'SEO Blogs & Articles',
        'Logo, Brochure & Template Design',
        'UGC Videos & High-Converting Ads',
        'EBooks & Business Content Writing',
        'Branded PDFs & Certificates',
        'AI Avatars & Graphic Design',
        'Monthly Reports',
        'Online Course Creation',
      ],
    },
  },
  {
    id: 'web',
    number: '03.',
    title: {
      en: 'Web Agency Services',
      hi: 'वेब एजेंसी सेवाएं',
      hinglish: 'Web Agency Services',
    },
    subtitle: {
      en: 'Mobile-first websites, e-commerce storefronts, and responsive web apps engineered for Android & desktop speed.',
      hi: 'एंड्रॉइड और डेस्कटॉप पर तेज़ी से चलने वाली बिज़नेस वेबसाइट्स, ई-कॉमर्स स्टोर और कस्टम वेब ऐप्स।',
      hinglish:
        'Android smartphones aur desktop par super fast chalne wali websites, ecommerce stores aur custom web apps.',
    },
    outcome: {
      en: 'Fast static or full-stack web experiences with built-in AI lead capture and smart search.',
      hi: 'इन-बिल्ट AI लीड कैप्चर और स्मार्ट सर्च के साथ तेज़ व भरोसेमंद वेब अनुभव।',
      hinglish: 'Built-in AI lead capture aur powerful search ke saath lightweight, conversion-focused web apps.',
    },
    deliverables: {
      en: [
        'Business & E-Commerce Websites',
        'Custom Web Apps & Self-Care Apps',
        'AI Lead Capture Funnels',
        'Powerful Search & Product Recommendation Engines',
        'Ongoing Website Maintenance & Speed Optimization',
      ],
      hi: [
        'बिज़नेस और ई-कॉमर्स वेबसाइट्स',
        'वेब ऐप्स और सेल्फ-केयर ऐप्स',
        'AI लीड कैप्चर सिस्टम',
        'पावरफुल सर्च और स्मार्ट रिकमेंडेशन',
        'वेबसाइट मेंटेनेंस और स्पीड ऑप्टिमाइजेशन',
      ],
      hinglish: [
        'Business & Ecommerce Websites',
        'Web Apps & Self-Care Apps',
        'AI Lead Capture Forms',
        'Powerful Search & Recommendation',
        'Website Maintenance & Optimization',
      ],
    },
  },
  {
    id: 'automation',
    number: '04.',
    title: {
      en: 'Automation & Chatbots',
      hi: 'ऑटोमेशन और चैटबॉट्स',
      hinglish: 'Automation & Chatbots',
    },
    subtitle: {
      en: '24/7 customer enquiry handling, WhatsApp support, and workflow automation so zero leads go cold.',
      hi: '24/7 ग्राहक पूछताछ प्रबंधन, व्हाट्सएप सपोर्ट और बिज़नेस वर्कफ़्लो ऑटोमेशन ताकि कोई लीड न छूटे।',
      hinglish:
        '24/7 customer message automation, WhatsApp support aur workflow setup taaki ek bhi lead miss na ho.',
    },
    outcome: {
      en: 'Includes Personal Chatbot capabilities for FAQs, Daily Enquiries, and live Agent Chatbot handoffs.',
      hi: 'FAQ उत्तर, दैनिक पूछताछ (Daily Enquiry) और एजेंट चैटबॉट जैसी व्यक्तिगत चैटबॉट सुविधाएं शामिल।',
      hinglish: 'Personal Chatbot features: FAQ bot, Daily Enquiry capture aur Agent Chatbot handoff included.',
    },
    deliverables: {
      en: [
        'Customer Message & Enquiry Automation',
        'Automated WhatsApp Business Support',
        'Instant Lead Capture & Qualification',
        'Automated Email Follow-ups & Drip Sequences',
        'Live Data Reporting & CRM Sync',
        'End-to-End Business Workflow Automation',
        'Personal Chatbot Suite: FAQ, Daily Enquiry & Agent Chatbot',
      ],
      hi: [
        'ग्राहक संदेश और पूछताछ ऑटोमेशन',
        'ऑटोमेटेड व्हाट्सएप सपोर्ट',
        'लीड कैप्चर और क्वालिफिकेशन',
        'ऑटोमेटेड ईमेल फॉलो-अप्स',
        'डेटा रिपोर्टिंग और लीड ट्रैकिंग',
        'बिज़नेस वर्कफ़्लो ऑटोमेशन',
        'पर्सनल चैटबॉट: FAQ, दैनिक पूछताछ और एजेंट चैटबॉट',
      ],
      hinglish: [
        'Customer Msg & Enquiry Automation',
        'WhatsApp Support Automation',
        'Lead Capture & Qualification',
        'Email Follow-ups & Sequences',
        'Data Reporting & Dashboards',
        'Business Workflow Automation',
        'Personal Chatbot: FAQ, Daily Enquiry & Agent Chatbot',
      ],
    },
  },
  {
    id: 'seo',
    number: '05.',
    title: {
      en: 'Business Setup & SEO',
      hi: 'बिज़नेस सेटअप और SEO',
      hinglish: 'Business Setup & SEO',
    },
    subtitle: {
      en: 'Foundational local visibility so nearby and search-driven customers discover and message you directly.',
      hi: 'स्थानीय खोज और गूगल पर मजबूत उपस्थिति ताकि ग्राहक सीधे आपसे जुड़ सकें और कॉल कर सकें।',
      hinglish:
        'Local search aur Google par strong visibility taaki customers aapko easily dhoondh kar contact karein.',
    },
    outcome: {
      en: 'Turns local searches and Maps clicks into direct phone calls and WhatsApp conversations.',
      hi: 'लोकल सर्च और गूगल मैप्स क्लिक्स को सीधे फोन कॉल और व्हाट्सएप पूछताछ में बदलता है।',
      hinglish: 'Local Google searches aur Maps views ko direct calls aur WhatsApp leads mein convert karta hai.',
    },
    deliverables: {
      en: [
        'Official WhatsApp Business Catalog & Profile Setup',
        'Google Business Account Verification & Optimization',
        'Basic SEO (On-Page Customer Lead Generation)',
        'Mobile Speed, Meta Tags & Local Schema Hygiene',
      ],
      hi: [
        'व्हाट्सएप बिज़नेस प्रोफाइल और कैटलॉग सेटअप',
        'गूगल बिज़नेस अकाउंट सेटअप और ऑप्टिमाइजेशन',
        'बेसिक SEO (ऑन-पेज ग्राहक लीड जनरेशन)',
        'मोबाइल स्पीड और सर्च मेटाडेटा सुधार',
      ],
      hinglish: [
        'WhatsApp Business Setup & Catalog',
        'Google Business Account Setup',
        'Basic SEO (On-page Customer Lead Generation)',
        'Search Meta Tags & Local Ranking Hygiene',
      ],
    },
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'proj-aura-ecom',
    category: 'web',
    clientType: {
      en: 'D2C Home & Lifestyle Store',
      hi: 'D2C होम और लाइफस्टाइल स्टोर',
      hinglish: 'D2C Home & Lifestyle Store',
    },
    title: {
      en: 'Mobile-First E-Commerce Storefront & Smart Search',
      hi: 'मोबाइल-फर्स्ट ई-कॉमर्स स्टोर और स्मार्ट सर्च',
      hinglish: 'Mobile-First Ecommerce Store & Smart Search',
    },
    problem: {
      en: 'Customers abandoned slow pages on Android devices and struggled to find matching items.',
      hi: 'एंड्रॉइड फोन पर धीमे पेज लोड होने के कारण ग्राहक खरीदारी बीच में छोड़ देते थे।',
      hinglish: 'Android phones par slow page speed ki wajah se customers checkout se pehle exit kar rahe the.',
    },
    solution: {
      en: 'Built a lightweight e-commerce web app with instant product search, recommendation shelves, and one-tap WhatsApp order confirmation.',
      hi: 'त्वरित सर्च, स्मार्ट प्रोडक्ट सुझाव और वन-टैप व्हाट्सएप ऑर्डर कन्फर्मेशन के साथ हल्का ई-कॉमर्स वेब ऐप तैयार किया।',
      hinglish:
        'Fast product search, smart recommendations aur one-tap WhatsApp order flow ke saath lightweight web app banaya.',
    },
    metricValue: '+210%',
    metricLabel: {
      en: 'Mobile Checkout Completions',
      hi: 'मोबाइल ऑर्डर पूर्ण होने की दर',
      hinglish: 'Mobile Checkout Completions',
    },
    secondaryMetric: {
      en: '1.1s mobile load · 38% repeat visitors',
      hi: '1.1s मोबाइल लोड · 38% रिपीट ग्राहक',
      hinglish: '1.1s mobile load · 38% repeat visitors',
    },
    deliverables: {
      en: ['Ecommerce Web App', 'Search & Recommendation', 'WhatsApp Order Sync'],
      hi: ['ई-कॉमर्स वेब ऐप', 'स्मार्ट सर्च', 'व्हाट्सएप ऑर्डर सिंक'],
      hinglish: ['Ecommerce Web App', 'Smart Search', 'WhatsApp Order Sync'],
    },
    imageUrl: AGENCY_IMAGES.ecommerceWeb,
  },
  {
    id: 'proj-reels-clinic',
    category: 'social',
    clientType: {
      en: 'Wellness & Self-Care Brand',
      hi: 'वेलनेस और सेल्फ-केयर ब्रांड',
      hinglish: 'Wellness & Self-Care Brand',
    },
    title: {
      en: '90-Day Viral Reels Engine & Content Calendar',
      hi: '90-दिन का वायरल रील्स इंजन और कंटेंट कैलेंडर',
      hinglish: '90-Day Viral Reels Engine & Calendar',
    },
    problem: {
      en: 'Irregular posting and low video retention kept organic reach flat despite quality services.',
      hi: 'अनियमित पोस्टिंग और कमजोर वीडियो हुक्स के कारण ऑर्गेनिक रीच रुकी हुई थी।',
      hinglish: 'Irregular posting aur weak video hooks ki wajah se organic reach grow nahi ho rahi thi.',
    },
    solution: {
      en: 'Deployed scripted short-form Reels with 3-second viral hooks, cohesive carousel templates, and monthly performance tracking.',
      hi: '3-सेकंड वायरल हुक्स वाली रील्स, कैरोसेल टेम्पलेट्स और मासिक परफॉर्मेंस रिपोर्ट्स लागू कीं।',
      hinglish: '3-second viral hooks ke saath scripted Reels, carousels aur monthly reporting system launch kiya.',
    },
    metricValue: '420K+',
    metricLabel: {
      en: 'Organic Monthly Reel Views',
      hi: 'मासिक ऑर्गेनिक रील्स व्यूज़',
      hinglish: 'Monthly Organic Reel Views',
    },
    secondaryMetric: {
      en: '145+ qualified DM enquiries / month',
      hi: '145+ योग्य DM पूछताछ / माह',
      hinglish: '145+ qualified DM enquiries / month',
    },
    deliverables: {
      en: ['Reels & Short-form Videos', 'Viral Hooks & Scripts', 'Monthly Content Calendar'],
      hi: ['रील्स और शॉर्ट वीडियो', 'वायरल हुक्स', 'मासिक कैलेंडर'],
      hinglish: ['Reels & Short Videos', 'Viral Hooks', 'Monthly Calendar'],
    },
    imageUrl: AGENCY_IMAGES.videoReels,
  },
  {
    id: 'proj-brand-academy',
    category: 'content',
    clientType: {
      en: 'Skill Training & EdTech Coach',
      hi: 'स्किल ट्रेनिंग और एडटेक कोच',
      hinglish: 'Skill Training & EdTech Coach',
    },
    title: {
      en: 'Brand Identity, E-Book Funnel & Online Course Kit',
      hi: 'ब्रांड पहचान, ई-बुक फनल और ऑनलाइन कोर्स किट',
      hinglish: 'Brand Kit, EBook Funnel & Course Launch',
    },
    problem: {
      en: 'Course launches lacked visual consistency, digital certificates, and structured lead magnets.',
      hi: 'कोर्स लॉन्च में एकसमान ब्रांडिंग, डिजिटल प्रमाणपत्र और आकर्षक ई-बुक की कमी थी।',
      hinglish: 'Course launches mein professional brand kit, PDFs aur digital certificates missing the.',
    },
    solution: {
      en: 'Designed a complete logo and brochure system, downloadable PDF eBook, AI presenter avatars, and automated completion certificates.',
      hi: 'संपूर्ण लोगो-ब्रोशर सिस्टम, PDF ई-बुक, AI अवतार वीडियो और ऑटोमेटेड सर्टिफिकेट्स तैयार किए।',
      hinglish: 'Custom logo, brochure, downloadable eBook, AI avatar lessons aur certificate kit design ki.',
    },
    metricValue: '1,400+',
    metricLabel: {
      en: 'E-Book & Course Downloads',
      hi: 'ई-बुक और कोर्स डाउनलोड्स',
      hinglish: 'EBook & Course Downloads',
    },
    secondaryMetric: {
      en: '3.2x webinar sign-up rate',
      hi: '3.2 गुना वेबिनार रजिस्ट्रेशन',
      hinglish: '3.2x webinar sign-up rate',
    },
    deliverables: {
      en: ['Logo & Brochure', 'EBooks & Certificates', 'Online Course Creation'],
      hi: ['लोगो और ब्रोशर', 'ई-बुक और सर्टिफिकेट', 'ऑनलाइन कोर्स'],
      hinglish: ['Logo & Brochure', 'EBooks & Certificates', 'Online Course Kit'],
    },
    imageUrl: AGENCY_IMAGES.brandContent,
  },
  {
    id: 'proj-whatsapp-bot',
    category: 'automation',
    clientType: {
      en: 'Multi-Branch Service Clinic',
      hi: 'मल्टी-ब्रांच सर्विस क्लिनिक',
      hinglish: 'Multi-Branch Service Clinic',
    },
    title: {
      en: '24/7 WhatsApp Enquiry & Lead Qualification Chatbot',
      hi: '24/7 व्हाट्सएप पूछताछ और लीड क्वालिफिकेशन चैटबॉट',
      hinglish: '24/7 WhatsApp Enquiry & Qualification Bot',
    },
    problem: {
      en: 'Front-desk teams missed 40% of evening enquiries, causing leads to book with competitors.',
      hi: 'शाम के समय आने वाली 40% पूछताछ बिना जवाब के छूट जाती थी।',
      hinglish: 'Evening aur weekend ki 40% enquiries miss ho rahi thi kyunki manual reply slow tha.',
    },
    solution: {
      en: 'Configured FAQ + Daily Enquiry chatbots on WhatsApp with automatic Google Sheet logging, email follow-ups, and live agent handoff.',
      hi: 'व्हाट्सएप पर FAQ और दैनिक पूछताछ चैटबॉट लगाया जो ऑटोमेटिक डेटा रिपोर्टिंग और ईमेल फॉलो-अप करता है।',
      hinglish:
        'WhatsApp par FAQ + Daily Enquiry chatbot lagaya jo automatic data reporting aur email follow-up karta hai.',
    },
    metricValue: '94%',
    metricLabel: {
      en: 'Enquiries Answered Under 45s',
      hi: '45 सेकंड में उत्तर दर',
      hinglish: 'Enquiries Answered Under 45s',
    },
    secondaryMetric: {
      en: '18 hrs/week staff time saved',
      hi: 'प्रति सप्ताह 18 घंटे की बचत',
      hinglish: '18 hrs/week staff time saved',
    },
    deliverables: {
      en: ['WhatsApp Support Bot', 'Lead Qualification', 'Email Follow-ups'],
      hi: ['व्हाट्सएप बॉट', 'लीड क्वालिफिकेशन', 'ईमेल फॉलो-अप'],
      hinglish: ['WhatsApp Bot', 'Lead Qualification', 'Email Follow-ups'],
    },
  },
  {
    id: 'proj-local-seo',
    category: 'seo',
    clientType: {
      en: 'Regional Retail & Consultancy',
      hi: 'रीजनल रिटेल और कंसल्टेंसी',
      hinglish: 'Regional Retail & Consultancy',
    },
    title: {
      en: 'Google Business Setup & On-Page Local SEO Sprint',
      hi: 'गूगल बिज़नेस सेटअप और ऑन-पेज लोकल SEO',
      hinglish: 'Google Business & On-Page Local SEO',
    },
    problem: {
      en: 'Invisible on local Google Maps searches despite strong offline reputation.',
      hi: 'अच्छी ऑफलाइन साख के बावजूद गूगल मैप्स सर्च में बिज़नेस नहीं दिखता था।',
      hinglish: 'Strong offline reputation ke baad bhi Google Maps aur local search par business rank nahi kar raha tha.',
    },
    solution: {
      en: 'Verified Google Business Profile, linked WhatsApp Business catalog, and published keyword-mapped service pages with clean on-page SEO.',
      hi: 'गूगल बिज़नेस प्रोफाइल वेरिफिकेशन, व्हाट्सएप बिज़नेस कैटलॉग और ऑन-पेज SEO पेज लाइव किए।',
      hinglish:
        'Google Business profile verify ki, WhatsApp Business catalog joda aur on-page SEO service pages optimize kiye.',
    },
    metricValue: '+165%',
    metricLabel: {
      en: 'Google Maps Calls & Direction Clicks',
      hi: 'गूगल मैप्स कॉल और विज़िट में वृद्धि',
      hinglish: 'Google Maps Calls & Clicks',
    },
    secondaryMetric: {
      en: 'Top-3 local pack in 60 days',
      hi: '60 दिनों में टॉप-3 लोकल रैंकिंग',
      hinglish: 'Top-3 local ranking in 60 days',
    },
    deliverables: {
      en: ['Google Business Account', 'WhatsApp Business Setup', 'On-Page SEO'],
      hi: ['गूगल बिज़नेस अकाउंट', 'व्हाट्सएप बिज़नेस', 'ऑन-पेज SEO'],
      hinglish: ['Google Business Setup', 'WhatsApp Business', 'On-Page SEO'],
    },
    imageUrl: AGENCY_IMAGES.teamStrategy,
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-studio',
    category: 'studio',
    title: {
      en: 'Shivay Digital Workspace & Campaign War Room',
      hi: 'शिवाय डिजिटल स्टूडियो और कैंपेन प्लानिंग रूम',
      hinglish: 'Shivay Digital Studio & Campaign Room',
    },
    caption: {
      en: 'Weekly sprint planning across content, web performance, and automation teams.',
      hi: 'कंटेंट, वेब परफॉर्मेंस और ऑटोमेशन टीमों के बीच साप्ताहिक रणनीति सत्र।',
      hinglish: 'Content, web speed aur automation teams ke beech weekly strategy planning.',
    },
    imageUrl: AGENCY_IMAGES.heroStudio,
    formatLabel: { en: 'Studio', hi: 'स्टूडियो', hinglish: 'Studio' },
  },
  {
    id: 'gal-web',
    category: 'web',
    title: {
      en: 'Responsive E-Commerce & Android Web App UI',
      hi: 'रिस्पॉन्सिव ई-कॉमर्स और एंड्रॉइड वेब ऐप UI',
      hinglish: 'Responsive Ecommerce & Android UI',
    },
    caption: {
      en: 'Clean mobile-first storefronts built for instant tap navigation and fast loading.',
      hi: 'तेज़ लोडिंग और आसान मोबाइल नेविगेशन के लिए डिज़ाइन किए गए स्टोरफ्रंट्स।',
      hinglish: 'Fast loading aur thumb-friendly navigation ke liye design kiye gaye mobile storefronts.',
    },
    imageUrl: AGENCY_IMAGES.ecommerceWeb,
    formatLabel: { en: 'Web & Mobile', hi: 'वेब और मोबाइल', hinglish: 'Web & Mobile' },
  },
  {
    id: 'gal-reels',
    category: 'social',
    title: {
      en: 'Short-Form Reels & UGC Production Rig',
      hi: 'शॉर्ट-फॉर्म रील्स और UGC वीडियो प्रोडक्शन सेटअप',
      hinglish: 'Short-Form Reels & UGC Studio Setup',
    },
    caption: {
      en: 'Dedicated vertical video lighting and audio setup for crisp founder & UGC ads.',
      hi: 'क्रिएटिव रील्स और UGC विज्ञापनों के लिए वर्टिकल वीडियो लाइटिंग व ऑडियो सेटअप।',
      hinglish: 'Crisp Reels aur founder UGC ads ke liye vertical video lighting aur studio setup.',
    },
    imageUrl: AGENCY_IMAGES.videoReels,
    formatLabel: { en: 'Reels Studio', hi: 'रील्स स्टूडियो', hinglish: 'Reels Studio' },
  },
  {
    id: 'gal-brand',
    category: 'brand',
    title: {
      en: 'Brand Guidelines, Brochures & Typography Systems',
      hi: 'ब्रांड गाइडलाइंस, ब्रोशर और टाइपोग्राफी सिस्टम',
      hinglish: 'Brand Guidelines, Brochures & Kits',
    },
    caption: {
      en: 'Logo marks, print brochures, eBook covers, and reusable social media templates.',
      hi: 'लोगो, प्रिंट ब्रोशर, ई-बुक कवर और सोशल मीडिया टेम्पलेट डिज़ाइन।',
      hinglish: 'Logos, print brochures, eBook layouts aur reusable social templates.',
    },
    imageUrl: AGENCY_IMAGES.brandContent,
    formatLabel: { en: 'Brand Print', hi: 'ब्रांड प्रिंट', hinglish: 'Brand Print' },
  },
  {
    id: 'gal-strategy',
    category: 'studio',
    title: {
      en: 'Client Funnel Review & SEO Analytics Session',
      hi: 'क्लाइंट फनल समीक्षा और SEO विश्लेषण सत्र',
      hinglish: 'Client Funnel Review & SEO Analytics',
    },
    caption: {
      en: 'Monthly metrics check-ins tracking organic search clicks and WhatsApp conversion rates.',
      hi: 'ऑर्गेनिक सर्च क्लिक्स और व्हाट्सएप रूपांतरण दरों की मासिक समीक्षा।',
      hinglish: 'Organic search clicks aur WhatsApp conversion rates ki monthly review meeting.',
    },
    imageUrl: AGENCY_IMAGES.teamStrategy,
    formatLabel: { en: 'Analytics', hi: 'एनालिटिक्स', hinglish: 'Analytics' },
  },
  {
    id: 'gal-system-ui',
    category: 'brand',
    title: {
      en: 'Daily Solutions Visual Identity & Color System',
      hi: 'डेली सॉल्यूशंस विज़ुअल पहचान और कलर सिस्टम',
      hinglish: 'Daily Solutions Visual & Color System',
    },
    caption: {
      en: 'High-contrast cobalt, slate, and warm amber palette tested for light & dark Android displays.',
      hi: 'लाइट और डार्क एंड्रॉइड स्क्रीन के लिए उच्च-कंट्रास्ट कोबाल्ट और एम्बर पैलेट।',
      hinglish: 'Light aur dark Android screens ke liye high-contrast cobalt, slate aur amber palette.',
    },
    palette: ['#1D4ED8', '#0F172A', '#D97706', '#16A34A', '#F8FAFC'],
    formatLabel: { en: 'Design System', hi: 'डिज़ाइन सिस्टम', hinglish: 'Design System' },
  },
];

export const SEO_BLOGS: BlogArticle[] = [
  {
    id: 'blog-whatsapp-automation',
    category: {
      en: 'Automation & Chatbots',
      hi: 'ऑटोमेशन और चैटबॉट्स',
      hinglish: 'Automation & Chatbots',
    },
    readTime: { en: '4 min read', hi: '4 मिनट पठन', hinglish: '4 min read' },
    date: { en: 'December 2026', hi: 'दिसंबर 2026', hinglish: 'December 2026' },
    title: {
      en: 'How WhatsApp Enquiry Automation Recovers 35% of Missed Daily Leads',
      hi: 'व्हाट्सएप पूछताछ ऑटोमेशन कैसे 35% छूटे हुए दैनिक ग्राहकों को वापस लाता है',
      hinglish: 'WhatsApp Enquiry Automation Kaise 35% Missed Daily Leads Ko Recover Karta Hai',
    },
    excerpt: {
      en: 'Most local businesses lose warm prospects after 7 PM. Here is how an FAQ + Daily Enquiry chatbot qualifies leads automatically before human handoff.',
      hi: 'ज़्यादातर बिज़नेस शाम 7 बजे के बाद आने वाले ग्राहकों को खो देते हैं। जानिए कैसे एक FAQ और दैनिक पूछताछ चैटबॉट लीड्स को ऑटोमेटिक सेव करता है।',
      hinglish:
        'Zyadatar businesses shaam ke baad aane wale prospects miss kar dete hain. Jaaniye kaise FAQ + Daily Enquiry bot leads qualify karta hai.',
    },
    body: {
      en: [
        'Speed-to-lead is the single biggest conversion lever for Indian SMBs and service brands. When a customer clicks an Instagram Reel or Google Maps button, they expect an answer within two minutes—not the next morning.',
        'At Shivay Digital Marketing Agency (Daily Solutions Agency), our Automation & Chatbots setup starts with three layers: an instant FAQ menu for pricing and timings, a Daily Enquiry qualifier that collects name and requirement, and a clean Agent Chatbot handoff when human closing is needed.',
        'Paired with automated email follow-ups and Google Sheet reporting, founders start every morning with an organized list of qualified prospects instead of scrolling through 80 unread chats.',
      ],
      hi: [
        'छोटे और मध्यम बिज़नेस के लिए ग्राहक को तेज़ी से जवाब देना सबसे बड़ा ग्रोथ मंत्र है। जब कोई व्यक्ति इंस्टाग्राम रील या गूगल मैप्स से मैसेज करता है, तो वह तुरंत उत्तर की उम्मीद करता है।',
        'शिवाय डिजिटल मार्केटिंग एजेंसी (डेली सॉल्यूशंस एजेंसी) में हम तीन-स्तरीय चैटबॉट लगाते हैं: कीमत और समय बताने वाला FAQ बॉट, ग्राहक की ज़रूरत समझने वाला दैनिक पूछताछ बॉट, और ज़रूरत पड़ने पर लाइव एजेंट हैंडऑफ।',
        'ईमेल फॉलो-अप और ऑटोमेटिक डेटा रिपोर्टिंग के साथ, आपको हर सुबह व्यवस्थित लीड्स की पूरी सूची तैयार मिलती है।',
      ],
      hinglish: [
        'Fast reply karna kisi bhi Indian service brand ya store ke liye sabse bada conversion secret hai. Jab customer Reel ya Google Maps se message karta hai, toh woh 1–2 minute mein response chahta hai.',
        'Shivay Digital Marketing Agency (Daily Solutions Agency) mein hum 3-layer chatbot set karte hain: instant FAQ menu, Daily Enquiry qualifier jo naam aur budget note karta hai, aur complex queries ke liye live Agent Chatbot handoff.',
        'Automated email follow-ups aur live data reporting ke saath aapko har subah qualified leads ki clean list milti hai.',
      ],
    },
    relatedService: 'automation',
    imageUrl: AGENCY_IMAGES.teamStrategy,
  },
  {
    id: 'blog-reels-viral-hooks',
    category: {
      en: 'Social Media & Content',
      hi: 'सोशल मीडिया और कंटेंट',
      hinglish: 'Social Media & Content',
    },
    readTime: { en: '5 min read', hi: '5 मिनट पठन', hinglish: '5 min read' },
    date: { en: 'November 2026', hi: 'नवंबर 2026', hinglish: 'November 2026' },
    title: {
      en: 'Why Monthly Content Calendars & 3-Second Viral Hooks Beat Random Posting',
      hi: 'रैंडम पोस्टिंग की तुलना में मासिक कंटेंट कैलेंडर और 3-सेकंड वायरल हुक्स क्यों बेहतर हैं',
      hinglish: 'Random Posting Se Behtar Kyun Hain Monthly Content Calendars Aur 3-Second Viral Hooks',
    },
    excerpt: {
      en: 'Consistent poster scripts, thumbnails, and UGC short-form ads build trust faster when mapped to a structured monthly calendar.',
      hi: 'जब पोस्टर स्क्रिप्ट, थंबनेल और UGC शॉर्ट वीडियो को एक मासिक कैलेंडर के अनुसार चलाया जाता है, तो ब्रांड विश्वास तेज़ी से बढ़ता है।',
      hinglish:
        'Jab poster scripts, thumbnails aur UGC ads ek structured monthly calendar ke hisaab se chalte hain, toh reach aur trust dono multiply hote hain.',
    },
    body: {
      en: [
        'Posting once every two weeks leaves algorithms guessing who your audience is. A structured Monthly Content Calendar balances educational carousels, relatable Reels, and direct offer ads.',
        'The first three seconds of every Reel determine 70% of your watch time. Our scripting workflow pairs pattern-interrupt visual thumbnails with crisp Hinglish or English hooks that speak directly to a buyer pain point.',
        'Every month ends with a transparent Basic Content Performance Report showing which hooks drove profile visits, saves, and WhatsApp clicks.',
      ],
      hi: [
        'महीने में कभी-कभार पोस्ट करने से एल्गोरिदम आपके सही दर्शकों को नहीं पहचान पाता। एक व्यवस्थित मासिक कंटेंट कैलेंडर कैरोसेल, रील्स और विज्ञापन वीडियो के बीच संतुलन बनाता है।',
        'हर रील के शुरुआती तीन सेकंड तय करते हैं कि दर्शक पूरा वीडियो देखेगा या स्क्रॉल करेगा। हम स्पष्ट थंबनेल और सटीक हुक्स तैयार करते हैं।',
        'महीने के अंत में मिलने वाली परफॉर्मेंस रिपोर्ट बताती है कि किन पोस्ट्स से सबसे ज़्यादा प्रोफाइल विज़िट और लीड्स आए।',
      ],
      hinglish: [
        'Kabhi-kabhi random post karne se Instagram aur YouTube algorithm confuse rehta hai. Ek proper Monthly Content Calendar educational carousels, engaging Reels aur offer ads ko balance karta hai.',
        'Har Reel ke pehle 3 seconds 70% retention decide karte hain. Hum crisp thumbnails aur problem-focused hooks likhte hain jo viewers ko rok lein.',
        'Har month ke end mein clear Performance Report dikhati hai ki kis hook se sabse zyada saves aur WhatsApp clicks aaye.',
      ],
    },
    relatedService: 'social',
    imageUrl: AGENCY_IMAGES.videoReels,
  },
  {
    id: 'blog-onpage-seo-mobile',
    category: {
      en: 'Web & Local SEO',
      hi: 'वेब और लोकल SEO',
      hinglish: 'Web & Local SEO',
    },
    readTime: { en: '4 min read', hi: '4 मिनट पठन', hinglish: '4 min read' },
    date: { en: 'November 2026', hi: 'नवंबर 2026', hinglish: 'November 2026' },
    title: {
      en: 'On-Page SEO & Google Business Setup Checklist for Mobile-First Businesses',
      hi: 'मोबाइल-फर्स्ट बिज़नेस के लिए ऑन-पेज SEO और गूगल बिज़नेस सेटअप चेकलिस्ट',
      hinglish: 'Mobile-First Businesses Ke Liye On-Page SEO & Google Business Checklist',
    },
    excerpt: {
      en: 'Lightweight web architecture, clean local schema, and optimized Google Business categories bring free organic leads without ad fatigue.',
      hi: 'हल्की वेबसाइट संरचना, सही लोकल मेटाडेटा और ऑप्टिमाइज्ड गूगल बिज़नेस कैटेगरी बिना अतिरिक्त विज्ञापन खर्च के मुफ्त लीड्स लाती हैं।',
      hinglish:
        'Lightweight web architecture, clean meta tags aur optimized Google Business profile bina extra ad spend ke free organic leads laati hai.',
    },
    body: {
      en: [
        'Paid ads stop the day your budget pauses, whereas On-Page SEO and a verified Google Business Account compound month after month.',
        'Start by ensuring every service page loads cleanly under 1.5 seconds on Android 4G connections, uses clear H1/H2 headings in your customer language, and embeds direct WhatsApp or Free Audit CTAs.',
        'Combine your website with active Google Business updates, service catalogs, and multi-language blog articles to rank across English and regional Hindi/Hinglish searches.',
      ],
      hi: [
        'पेड विज्ञापन बजट रुकते ही बंद हो जाते हैं, जबकि ऑन-पेज SEO और गूगल बिज़नेस अकाउंट हर महीने लगातार नए ग्राहक लाते हैं।',
        'सुनिश्चित करें कि आपकी वेबसाइट एंड्रॉइड मोबाइल पर 1.5 सेकंड से कम समय में खुले, स्पष्ट शीर्षक हों और सीधे व्हाट्सएप संपर्क बटन उपलब्ध हों।',
        'नियमित SEO ब्लॉग्स और गूगल बिज़नेस अपडेट्स से आप अंग्रेजी और हिंदी दोनों खोज परिणामों में आगे आ सकते हैं।',
      ],
      hinglish: [
        'Paid ads budget khatam hote hi ruk jaate hain, lekin On-Page SEO aur Google Business Profile mahine dar mahine free leads laate rehte hain.',
        'Make sure aapki website Android 4G par 1.5s mein open ho, clean H1/H2 headings hon aur har page par direct WhatsApp ya Free Audit button ho.',
        'Multi-language SEO blogs aur active Google Business posts aapko English aur regional Hindi/Hinglish searches dono mein rank karne mein help karte hain.',
      ],
    },
    relatedService: 'seo',
    imageUrl: AGENCY_IMAGES.ecommerceWeb,
  },
];
