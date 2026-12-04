import { LanguageCode } from '../types/agency';

export interface TranslationBundle {
  brand: {
    shortName: string;
    fullName: string;
    akaName: string;
    tagline: string;
  };
  nav: {
    home: string;
    about: string;
    services: string;
    portfolio: string;
    gallery: string;
    contact: string;
    privacy: string;
    terms: string;
    more: string;
    freeAudit: string;
    darkMode: string;
    lightMode: string;
    langAuto: string;
  };
  hero: {
    kicker: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    whatsappCta: string;
    proofMetrics: Array<{ value: string; label: string }>;
  };
  home: {
    servicesTitle: string;
    servicesSubtitle: string;
    viewAllServices: string;
    portfolioTitle: string;
    portfolioSubtitle: string;
    viewFullPortfolio: string;
    auditBannerTitle: string;
    auditBannerText: string;
    blogTitle: string;
    blogSubtitle: string;
    readArticle: string;
  };
  about: {
    title: string;
    lead: string;
    storyHeading: string;
    storyParagraphs: string[];
    dualIdentityTitle: string;
    dualIdentityText: string;
    processTitle: string;
    processSteps: Array<{ number: string; title: string; desc: string }>;
    valuesTitle: string;
    values: Array<{ title: string; desc: string }>;
  };
  servicesPage: {
    title: string;
    lead: string;
    deliverablesHeading: string;
    requestProposal: string;
    chatbotHeading: string;
    chatbotSubheading: string;
    chatbotTabs: {
      faq: string;
      enquiry: string;
      agent: string;
    };
    chatbotDemoMessages: {
      faq: Array<{ sender: 'user' | 'bot'; text: string }>;
      enquiry: Array<{ sender: 'user' | 'bot'; text: string }>;
      agent: Array<{ sender: 'user' | 'bot'; text: string }>;
    };
  };
  portfolioPage: {
    title: string;
    lead: string;
    filterAll: string;
    problemLabel: string;
    solutionLabel: string;
    deliverablesLabel: string;
    ctaProposal: string;
  };
  galleryPage: {
    title: string;
    lead: string;
    filters: {
      all: string;
      brand: string;
      social: string;
      web: string;
      studio: string;
    };
    closePreview: string;
  };
  contactPage: {
    title: string;
    lead: string;
    formTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    serviceLabel: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    successTitle: string;
    successText: string;
    sendAnother: string;
    directTitle: string;
    whatsappDirect: string;
    emailLabelDirect: string;
    phoneLabelDirect: string;
    hoursLabel: string;
    hoursValue: string;
    locationLabel: string;
    locationValue: string;
  };
  auditForm: {
    title: string;
    subtitle: string;
    businessName: string;
    businessPlaceholder: string;
    contactName: string;
    contactPlaceholder: string;
    phone: string;
    phonePlaceholder: string;
    email: string;
    emailPlaceholder: string;
    websiteOrSocial: string;
    websitePlaceholder: string;
    focusArea: string;
    goalLabel: string;
    goalPlaceholder: string;
    submit: string;
    cancel: string;
    validationError: string;
    successHeading: string;
    successBody: string;
    closeBtn: string;
  };
  legal: {
    privacyTitle: string;
    privacyUpdated: string;
    privacySections: Array<{ heading: string; body: string }>;
    termsTitle: string;
    termsUpdated: string;
    termsSections: Array<{ heading: string; body: string }>;
  };
  footer: {
    description: string;
    pagesHeading: string;
    servicesHeading: string;
    legalHeading: string;
    contactHeading: string;
    copyright: string;
    deployNote: string;
  };
  whatsappFloat: {
    label: string;
    prefillMessage: string;
  };
  common: {
    close: string;
    exploreService: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, TranslationBundle> = {
  en: {
    brand: {
      shortName: 'Shivay Digital',
      fullName: 'Shivay Digital Marketing Agency',
      akaName: 'Daily Solutions Agency',
      tagline: 'Growth Systems, Content & Automation',
    },
    nav: {
      home: 'Home',
      about: 'About Us',
      services: 'Services',
      portfolio: 'Portfolio',
      gallery: 'Gallery',
      contact: 'Contact Us',
      privacy: 'Privacy Policy',
      terms: 'Terms & Conditions',
      more: 'More',
      freeAudit: 'Free Audit',
      darkMode: 'Switch to Dark Theme',
      lightMode: 'Switch to Light Theme',
      langAuto: 'Auto',
    },
    hero: {
      kicker: 'Shivay Digital Marketing Agency · Daily Solutions Agency',
      headline:
        'We turn everyday business bottlenecks into automated leads, high-converting websites, and daily social reach.',
      subheadline:
        'From scroll-stopping Reels and brand identity to custom web apps, WhatsApp chatbots, and local SEO—built for mobile-first Indian and global businesses.',
      primaryCta: 'Get Free Audit',
      secondaryCta: 'Contact Us',
      whatsappCta: 'Chat on WhatsApp',
      proofMetrics: [
        { value: '+185%', label: 'Average Inbound Enquiry Growth' },
        { value: '< 60s', label: 'Automated WhatsApp Lead Reply' },
        { value: '5 Pillars', label: 'End-to-End Digital Execution' },
        { value: '3 Languages', label: 'EN · HI · Hinglish Campaign Copy' },
      ],
    },
    home: {
      servicesTitle: 'Five integrated pillars built to solve daily growth challenges',
      servicesSubtitle:
        'Every engagement combines creative production with technical automation so your business captures and converts leads around the clock.',
      viewAllServices: 'Explore All 5 Service Pillars',
      portfolioTitle: 'Measured outcomes across industries',
      portfolioSubtitle:
        'Real client deliverables spanning social media systems, custom web applications, and automated WhatsApp sales funnels.',
      viewFullPortfolio: 'View Full Portfolio',
      auditBannerTitle: 'Not sure where your leads are leaking?',
      auditBannerText:
        'Request a Free Digital & Automation Audit. We inspect your website speed, Instagram/YouTube funnel, Google Business listing, and WhatsApp enquiry flow within 48 hours.',
      blogTitle: 'SEO & Growth Playbooks',
      blogSubtitle:
        'Practical guides explaining how our social, web, automation, and local SEO systems drive customer leads.',
      readArticle: 'Read Article',
    },
    about: {
      title: 'Built as Daily Solutions Agency, engineered for measurable digital growth',
      lead: 'Shivay Digital Marketing Agency (also known as Daily Solutions Agency) bridges the gap between creative storytelling and reliable business automation.',
      storyHeading: 'Why Businesses Choose Us',
      storyParagraphs: [
        'Most local and growing brands struggle with disconnected vendors—one freelancer makes posters, another builds a slow website, and enquiries sit unanswered in WhatsApp for hours. We founded Shivay Digital Marketing Agency to unify every growth touchpoint under one roof.',
        'Under our Daily Solutions Agency model, we deliver practical daily assets—Reels, carousels, blog SEO, Google Business optimization, and automated lead-qualification chatbots—so founders spend time closing deals instead of chasing messages.',
        'Every website and web app we ship is tested rigorously on Android smartphones and low-bandwidth mobile networks before launch.',
      ],
      dualIdentityTitle: 'Shivay Digital × Daily Solutions',
      dualIdentityText:
        'Creative brand authority meets everyday operational speed: daily content calendars, instant enquiry automation, and clear monthly performance reporting.',
      processTitle: 'How We Work',
      processSteps: [
        {
          number: '01.',
          title: 'Free Audit & Funnel Mapping',
          desc: 'We diagnose your current website, social profiles, Google Business listing, and lead response gaps.',
        },
        {
          number: '02.',
          title: 'Build, Design & Automate',
          desc: 'We launch your web app, brand kit, content calendar, and WhatsApp/email automation workflows.',
        },
        {
          number: '03.',
          title: 'Weekly Optimization & Reports',
          desc: 'Clear monthly reports track reach, search rankings, qualified enquiries, and cost per lead.',
        },
      ],
      valuesTitle: 'Core Commitments',
      values: [
        {
          title: 'Mobile & Android First',
          desc: 'Fast-loading layouts designed specifically for how 80%+ of customers browse on Android phones.',
        },
        {
          title: 'Zero-Fluff Reporting',
          desc: 'Track real leads, WhatsApp enquiries, and conversions instead of vanity impressions.',
        },
        {
          title: 'Lightweight, Open Hosting',
          desc: 'Clean code architecture deployable on free tiers like Netlify and GitHub Pages when starting lean.',
        },
      ],
    },
    servicesPage: {
      title: 'Complete Digital Marketing, Web & Automation Services',
      lead: 'Five focused service lines engineered to attract attention, build brand trust, and convert enquiries automatically.',
      deliverablesHeading: 'Included Deliverables',
      requestProposal: 'Request Proposal for This Service',
      chatbotHeading: 'Interactive Personal & Business Chatbot Preview',
      chatbotSubheading:
        'Test how our Automation & Chatbots pillar handles FAQ replies, Daily Enquiries, and Agent handoffs.',
      chatbotTabs: {
        faq: 'FAQ Bot',
        enquiry: 'Daily Enquiry',
        agent: 'Agent Chatbot',
      },
      chatbotDemoMessages: {
        faq: [
          { sender: 'user', text: 'What are your consultation hours and pricing?' },
          {
            sender: 'bot',
            text: 'We operate Mon–Sat, 10 AM to 7 PM IST. You can start with a Free Digital Audit—reply "AUDIT" or share your website link.',
          },
          { sender: 'user', text: 'Do you handle both Instagram Reels and WhatsApp setup?' },
          {
            sender: 'bot',
            text: 'Yes! Our bundled plans combine monthly Reels, Content Calendars, and official WhatsApp Business automation.',
          },
        ],
        enquiry: [
          { sender: 'user', text: 'Hi, I want a website for my boutique store.' },
          {
            sender: 'bot',
            text: 'Welcome to Daily Solutions Agency! Would you like an E-Commerce catalog with WhatsApp checkout or a booking site?',
          },
          { sender: 'user', text: 'E-commerce catalog with mobile checkout.' },
          {
            sender: 'bot',
            text: 'Great choice. Your enquiry has been tagged #WEB-ECOM and booked for a 15-min call today at 4:00 PM.',
          },
        ],
        agent: [
          { sender: 'user', text: 'Can I speak with a strategist about SEO and Google Maps?' },
          {
            sender: 'bot',
            text: 'Routing your request to our Local SEO Specialist with your profile summary attached.',
          },
          {
            sender: 'bot',
            text: 'Hi! Riya from Shivay Digital here—I reviewed your Google Business profile and spotted 3 quick ranking wins.',
          },
        ],
      },
    },
    portfolioPage: {
      title: 'Portfolio & Client Impact',
      lead: 'Explore verified work across social media, content systems, web applications, WhatsApp automation, and SEO setups.',
      filterAll: 'All Projects',
      problemLabel: 'Challenge',
      solutionLabel: 'Delivered System',
      deliverablesLabel: 'Scope Included',
      ctaProposal: 'Request Similar Solution',
    },
    galleryPage: {
      title: 'Agency Studio & Creative Gallery',
      lead: 'A closer look at our brand identity kits, mobile UI builds, short-form reel production, and strategy workshops.',
      filters: {
        all: 'All Work',
        brand: 'Brand & Print',
        social: 'Reels & Studio',
        web: 'Web & Mobile UI',
        studio: 'Team & Strategy',
      },
      closePreview: 'Close Preview',
    },
    contactPage: {
      title: 'Start Your Growth Conversation',
      lead: 'Reach out to Shivay Digital Marketing Agency (Daily Solutions Agency) for project proposals, monthly retainers, or automation demos.',
      formTitle: 'Send a Direct Message',
      nameLabel: 'Full Name',
      namePlaceholder: 'Enter your name',
      phoneLabel: 'Phone / WhatsApp Number',
      phonePlaceholder: '+91 7302451931',
      emailLabel: 'Email Address',
      emailPlaceholder: 'shivay1021@gmail.com',
      serviceLabel: 'Service Needed',
      messageLabel: 'Project Details',
      messagePlaceholder: 'Tell us about your business goals, timeline, or challenges...',
      submitBtn: 'Send Message',
      successTitle: 'Message Received',
      successText:
        'Thank you for contacting Shivay Digital Marketing Agency. Anuj Bishnoi & team will reply via WhatsApp (+91 7302451931) or email within 4 business hours.',
      sendAnother: 'Send Another Enquiry',
      directTitle: 'Direct Channels',
      whatsappDirect: 'Chat on WhatsApp (7302451931)',
      emailLabelDirect: 'Email',
      phoneLabelDirect: 'WhatsApp / Business Account',
      hoursLabel: 'Working Hours',
      hoursValue: 'Mon – Sat · 10:00 AM – 7:00 PM IST',
      locationLabel: 'Agency Address (Kashipur)',
      locationValue: 'Anuj Bishnoi (अनुज विश्नोई), C/O Yash Cloth House, Front of Vaishali Colony, Sugar Factory Road, Kashipur, Uttarakhand 244713',
    },
    auditForm: {
      title: 'Request Your Free Digital & Automation Audit',
      subtitle:
        'Get a personalized 5-point review covering your social presence, website speed, SEO, and WhatsApp lead workflow.',
      businessName: 'Business / Brand Name',
      businessPlaceholder: 'e.g., Sunrise Wellness Studio',
      contactName: 'Your Name',
      contactPlaceholder: 'e.g., Aarav Sharma',
      phone: 'WhatsApp Number',
      phonePlaceholder: '+91 98765 43210',
      email: 'Work Email',
      emailPlaceholder: 'name@company.com',
      websiteOrSocial: 'Website or Instagram Link',
      websitePlaceholder: 'https://... or @brandhandle',
      focusArea: 'Primary Goal',
      goalLabel: 'Biggest Bottleneck Right Now',
      goalPlaceholder: 'e.g., Low daily enquiries, slow site, manual WhatsApp replies...',
      submit: 'Submit Free Audit Request',
      cancel: 'Cancel',
      validationError: 'Please enter your name, a valid email address, and WhatsApp number.',
      successHeading: 'Free Audit Request Confirmed',
      successBody:
        'We have logged your audit request for Shivay Digital Marketing Agency. Expect your checklist and loom breakdown within 48 hours.',
      closeBtn: 'Done',
    },
    legal: {
      privacyTitle: 'Privacy Policy',
      privacyUpdated: 'Effective Date: December 2026 · Shivay Digital Marketing Agency (Daily Solutions Agency)',
      privacySections: [
        {
          heading: '1. Information We Collect',
          body: 'When you submit our Free Audit form or Contact Us form, we collect your name, business name, phone/WhatsApp number, email address, and project notes solely to respond to your service request.',
        },
        {
          heading: '2. How We Use Your Data',
          body: 'Your information is used strictly to prepare digital audits, send requested service proposals, configure WhatsApp/email automation workflows you authorize, and improve our website experience. We never sell or rent client contact lists.',
        },
        {
          heading: '3. Third-Party Services & Links',
          body: 'Clicking our WhatsApp contact link connects you directly to WhatsApp LLC under their privacy terms. Static hosting environments such as Netlify or GitHub Pages may log standard server access metadata.',
        },
        {
          heading: '4. Data Retention & Contact',
          body: 'You may request deletion or correction of your submitted enquiry details at any time by emailing shivay1021@gmail.com.',
        },
      ],
      termsTitle: 'Terms & Conditions',
      termsUpdated: 'Effective Date: December 2026 · Shivay Digital Marketing Agency (Daily Solutions Agency)',
      termsSections: [
        {
          heading: '1. Scope of Services',
          body: 'All deliverables under Social Media Management, Content Creation, Web Agency Services, Automation & Chatbots, and Business Setup & SEO are governed by the written scope and monthly retainer or milestone schedule agreed prior to kickoff.',
        },
        {
          heading: '2. Client Responsibilities & Approvals',
          body: 'Clients provide accurate brand assets, timely content calendar approvals, and authorized access to Google Business, Meta, or domain accounts when required for setup and optimization.',
        },
        {
          heading: '3. Intellectual Property',
          body: 'Upon full milestone or retainer payment, final custom logos, websites, eBooks, PDFs, and video exports created for the client transfer to the client, excluding third-party licensed fonts or stock tools.',
        },
        {
          heading: '4. Performance & Platform Policies',
          body: 'While we implement proven SEO, viral hook frameworks, and automated lead workflows, search rankings and social algorithm reach depend on third-party platforms (Google, Meta, WhatsApp) and compliance with their policies.',
        },
      ],
    },
    footer: {
      description:
        'Shivay Digital Marketing Agency (Daily Solutions Agency) helps ambitious businesses grow with high-converting content, fast web apps, and automated customer enquiries.',
      pagesHeading: 'Navigation',
      servicesHeading: 'Core Services',
      legalHeading: 'Legal & Policies',
      contactHeading: 'Get in Touch',
      copyright: '© 2026 Shivay Digital Marketing Agency (Daily Solutions Agency). All rights reserved.',
      deployNote: 'Lightweight static build ready for Netlify & GitHub Pages.',
    },
    whatsappFloat: {
      label: 'WhatsApp Enquiry',
      prefillMessage: 'Hello Shivay Digital Marketing Agency! I would like a Free Audit / service quote.',
    },
    common: {
      close: 'Close',
      exploreService: 'View Details',
    },
  },
  hi: {
    brand: {
      shortName: 'शिवाय डिजिटल',
      fullName: 'शिवाय डिजिटल मार्केटिंग एजेंसी',
      akaName: 'डेली सॉल्यूशंस एजेंसी',
      tagline: 'ग्रोथ सिस्टम, कंटेंट और ऑटोमेशन',
    },
    nav: {
      home: 'होम',
      about: 'हमारे बारे में',
      services: 'सेवाएं',
      portfolio: 'पोर्टफोलियो',
      gallery: 'गैलरी',
      contact: 'संपर्क करें',
      privacy: 'गोपनीयता नीति',
      terms: 'नियम एवं शर्तें',
      more: 'अधिक',
      freeAudit: 'फ्री ऑडिट',
      darkMode: 'डार्क थीम चालू करें',
      lightMode: 'लाइट थीम चालू करें',
      langAuto: 'ऑटो',
    },
    hero: {
      kicker: 'शिवाय डिजिटल मार्केटिंग एजेंसी · डेली सॉल्यूशंस एजेंसी',
      headline:
        'हम आपके बिज़नेस की रोज़मर्रा की चुनौतियों को ऑटोमेटेड लीड्स, तेज़ वेबसाइट्स और दमदार सोशल ग्रोथ में बदलते हैं।',
      subheadline:
        'आकर्षक रील्स और ब्रांड डिज़ाइन से लेकर कस्टम वेब ऐप्स, व्हाट्सएप चैटबॉट और लोकल SEO तक—मोबाइल और एंड्रॉइड यूज़र्स के लिए पूरी तरह तैयार समाधान।',
      primaryCta: 'फ्री ऑडिट पाएं',
      secondaryCta: 'संपर्क करें',
      whatsappCta: 'व्हाट्सएप पर बात करें',
      proofMetrics: [
        { value: '+185%', label: 'औसत इनबाउंड लीड्स में बढ़ोतरी' },
        { value: '< 60s', label: 'ऑटोमेटेड व्हाट्सएप जवाब समय' },
        { value: '5 मुख्य सेवाएं', label: 'संपूर्ण डिजिटल समाधान' },
        { value: '3 भाषाएं', label: 'English · हिंदी · Hinglish सपोर्ट' },
      ],
    },
    home: {
      servicesTitle: 'बिज़नेस की हर रोज़ की ग्रोथ के लिए 5 प्रमुख सेवा स्तंभ',
      servicesSubtitle:
        'हम क्रिएटिव कंटेंट और स्मार्ट ऑटोमेशन को जोड़ते हैं ताकि आपका बिज़नेस 24 घंटे लीड्स प्राप्त कर सके और उन्हें ग्राहक बना सके।',
      viewAllServices: 'सभी 5 सेवाएं विस्तार से देखें',
      portfolioTitle: 'विभिन्न उद्योगों में प्रमाणित परिणाम',
      portfolioSubtitle:
        'सोशल मीडिया कैंपेन, ई-कॉमर्स वेब ऐप्स और व्हाट्सएप ऑटोमेशन से जुड़े हमारे वास्तविक प्रोजेक्ट्स।',
      viewFullPortfolio: 'पूरा पोर्टफोलियो देखें',
      auditBannerTitle: 'क्या आपकी वेबसाइट या सोशल मीडिया से ग्राहक वापस जा रहे हैं?',
      auditBannerText:
        'अपना फ्री डिजिटल और ऑटोमेशन ऑडिट बुक करें। हम 48 घंटों में आपकी वेबसाइट स्पीड, रील्स रणनीति, गूगल बिज़नेस प्रोफाइल और व्हाट्सएप लीड फ्लो की जांच करते हैं।',
      blogTitle: 'SEO और डिजिटल ग्रोथ गाइड्स',
      blogSubtitle:
        'जानिए कैसे सही कंटेंट, ऑटोमेशन और ऑन-पेज SEO आपके बिज़नेस के लिए रोज़ नए ग्राहक लाते हैं।',
      readArticle: 'पूरा लेख पढ़ें',
    },
    about: {
      title: 'डेली सॉल्यूशंस एजेंसी के रूप में निर्मित, सटीक डिजिटल परिणामों के लिए समर्पित',
      lead: 'शिवाय डिजिटल मार्केटिंग एजेंसी (जिसे डेली सॉल्यूशंस एजेंसी भी कहा जाता है) क्रिएटिव ब्रांडिंग और भरोसेमंद बिज़नेस ऑटोमेशन के बीच की दूरी को समाप्त करती है।',
      storyHeading: 'बिज़नेस हमें क्यों चुनते हैं',
      storyParagraphs: [
        'अधिकांश ब्रांड्स अलग-अलग वेंडर्स के बीच उलझ जाते हैं—कोई पोस्टर बनाता है, कोई धीमी वेबसाइट देता है, और व्हाट्सएप पर आने वाले ग्राहकों के सवाल घंटों बिना जवाब के पड़े रहते हैं। हमने शिवाय डिजिटल मार्केटिंग एजेंसी की शुरुआत इन सभी ज़रूरतों को एक छत के नीचे लाने के लिए की।',
        'हमारे डेली सॉल्यूशंस एजेंसी मॉडल के तहत आपको नियमित रूप से रील्स, कैरोसेल, ब्लॉग SEO, गूगल बिज़नेस अपडेट्स और ऑटोमेटेड चैटबॉट मिलते हैं—ताकि आप बिक्री और सेवा पर ध्यान दे सकें।',
        'हमारी हर वेबसाइट और वेब ऐप को लॉन्च से पहले एंड्रॉइड मोबाइल और तेज़ लोडिंग के लिए परखा जाता है।',
      ],
      dualIdentityTitle: 'शिवाय डिजिटल × डेली सॉल्यूशंस',
      dualIdentityText:
        'प्रभावशाली ब्रांड पहचान और तेज़ दैनिक कार्यप्रणाली का संगम: मासिक कंटेंट कैलेंडर, तुरंत ग्राहक उत्तर और पारदर्शी रिपोर्ट्स।',
      processTitle: 'हमारी कार्यप्रणाली',
      processSteps: [
        {
          number: '01.',
          title: 'फ्री ऑडिट और रणनीति',
          desc: 'हम आपकी वेबसाइट, सोशल मीडिया, गूगल मैप्स और लीड रिस्पॉन्स की कमियों की जांच करते हैं।',
        },
        {
          number: '02.',
          title: 'निर्माण, डिज़ाइन और ऑटोमेशन',
          desc: 'हम आपका वेब ऐप, लोगो/ब्रोशर, कंटेंट कैलेंडर और व्हाट्सएप/ईमेल ऑटोमेशन तैयार करते हैं।',
        },
        {
          number: '03.',
          title: 'साप्ताहिक सुधार और रिपोर्टिंग',
          desc: 'मासिक रिपोर्ट में आप रीच, सर्च रैंकिंग और प्राप्त लीड्स की स्पष्ट संख्या देख सकते हैं।',
        },
      ],
      valuesTitle: 'हमारी प्राथमिकताएं',
      values: [
        {
          title: 'मोबाइल और एंड्रॉइड फर्स्ट',
          desc: '80%+ ग्राहक मोबाइल से जुड़ते हैं, इसलिए हर डिज़ाइन फोन स्क्रीन पर तेज़ और सहज चलता है।',
        },
        {
          title: 'स्पष्ट परिणाम रिपोर्टिंग',
          desc: 'केवल व्यूज़ नहीं, बल्कि असली ग्राहक पूछताछ और रूपांतरण (conversions) पर पूरा ध्यान।',
        },
        {
          title: 'हल्की और मुफ्त होस्टिंग रेडी',
          desc: 'शुरुआती दौर में Netlify और GitHub Pages जैसे फ्री प्लेटफॉर्म पर आसानी से चलने वाला कोड।',
        },
      ],
    },
    servicesPage: {
      title: 'संपूर्ण डिजिटल मार्केटिंग, वेब और ऑटोमेशन सेवाएं',
      lead: 'ग्राहकों का ध्यान खींचने, विश्वास बनाने और ऑटोमेटिक लीड्स पाने के लिए 5 विशेष सेवा श्रेणियां।',
      deliverablesHeading: 'सेवा में शामिल कार्य',
      requestProposal: 'इस सेवा के लिए प्रस्ताव मांगें',
      chatbotHeading: 'इंटरैक्टिव चैटबॉट और ऑटोमेशन डेमो',
      chatbotSubheading:
        'देखें कि हमारा चैटबॉट FAQ उत्तर, दैनिक पूछताछ (Daily Enquiry) और एजेंट हैंडऑफ कैसे संभालता है।',
      chatbotTabs: {
        faq: 'FAQ बॉट',
        enquiry: 'दैनिक पूछताछ',
        agent: 'एजेंट चैटबॉट',
      },
      chatbotDemoMessages: {
        faq: [
          { sender: 'user', text: 'आपकी परामर्श समय-सीमा और शुल्क क्या हैं?' },
          {
            sender: 'bot',
            text: 'हम सोमवार से शनिवार सुबह 10 से शाम 7 बजे तक उपलब्ध हैं। आप फ्री डिजिटल ऑडिट से शुरुआत कर सकते हैं।',
          },
          { sender: 'user', text: 'क्या आप इंस्टाग्राम रील्स और व्हाट्सएप सेटअप दोनों करते हैं?' },
          {
            sender: 'bot',
            text: 'जी हां! हमारे पैकेज में मासिक रील्स, कंटेंट कैलेंडर और व्हाट्सएप बिज़नेस ऑटोमेशन शामिल हैं।',
          },
        ],
        enquiry: [
          { sender: 'user', text: 'नमस्ते, मुझे अपने बुटीक स्टोर के लिए वेबसाइट चाहिए।' },
          {
            sender: 'bot',
            text: 'डेली सॉल्यूशंस एजेंसी में स्वागत है! क्या आपको व्हाट्सएप ऑर्डर वाला ई-कॉमर्स स्टोर चाहिए या बुकिंग साइट?',
          },
          { sender: 'user', text: 'मोबाइल चेकआउट वाला ई-कॉमर्स कैटलॉग।' },
          {
            sender: 'bot',
            text: 'बहुत बढ़िया! आपकी पूछताछ #WEB-ECOM के रूप में दर्ज हो गई है और आज शाम 4 बजे कॉल तय है।',
          },
        ],
        agent: [
          { sender: 'user', text: 'क्या मैं SEO और गूगल मैप्स के लिए किसी विशेषज्ञ से बात कर सकता हूं?' },
          {
            sender: 'bot',
            text: 'आपका अनुरोध हमारे लोकल SEO विशेषज्ञ को आपके प्रोफाइल विवरण के साथ भेजा जा रहा है।',
          },
          {
            sender: 'bot',
            text: 'नमस्ते! मैं शिवाय डिजिटल से रिया बोल रही हूं—हमने आपके गूगल बिज़नेस प्रोफाइल में 3 तुरंत सुधार पहचाने हैं।',
          },
        ],
      },
    },
    portfolioPage: {
      title: 'पोर्टफोलियो और क्लाइंट परिणाम',
      lead: 'सोशल मीडिया, कंटेंट निर्माण, वेब ऐप्स, व्हाट्सएप ऑटोमेशन और SEO में हमारे प्रमुख प्रोजेक्ट्स देखें।',
      filterAll: 'सभी प्रोजेक्ट्स',
      problemLabel: 'चुनौती',
      solutionLabel: 'हमारा समाधान',
      deliverablesLabel: 'शामिल कार्य',
      ctaProposal: 'ऐसा ही प्रोजेक्ट बनवाएं',
    },
    galleryPage: {
      title: 'एजेंसी स्टूडियो और क्रिएटिव गैलरी',
      lead: 'हमारे ब्रांड किट, मोबाइल वेब इंटरफेस, रील स्टूडियो सेटअप और टीम वर्कशॉप की झलक।',
      filters: {
        all: 'सभी कार्य',
        brand: 'ब्रांड और प्रिंट',
        social: 'रील्स और स्टूडियो',
        web: 'वेब और मोबाइल UI',
        studio: 'टीम और रणनीति',
      },
      closePreview: 'प्रीव्यू बंद करें',
    },
    contactPage: {
      title: 'अपने बिज़नेस की डिजिटल ग्रोथ शुरू करें',
      lead: 'प्रोजेक्ट प्रस्ताव, मासिक पैकेज या ऑटोमेशन डेमो के लिए शिवाय डिजिटल मार्केटिंग एजेंसी (डेली सॉल्यूशंस एजेंसी) से जुड़ें।',
      formTitle: 'सीधा संदेश भेजें',
      nameLabel: 'पूरा नाम',
      namePlaceholder: 'अपना नाम लिखें',
      phoneLabel: 'फोन / व्हाट्सएप नंबर',
      phonePlaceholder: '+91 7302451931',
      emailLabel: 'ईमेल पता',
      emailPlaceholder: 'shivay1021@gmail.com',
      serviceLabel: 'आवश्यक सेवा',
      messageLabel: 'प्रोजेक्ट विवरण',
      messagePlaceholder: 'अपने बिज़नेस के लक्ष्य या आवश्यकताओं के बारे में बताएं...',
      submitBtn: 'संदेश भेजें',
      successTitle: 'संदेश प्राप्त हुआ',
      successText:
        'शिवाय डिजिटल मार्केटिंग एजेंसी से संपर्क करने के लिए धन्यवाद। अनुज विश्नोई और हमारी टीम 4 कार्य घंटों के भीतर व्हाट्सएप (7302451931) या ईमेल पर संपर्क करेगी।',
      sendAnother: 'नया संदेश भेजें',
      directTitle: 'सीधे संपर्क माध्यम',
      whatsappDirect: 'व्हाट्सएप सहायता (7302451931)',
      emailLabelDirect: 'ईमेल',
      phoneLabelDirect: 'व्हाट्सएप / बिज़नेस अकाउंट',
      hoursLabel: 'कार्य समय',
      hoursValue: 'सोमवार – शनिवार · सुबह 10:00 – शाम 7:00 IST',
      locationLabel: 'एजेंसी पता (काशीपुर)',
      locationValue: 'अनुज विश्नोई, C/O यश क्लॉथ हाउस, वैशाली कॉलोनी के सामने, शुगर फैक्ट्री रोड, काशीपुर, उत्तराखंड 244713',
    },
    auditForm: {
      title: 'अपना फ्री डिजिटल और ऑटोमेशन ऑडिट बुक करें',
      subtitle:
        'सोशल मीडिया, वेबसाइट स्पीड, ऑन-पेज SEO और व्हाट्सएप लीड सिस्टम की 5-बिंदु मुफ्त समीक्षा पाएं।',
      businessName: 'बिज़नेस / ब्रांड का नाम',
      businessPlaceholder: 'उदा. सनराइज वेलनेस स्टूडियो',
      contactName: 'आपका नाम',
      contactPlaceholder: 'उदा. आरव शर्मा',
      phone: 'व्हाट्सएप नंबर',
      phonePlaceholder: '+91 98765 43210',
      email: 'कार्य ईमेल',
      emailPlaceholder: 'name@company.com',
      websiteOrSocial: 'वेबसाइट या इंस्टाग्राम लिंक',
      websitePlaceholder: 'https://... या @brandhandle',
      focusArea: 'मुख्य प्राथमिकता',
      goalLabel: 'अभी की सबसे बड़ी समस्या',
      goalPlaceholder: 'उदा. कम दैनिक लीड्स, धीमी वेबसाइट, मैन्युअल व्हाट्सएप रिप्लाई...',
      submit: 'फ्री ऑडिट सबमिट करें',
      cancel: 'रद्द करें',
      validationError: 'कृपया अपना नाम, सही ईमेल पता और व्हाट्सएप नंबर दर्ज करें।',
      successHeading: 'फ्री ऑडिट अनुरोध दर्ज हो गया',
      successBody:
        'शिवाय डिजिटल मार्केटिंग एजेंसी को आपका विवरण मिल गया है। आपको 48 घंटों में विस्तृत ऑडिट रिपोर्ट प्राप्त होगी।',
      closeBtn: 'पूर्ण हुआ',
    },
    legal: {
      privacyTitle: 'गोपनीयता नीति (Privacy Policy)',
      privacyUpdated: 'प्रभावी तिथि: दिसंबर 2026 · शिवाय डिजिटल मार्केटिंग एजेंसी (डेली सॉल्यूशंस एजेंसी)',
      privacySections: [
        {
          heading: '1. हम कौन सी जानकारी एकत्र करते हैं',
          body: 'जब आप फ्री ऑडिट फॉर्म या संपर्क फॉर्म भरते हैं, तो हम केवल आपकी सेवा के अनुरोध का उत्तर देने के लिए आपका नाम, बिज़नेस का नाम, व्हाट्सएप नंबर, ईमेल और प्रोजेक्ट विवरण लेते हैं।',
        },
        {
          heading: '2. डेटा का उपयोग',
          body: 'आपकी जानकारी का उपयोग केवल डिजिटल ऑडिट तैयार करने, सेवा प्रस्ताव भेजने और आपकी अनुमति से व्हाट्सएप/ईमेल ऑटोमेशन सेटअप करने के लिए किया जाता है। हम कभी भी क्लाइंट डेटा किसी तीसरे पक्ष को नहीं बेचते।',
        },
        {
          heading: '3. तृतीय-पक्ष सेवाएं और लिंक',
          body: 'व्हाट्सएप बटन पर क्लिक करने से आप WhatsApp की गोपनीयता शर्तों के अधीन सीधे चैट पर जाते हैं। Netlify या GitHub Pages जैसी होस्टिंग सेवाएं मानक एक्सेस लॉग रख सकती हैं।',
        },
        {
          heading: '4. डेटा हटाना और संपर्क',
          body: 'आप किसी भी समय shivay1021@gmail.com पर ईमेल करके अपनी जानकारी हटाने या अपडेट करने का अनुरोध कर सकते हैं।',
        },
      ],
      termsTitle: 'नियम एवं शर्तें (Terms & Conditions)',
      termsUpdated: 'प्रभावी तिथि: दिसंबर 2026 · शिवाय डिजिटल मार्केटिंग एजेंसी (डेली सॉल्यूशंस एजेंसी)',
      termsSections: [
        {
          heading: '1. सेवाओं का दायरा',
          body: 'सोशल मीडिया प्रबंधन, कंटेंट निर्माण, वेब एजेंसी सेवाएं, ऑटोमेशन और SEO से जुड़े सभी कार्य प्रोजेक्ट शुरू होने से पहले तय लिखित प्रस्ताव के अनुसार किए जाते हैं।',
        },
        {
          heading: '2. क्लाइंट सहयोग और स्वीकृति',
          body: 'समय पर काम पूरा करने के लिए क्लाइंट द्वारा ब्रांड लोगो, कंटेंट कैलेंडर स्वीकृति और आवश्यक गूगल बिज़नेस या वेबसाइट एक्सेस समय पर प्रदान किया जाना आवश्यक है।',
        },
        {
          heading: '3. बौद्धिक संपदा अधिकार',
          body: 'पूर्ण भुगतान के बाद क्लाइंट के लिए बनाए गए कस्टम लोगो, वेबसाइट, ई-बुक, PDF और वीडियो का स्वामित्व क्लाइंट को प्राप्त होता है।',
        },
        {
          heading: '4. प्लेटफॉर्म नीतियां और परिणाम',
          body: 'हम श्रेष्ठ SEO, वायरल हुक्स और ऑटोमेशन सिस्टम लागू करते हैं, परंतु सर्च रैंकिंग और सोशल रीच Google, Meta और WhatsApp की प्लेटफॉर्म नीतियों पर भी निर्भर करती है।',
        },
      ],
    },
    footer: {
      description:
        'शिवाय डिजिटल मार्केटिंग एजेंसी (डेली सॉल्यूशंस एजेंसी) हाई-कन्वर्टिंग कंटेंट, तेज़ वेब ऐप्स और ऑटोमेटेड ग्राहक पूछताछ सिस्टम के ज़रिए बिज़नेस को तेज़ी से आगे बढ़ाती है।',
      pagesHeading: 'पेज नेविगेशन',
      servicesHeading: 'प्रमुख सेवाएं',
      legalHeading: 'कानूनी एवं नीतियां',
      contactHeading: 'संपर्क जानकारी',
      copyright: '© 2026 शिवाय डिजिटल मार्केटिंग एजेंसी (डेली सॉल्यूशंस एजेंसी)। सर्वाधिकार सुरक्षित।',
      deployNote: 'Netlify और GitHub Pages के लिए हल्का और तेज़ स्टैटिक बिल्ड।',
    },
    whatsappFloat: {
      label: 'व्हाट्सएप पूछताछ',
      prefillMessage: 'नमस्ते शिवाय डिजिटल मार्केटिंग एजेंसी! मुझे फ्री ऑडिट / सेवा की जानकारी चाहिए।',
    },
    common: {
      close: 'बंद करें',
      exploreService: 'विवरण देखें',
    },
  },
  hinglish: {
    brand: {
      shortName: 'Shivay Digital',
      fullName: 'Shivay Digital Marketing Agency',
      akaName: 'Daily Solutions Agency',
      tagline: 'Growth Systems, Content & Automation',
    },
    nav: {
      home: 'Home',
      about: 'About Us',
      services: 'Services',
      portfolio: 'Portfolio',
      gallery: 'Gallery',
      contact: 'Contact Us',
      privacy: 'Privacy Policy',
      terms: 'Terms & Conditions',
      more: 'More',
      freeAudit: 'Free Audit',
      darkMode: 'Dark Theme On Karein',
      lightMode: 'Light Theme On Karein',
      langAuto: 'Auto',
    },
    hero: {
      kicker: 'Shivay Digital Marketing Agency · Daily Solutions Agency',
      headline:
        'Hum aapke business ki daily problems ko automated leads, fast websites aur viral social growth mein badalte hain.',
      subheadline:
        'High-reach Reels aur brand design se lekar custom web apps, WhatsApp chatbots aur local SEO tak—mobile aur Android users ke liye specially optimized.',
      primaryCta: 'Free Audit Lein',
      secondaryCta: 'Contact Karein',
      whatsappCta: 'WhatsApp Pe Baat Karein',
      proofMetrics: [
        { value: '+185%', label: 'Average Inbound Leads Growth' },
        { value: '< 60s', label: 'Instant WhatsApp Auto-Reply' },
        { value: '5 Pillars', label: 'Complete Digital Execution' },
        { value: '3 Languages', label: 'EN · Hindi · Hinglish Support' },
      ],
    },
    home: {
      servicesTitle: 'Daily business growth ke liye 5 powerful service pillars',
      servicesSubtitle:
        'Hum creative content aur smart tech automation ko combine karte hain taaki aapka business 24/7 leads capture aur convert kar sake.',
      viewAllServices: 'Sabhi 5 Services Detail Mein Dekhein',
      portfolioTitle: 'Har industry mein proven client results',
      portfolioSubtitle:
        'Social media campaigns, ecommerce web apps aur WhatsApp lead automation ke humare real projects.',
      viewFullPortfolio: 'Poora Portfolio Dekhein',
      auditBannerTitle: 'Kya aapke leads aur customers bina reply ke miss ho rahe hain?',
      auditBannerText:
        'Apna Free Digital & Automation Audit book karein. 48 hours mein hum aapki website speed, Instagram Reels, Google Business profile aur WhatsApp flow check karte hain.',
      blogTitle: 'SEO & Growth Playbooks',
      blogSubtitle:
        'Simple guides jahan aap seekh sakte hain ki Reels, Automation aur On-Page SEO se daily customer leads kaise badhti hain.',
      readArticle: 'Poora Blog Padhein',
    },
    about: {
      title: 'Daily Solutions Agency ke vision se bana, real business growth ke liye',
      lead: 'Shivay Digital Marketing Agency (jise Daily Solutions Agency bhi kaha jaata hai) creative marketing aur smart business automation ko ek saath laati hai.',
      storyHeading: 'Brands Humein Kyun Choose Karte Hain',
      storyParagraphs: [
        'Zyadatar businesses alag-alag freelancers ke beech fass jaate hain—ek poster banata hai, doosra slow website deta hai, aur WhatsApp enquiries ghanton tak pending rehti hain. Isliye humne Shivay Digital Marketing Agency shuru ki taaki saari growth services ek hi jagah milein.',
        'Humare Daily Solutions Agency model mein aapko daily content calendars, Reels, SEO blogs, Google Business optimization aur automated lead-qualifying chatbots milte hain—taaki founders sirf business scale karne par focus karein.',
        'Har website aur web app ko launch se pehle Android phones aur mobile networks par test kiya jaata hai.',
      ],
      dualIdentityTitle: 'Shivay Digital × Daily Solutions',
      dualIdentityText:
        'Strong brand identity aur rozana ka fast execution: monthly calendars, instant enquiry automation aur clear monthly reports.',
      processTitle: 'Hum Kaam Kaise Karte Hain',
      processSteps: [
        {
          number: '01.',
          title: 'Free Audit & Funnel Check',
          desc: 'Aapki website, social handles, Google Maps aur lead response gaps ka detailed audit.',
        },
        {
          number: '02.',
          title: 'Build, Design & Automate',
          desc: 'Web app, logo/brochure kit, content calendar aur WhatsApp/email automation live karna.',
        },
        {
          number: '03.',
          title: 'Weekly Scale & Reporting',
          desc: 'Clear monthly reports jisme reach, search rankings aur qualified leads track hoti hain.',
        },
      ],
      valuesTitle: 'Humare Core Standards',
      values: [
        {
          title: 'Mobile & Android First',
          desc: '80%+ log mobile par browse karte hain, isliye har page smartphone par super fast khulta hai.',
        },
        {
          title: 'Real Lead Focus',
          desc: 'Sirf likes nahi, balki genuine WhatsApp enquiries aur paid conversions par dhyan.',
        },
        {
          title: 'Free Hosting Friendly',
          desc: 'Lightweight code jo Netlify aur GitHub Pages jaise free platforms par bina extra kharch ke deploy ho sakta hai.',
        },
      ],
    },
    servicesPage: {
      title: 'Complete Digital Marketing, Web & Automation Services',
      lead: 'Attention grab karne, trust build karne aur auto-pilot par leads laane ke liye 5 specialized service pillars.',
      deliverablesHeading: 'Is Service Mein Kya Milega',
      requestProposal: 'Is Service Ka Proposal Maangein',
      chatbotHeading: 'Interactive Personal & Business Chatbot Demo',
      chatbotSubheading:
        'Live check karein ki humara chatbot FAQ replies, Daily Enquiries aur Agent handoff kaise handle karta hai.',
      chatbotTabs: {
        faq: 'FAQ Bot',
        enquiry: 'Daily Enquiry',
        agent: 'Agent Chatbot',
      },
      chatbotDemoMessages: {
        faq: [
          { sender: 'user', text: 'Aapki consultation timing aur pricing kya hai?' },
          {
            sender: 'bot',
            text: 'Hum Mon–Sat, 10 AM se 7 PM IST available hain. Aap Free Digital Audit se start kar sakte hain—bas website link bhejein.',
          },
          { sender: 'user', text: 'Kya aap Instagram Reels aur WhatsApp automation dono karte hain?' },
          {
            sender: 'bot',
            text: 'Haan bilkul! Humare combo plans mein monthly Reels, Content Calendar aur WhatsApp Business automation dono milte hain.',
          },
        ],
        enquiry: [
          { sender: 'user', text: 'Hi, mujhe apne boutique store ke liye website banwani hai.' },
          {
            sender: 'bot',
            text: 'Daily Solutions Agency mein swagat hai! Kya aapko WhatsApp checkout wala E-Commerce catalog chahiye ya appointment site?',
          },
          { sender: 'user', text: 'Mobile checkout wala e-commerce catalog.' },
          {
            sender: 'bot',
            text: 'Perfect! Aapki enquiry #WEB-ECOM tag ke saath save ho gayi hai aur aaj shaam 4:00 PM call schedule hai.',
          },
        ],
        agent: [
          { sender: 'user', text: 'Kya main SEO aur Google Maps ke liye strategist se baat kar sakta hoon?' },
          {
            sender: 'bot',
            text: 'Aapki request humare Local SEO Specialist ko aapke profile summary ke saath transfer kar rahe hain.',
          },
          {
            sender: 'bot',
            text: 'Hi! Main Shivay Digital se Riya hoon—maine aapka Google Business profile check kiya aur 3 quick ranking fixes mil gaye hain.',
          },
        ],
      },
    },
    portfolioPage: {
      title: 'Portfolio & Client Case Studies',
      lead: 'Social media growth, brand design, web apps, WhatsApp bots aur SEO setups ke real case studies dekhein.',
      filterAll: 'Sabhi Projects',
      problemLabel: 'Client Problem',
      solutionLabel: 'Humara Solution',
      deliverablesLabel: 'Scope & Deliverables',
      ctaProposal: 'Aisa Similar Project Banwayein',
    },
    galleryPage: {
      title: 'Agency Studio & Work Gallery',
      lead: 'Humare brand identity kits, mobile UI designs, reel production setups aur team strategy sessions ki jhalak.',
      filters: {
        all: 'Sabhi Work',
        brand: 'Brand & Print',
        social: 'Reels & Studio',
        web: 'Web & Mobile UI',
        studio: 'Team & Strategy',
      },
      closePreview: 'Preview Band Karein',
    },
    contactPage: {
      title: 'Apne Business Growth Ki Baat Shuru Karein',
      lead: 'Project proposal, monthly retainer ya chatbot demo ke liye Shivay Digital Marketing Agency (Daily Solutions Agency) se connect karein.',
      formTitle: 'Direct Message Bhejein',
      nameLabel: 'Poora Naam',
      namePlaceholder: 'Apna naam likhein',
      phoneLabel: 'Phone / WhatsApp Number',
      phonePlaceholder: '+91 7302451931',
      emailLabel: 'Email Address',
      emailPlaceholder: 'shivay1021@gmail.com',
      serviceLabel: 'Kaunsi Service Chahiye',
      messageLabel: 'Project Details',
      messagePlaceholder: 'Apne business goals ya requirements ke baare mein batayein...',
      submitBtn: 'Message Bhejein',
      successTitle: 'Message Mil Gaya!',
      successText:
        'Shivay Digital Marketing Agency ko contact karne ke liye shukriya. Anuj Bishnoi & team 4 business hours mein WhatsApp (7302451931) ya email par reply karegi.',
      sendAnother: 'Ek Aur Enquiry Bhejein',
      directTitle: 'Direct Contact Options',
      whatsappDirect: 'WhatsApp Chat (7302451931)',
      emailLabelDirect: 'Email',
      phoneLabelDirect: 'WhatsApp / Business Account',
      hoursLabel: 'Office Hours',
      hoursValue: 'Mon – Sat · 10:00 AM – 7:00 PM IST',
      locationLabel: 'Agency Address (Kashipur)',
      locationValue: 'Anuj Bishnoi (अनुज विश्नोई), C/O Yash Cloth House, Front of Vaishali Colony, Sugar Factory Road, Kashipur, Uttarakhand 244713',
    },
    auditForm: {
      title: 'Apna Free Digital & Automation Audit Lein',
      subtitle:
        'Apne social media, website speed, SEO aur WhatsApp enquiry flow ka free 5-point audit report paayein.',
      businessName: 'Business / Brand Name',
      businessPlaceholder: 'e.g., Sunrise Wellness Studio',
      contactName: 'Aapka Naam',
      contactPlaceholder: 'e.g., Aarav Sharma',
      phone: 'WhatsApp Number',
      phonePlaceholder: '+91 98765 43210',
      email: 'Work Email',
      emailPlaceholder: 'name@company.com',
      websiteOrSocial: 'Website ya Instagram Link',
      websitePlaceholder: 'https://... ya @brandhandle',
      focusArea: 'Main Focus Area',
      goalLabel: 'Abhi Sabse Badi Problem Kya Hai',
      goalPlaceholder: 'e.g., Kam daily enquiries, slow website, manual WhatsApp replies...',
      submit: 'Free Audit Request Bhejein',
      cancel: 'Cancel',
      validationError: 'Please apna naam, valid email aur WhatsApp number fill karein.',
      successHeading: 'Free Audit Request Confirm Ho Gayi!',
      successBody:
        'Aapki details Shivay Digital Marketing Agency ko mil gayi hain. 48 hours ke andar aapko actionable audit checklist mil jayegi.',
      closeBtn: 'Done',
    },
    legal: {
      privacyTitle: 'Privacy Policy',
      privacyUpdated: 'Effective Date: December 2026 · Shivay Digital Marketing Agency (Daily Solutions Agency)',
      privacySections: [
        {
          heading: '1. Hum Kaunsi Information Collect Karte Hain',
          body: 'Jab aap Free Audit ya Contact form submit karte hain, toh hum sirf aapki enquiry ka reply dene ke liye naam, business name, WhatsApp number, email aur project details collect karte hain.',
        },
        {
          heading: '2. Data Ka Use Kaise Hota Hai',
          body: 'Aapka data sirf digital audits banane, service proposals bhejne aur aapke approve kiye gaye WhatsApp/email workflows set karne ke liye use hota hai. Hum kabhi bhi client data sell nahi karte.',
        },
        {
          heading: '3. Third-Party Links & Hosting',
          body: 'WhatsApp button click karne par aap WhatsApp ki privacy policy ke under direct chat par jaate hain. Netlify ya GitHub Pages standard server access logs store kar sakte hain.',
        },
        {
          heading: '4. Data Removal & Contact',
          body: 'Aap kabhi bhi shivay1021@gmail.com par email karke apna contact data update ya delete karwa sakte hain.',
        },
      ],
      termsTitle: 'Terms & Conditions',
      termsUpdated: 'Effective Date: December 2026 · Shivay Digital Marketing Agency (Daily Solutions Agency)',
      termsSections: [
        {
          heading: '1. Services Ka Scope',
          body: 'Social Media Management, Content Creation, Web Agency Services, Automation & Chatbots aur Business Setup & SEO ke saare deliverables project shuru hone se pehle agreed written proposal ke hisaab se honge.',
        },
        {
          heading: '2. Client Approvals & Access',
          body: 'Smooth delivery ke liye client ko brand logos, content calendar approvals aur required Google Business ya website access time par dena hota hai.',
        },
        {
          heading: '3. Ownership & Rights',
          body: 'Poori payment ke baad client ke liye banaye gaye custom logos, websites, eBooks, PDFs aur videos ka ownership client ko milta hai.',
        },
        {
          heading: '4. Platform Algorithms & Rules',
          body: 'Hum best SEO practices, viral hooks aur automation setup dete hain, lekin search rankings aur social reach Google, Meta aur WhatsApp ki guidelines par bhi depend karti hain.',
        },
      ],
    },
    footer: {
      description:
        'Shivay Digital Marketing Agency (Daily Solutions Agency) high-converting content, fast web apps aur automated customer enquiries ke through businesses ko grow karne mein madad karti hai.',
      pagesHeading: 'Navigation',
      servicesHeading: 'Core Services',
      legalHeading: 'Legal & Policies',
      contactHeading: 'Contact Details',
      copyright: '© 2026 Shivay Digital Marketing Agency (Daily Solutions Agency). All rights reserved.',
      deployNote: 'Lightweight static build—Netlify aur GitHub Pages ke liye ready.',
    },
    whatsappFloat: {
      label: 'WhatsApp Enquiry',
      prefillMessage: 'Namaste Shivay Digital Marketing Agency! Mujhe Free Audit / service quote chahiye.',
    },
    common: {
      close: 'Close',
      exploreService: 'Details Dekhein',
    },
  },
};
