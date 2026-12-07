/*
 * Service and project content. Images: set `image` to a file in /public (e.g. '/projects/ngi.webp')
 * and it replaces the placeholder art automatically.
 */

export const serviceList = [
  {
    slug: 'mobile-app-development', seo: 'iOS & Android App Development in Dubai | DeviceApps', desc: 'Native iOS and Android app development in Dubai. Swift and Kotlin apps designed, built and launched by a local UAE team. Get a free estimate.', kw: 'iOS & Android app development company in Dubai', faq: [['How much does mobile app development cost in Dubai?', 'A focused iOS or Android app usually starts from a modest MVP budget, while a full product with a dashboard and integrations costs more. We send an itemised estimate after a free discovery call.'], ['Should I build a native iOS and Android app or use one codebase?', 'Native Swift and Kotlin apps give the best performance and device features. If speed to market and cost matter more, we will advise Flutter or React Native instead.'], ['Can you publish the app on the App Store and Google Play for me?', 'Yes. We prepare store listings, screenshots and compliance, handle review feedback and hand over the developer accounts to you.']], icon: 'phone', title: 'Mobile App Development',
    short: 'Native iOS and Android apps, from first idea to the stores.',
    heading: <>Mobile apps that people <em>open every day.</em></>,
    lead: 'We design and build native iOS and Android apps for startups, enterprises and government in Dubai and across the UAE. Strategy, design, development, launch and growth, all with one local team.',
    tags: ['iOS', 'Android', 'Swift', 'Kotlin'],
    highlights: [
      { icon: 'pen', title: 'Designed around users', text: 'Research, journeys and prototypes tested with real people before a line of code is written.' },
      { icon: 'shield', title: 'Built to last', text: 'Clean architecture, automated tests and secure APIs that keep your app fast as it grows.' },
      { icon: 'spark', title: 'Smart from day one', text: 'AI features, analytics and personalisation that turn downloads into loyal users.' },
    ],
    features: ['Native iOS (Swift, SwiftUI)', 'Native Android (Kotlin, Jetpack Compose)', 'UAE Pass and payment gateway integration', 'Push notifications and in-app chat', 'Admin dashboards and APIs', 'App Store and Google Play launch'],
    stack: ['Swift', 'SwiftUI', 'Kotlin', 'Jetpack Compose', 'Firebase', 'Node.js', 'AWS', 'Figma'],
  },
  {
    slug: 'cross-platform-apps', seo: 'Flutter & React Native App Development in Dubai | DeviceApps', desc: 'Flutter and React Native app development in Dubai. One codebase for iOS and Android, faster launches and lower cost. Talk to our UAE mobile team.', kw: 'Flutter & React Native app development company in Dubai', faq: [['Flutter or React Native: which is better for my app?', 'Flutter is strong for custom, animation-rich interfaces, while React Native suits teams already using JavaScript. We recommend one after reviewing your features and roadmap.'], ['Will a cross-platform app feel like a native app?', 'Yes. We use platform gestures, native modules and tuned animations so the app feels natural on both iPhone and Android.'], ['How much can I save with one codebase?', 'Shared code often cuts build and maintenance effort noticeably versus two native apps. The saving depends on how many platform-specific features you need.']], icon: 'layers', title: 'Cross-platform Apps',
    short: 'One codebase for both stores with Flutter and React Native.',
    heading: <>One codebase. <em>Both stores. Half the wait.</em></>,
    lead: 'Flutter and React Native apps that look and feel native on iPhone and Android, launched faster and maintained at a lower cost.',
    tags: ['Flutter', 'React Native', 'MVPs'],
    highlights: [
      { icon: 'clock', title: 'Faster launch', text: 'Ship iOS and Android together and get your MVP in front of users in weeks.' },
      { icon: 'layers', title: 'Native feel', text: 'Smooth 60fps interfaces, platform gestures and native modules where they matter.' },
      { icon: 'heart', title: 'Lower running cost', text: 'One team and one codebase to update, test and grow after launch.' },
    ],
    features: ['Flutter apps', 'React Native apps', 'MVP sprints in 8 to 12 weeks', 'Offline mode and local storage', 'Maps, payments and chat', 'Shared design system'],
    stack: ['Flutter', 'Dart', 'React Native', 'TypeScript', 'Firebase', 'Supabase', 'Node.js'],
  },
  {
    slug: 'web-development', seo: 'Web Development Company in Dubai, UAE | DeviceApps', desc: 'Web development company in Dubai. Fast Next.js, React and WordPress websites and web platforms built for SEO, speed and conversions across the UAE.', kw: 'Web development company in Dubai', faq: [['How much does a website cost in Dubai?', 'A company website is usually priced by pages, features and integrations, while web platforms and portals cost more. You get a fixed, itemised quote after a short discovery call.'], ['Do you build websites in Arabic and English?', 'Yes. We build bilingual sites with proper right-to-left layouts, hreflang tags and fonts that read well in both languages.'], ['Will my website be fast and SEO friendly?', 'Every site is built for Core Web Vitals, clean URLs, structured data and mobile speed, so Google can crawl and rank it well.']], icon: 'globe', title: 'Web Development',
    short: 'Fast websites and web platforms that turn visitors into customers.',
    heading: <>Websites and web apps <em>that load fast and sell.</em></>,
    lead: 'Company websites, customer portals and web platforms built with modern frameworks, strong SEO and a clean admin your team will enjoy using.',
    tags: ['React', 'Next.js', 'WordPress'],
    highlights: [
      { icon: 'clock', title: 'Speed first', text: 'Lightweight pages that score high on Core Web Vitals and keep visitors on the page.' },
      { icon: 'globe', title: 'Found on Google', text: 'Technical SEO, schema and clean URLs built in from the first sprint.' },
      { icon: 'grid', title: 'Easy to manage', text: 'A simple CMS so your team can update pages, projects and blogs without a developer.' },
    ],
    features: ['Corporate websites', 'Next.js and React web apps', 'WordPress and headless CMS', 'Customer and partner portals', 'Arabic and English (RTL)', 'Hosting, security and care'],
    stack: ['Next.js', 'React', 'Node.js', 'WordPress', 'PostgreSQL', 'Vercel', 'AWS'],
  },
  {
    slug: 'ai-automation', seo: 'AI Automation & Chatbot Development in Dubai | DeviceApps', desc: 'AI automation and chatbot development in Dubai. Custom AI assistants, document processing and workflow automation for UAE businesses. Book a free consultation.', kw: 'AI automation & chatbot company in Dubai', faq: [['What can AI do for my business in Dubai?', 'Common wins are customer support assistants, WhatsApp bots, invoice and document processing, search and recommendations, and automated reporting.'], ['Is my company data safe when using AI?', 'We design access control, encryption and data handling around your policies, with private model options and UAE data residency where required.'], ['How long does an AI project take to deliver?', 'A focused pilot can go live in a few weeks. Larger integrations with your CRM or ERP take longer and are planned in milestones.']], icon: 'spark', title: 'AI & Automation',
    short: 'AI assistants, smart features and automated workflows.',
    heading: <>Put AI to work <em>inside your business.</em></>,
    lead: 'From AI chat assistants to document processing and smart recommendations, we add practical AI to your apps and workflows, with a clear return on investment.',
    tags: ['AI apps', 'Chatbots', 'Automation'],
    highlights: [
      { icon: 'spark', title: 'Practical AI', text: 'We start from a business problem, not a model, and measure the result.' },
      { icon: 'shield', title: 'Private and secure', text: 'Your data stays yours, with access control and UAE data residency options.' },
      { icon: 'layers', title: 'Fits your stack', text: 'AI that plugs into your CRM, ERP, apps and WhatsApp without a rebuild.' },
    ],
    features: ['AI chat and voice assistants', 'WhatsApp and website bots', 'Document and invoice processing', 'Recommendations and search', 'Workflow automation', 'Analytics and forecasting'],
    stack: ['LLMs', 'RAG', 'Python', 'Node.js', 'Vector DBs', 'n8n', 'Azure', 'AWS'],
  },
  {
    slug: 'ui-ux-design', seo: 'UI/UX Design Agency in Dubai, UAE | DeviceApps', desc: 'UI/UX design agency in Dubai. User research, wireframes, prototypes and design systems for mobile apps and websites that people enjoy using.', kw: 'UI/UX design agency in Dubai', faq: [['What is included in your UI/UX design service?', 'Research, user journeys, wireframes, clickable prototypes, final UI and a design system, with usability testing before development starts.'], ['Can you redesign an app or website we already have?', 'Yes. We audit the current experience, find where users drop off and redesign the key flows first so improvements show quickly.'], ['Do you design for Arabic and right-to-left layouts?', 'Yes. We design RTL interfaces and bilingual systems that stay consistent across mobile and web.']], icon: 'pen', title: 'UI/UX & Product Design',
    short: 'Research, wireframes and polished interfaces.',
    heading: <>Design that makes every tap <em>feel effortless.</em></>,
    lead: 'User research, journeys, wireframes, prototypes and a complete design system, so your product looks premium and is simple to use.',
    tags: ['UX research', 'UI design', 'Prototyping'],
    highlights: [
      { icon: 'heart', title: 'User-centred', text: 'Interviews, testing and analytics guide every design decision.' },
      { icon: 'pen', title: 'Pixel perfect', text: 'Clean, modern interfaces that match your brand on every screen size.' },
      { icon: 'grid', title: 'Design systems', text: 'Reusable components that keep design and development fast and consistent.' },
    ],
    features: ['UX research and audits', 'User journeys and wireframes', 'Clickable prototypes', 'Mobile and web UI', 'Design systems', 'Usability testing'],
    stack: ['Figma', 'FigJam', 'Maze', 'Lottie', 'Principle', 'Hotjar'],
  },
  {
    slug: 'ecommerce-solutions', seo: 'E-commerce App & Website Development in Dubai | DeviceApps', desc: 'E-commerce development in Dubai: Shopify stores, custom marketplaces and shopping apps with UAE payment gateways, delivery and loyalty built in.', kw: 'E-commerce app development company in Dubai', faq: [['Shopify or a custom e-commerce platform?', 'Shopify is quick and reliable for most stores. A custom build makes sense for marketplaces, complex pricing or deep ERP integrations.'], ['Which UAE payment gateways do you integrate?', 'We integrate Network International, Telr, Stripe, Tabby, Tamara and Apple Pay, plus cash on delivery and wallets when needed.'], ['Can you connect the store to delivery and inventory?', 'Yes. We connect couriers, warehouses and ERP systems so stock, orders and tracking stay in sync.']], icon: 'cart', title: 'E-commerce Solutions',
    short: 'Stores, marketplaces and shopping apps that convert.',
    heading: <>Online stores with a <em>smooth path to checkout.</em></>,
    lead: 'Shopify stores, custom marketplaces and shopping apps with local payment gateways, delivery integrations and the speed shoppers expect.',
    tags: ['Shopify', 'Marketplaces', 'Payments'],
    highlights: [
      { icon: 'cart', title: 'Built to convert', text: 'Fast product pages, one-tap checkout and smart upsells.' },
      { icon: 'shield', title: 'Local payments', text: 'Network International, Telr, Tabby, Tamara, Apple Pay and more.' },
      { icon: 'cloud', title: 'Ready to scale', text: 'Inventory, delivery and ERP integrations that handle peak season.' },
    ],
    features: ['Shopify and Shopify Plus', 'Custom marketplaces', 'Shopping apps for iOS and Android', 'Buy now, pay later', 'Delivery and courier integration', 'Loyalty and rewards'],
    stack: ['Shopify', 'Next.js', 'Flutter', 'Stripe', 'Tabby', 'Telr', 'Algolia'],
  },
  {
    slug: 'enterprise-software', seo: 'Enterprise Software Development in Dubai, UAE | DeviceApps', desc: 'Enterprise software development in Dubai. Secure portals, CRMs, workflow tools and UAE Pass integrations for large companies and government entities.', kw: 'Enterprise software development company in Dubai', faq: [['Do you build software for government entities in the UAE?', 'Yes. We have delivered portals and apps for UAE entities with UAE Pass, audit trails and strict access control.'], ['Can you integrate with SAP, Oracle or Microsoft 365?', 'Yes. We build secure integrations and APIs so new tools work with the systems your teams already use.'], ['How do you handle security and compliance?', 'We apply role-based access, encryption, logging and regular testing, and design to the compliance rules that apply to your industry.']], icon: 'grid', title: 'Enterprise Software',
    short: 'Portals, CRMs and integrations that connect your teams.',
    heading: <>Software that connects <em>your teams and customers.</em></>,
    lead: 'Custom portals, CRMs, workflow tools and integrations for enterprises and government entities, built for security, scale and compliance.',
    tags: ['CRM', 'Portals', 'UAE Pass'],
    highlights: [
      { icon: 'shield', title: 'Secure by design', text: 'Role-based access, audit trails and compliance with UAE regulations.' },
      { icon: 'layers', title: 'Integrated', text: 'SAP, Oracle, Salesforce, Microsoft 365 and UAE Pass connections.' },
      { icon: 'clock', title: 'Saves hours', text: 'Automated approvals and reports that remove manual work.' },
    ],
    features: ['Customer and employee portals', 'Custom CRM and ERP modules', 'UAE Pass integration', 'Approvals and workflows', 'Reporting dashboards', 'Legacy system modernisation'],
    stack: ['.NET', 'Node.js', 'React', 'PostgreSQL', 'Azure', 'Power BI'],
  },
  {
    slug: 'cloud-devops', seo: 'Cloud & DevOps Services in Dubai, UAE | DeviceApps', desc: 'Cloud and DevOps services in Dubai: AWS and Azure architecture, CI/CD, monitoring, backups and maintenance so your apps stay fast and online.', kw: 'Cloud & DevOps company in Dubai', faq: [['Which cloud platforms do you work with?', 'Mainly AWS and Microsoft Azure, using containers, managed databases and infrastructure as code for repeatable setups.'], ['Can you reduce our current cloud costs?', 'Often yes. We review usage, right-size servers, add auto-scaling and remove idle resources without hurting performance.'], ['Do you offer 24/7 monitoring and support?', 'Yes. Maintenance plans include monitoring, alerts, backups, security patches and an agreed response time.']], icon: 'cloud', title: 'Cloud & DevOps',
    short: 'Reliable deployments, scalable infrastructure and care.',
    heading: <>Infrastructure that <em>stays up and scales.</em></>,
    lead: 'Cloud architecture, CI/CD, monitoring and ongoing support, so your apps stay fast, secure and online while your user base grows.',
    tags: ['AWS', 'CI/CD', 'Support'],
    highlights: [
      { icon: 'cloud', title: 'Scales with you', text: 'Auto-scaling infrastructure that handles launches and peak traffic.' },
      { icon: 'shield', title: 'Always protected', text: 'Backups, security patches and monitoring around the clock.' },
      { icon: 'heart', title: 'Support that stays', text: 'SLA-based maintenance with a team that knows your product.' },
    ],
    features: ['Cloud architecture on AWS and Azure', 'CI/CD pipelines', 'Monitoring and alerts', 'Backups and disaster recovery', 'Performance tuning', 'Maintenance plans'],
    stack: ['AWS', 'Azure', 'Docker', 'Kubernetes', 'GitHub Actions', 'Terraform', 'Grafana'],
  },
];

// Keyword landing pages: same template, unique copy. Not listed in menus (linked from the footer).
export const landingList = [
  {
    slug: 'mobile-app-development-abu-dhabi', contact: 'Mobile App Development', seo: 'Mobile App Development Company in Abu Dhabi | DeviceApps', desc: 'Mobile app development company in Abu Dhabi. iOS, Android and Flutter apps for government, healthcare, retail and startups. Free estimate from DeviceApps.', kw: 'Mobile app development company in Abu Dhabi', title: 'Mobile App Development in Abu Dhabi',
    faq: [['Do you work with clients in Abu Dhabi?', 'Yes. Our Dubai team works with businesses and government entities across Abu Dhabi, with on-site workshops and regular reviews in the capital.'], ['Can you integrate UAE Pass and Abu Dhabi government services?', 'Yes. We have integrated UAE Pass, payment gateways and government APIs, and we handle security and compliance requirements.'], ['How long does it take to build an app for an Abu Dhabi business?', 'A focused MVP usually takes two to four months. We share a clear timeline after a free discovery call.']],
    icon: 'phone', short: 'iOS and Android apps for Abu Dhabi businesses.',
    heading: <>Mobile apps for <em>Abu Dhabi businesses.</em></>,
    lead: 'We design and build iOS, Android and Flutter apps for companies, startups and government entities in Abu Dhabi. One local UAE team takes you from idea to App Store and Google Play launch.',
    tags: ['Abu Dhabi', 'iOS', 'Android', 'UAE Pass'],
    highlights: [
      { icon: 'shield', title: 'Built for compliance', text: 'Secure architecture, data protection and UAE Pass sign-in for regulated sectors.' },
      { icon: 'pen', title: 'Arabic and English', text: 'Bilingual, right-to-left ready interfaces that feel natural to local users.' },
      { icon: 'clock', title: 'Close to you', text: 'A UAE-based team with workshops in Abu Dhabi and quick turnarounds.' },
    ],
    features: ['Native iOS and Android apps', 'Flutter and React Native apps', 'UAE Pass and payment integration', 'Arabic and English interfaces', 'Admin dashboards and APIs', 'Store launch and ongoing support'],
    stack: ['Swift', 'Kotlin', 'Flutter', 'React Native', 'Node.js', 'AWS', 'Firebase', 'Figma'],
  },
  {
    slug: 'ai-development-company-dubai', contact: 'AI & Automation', seo: 'AI Development Company in Dubai | DeviceApps', desc: 'AI development company in Dubai. Custom AI assistants, chatbots, automation and AI-powered apps for UAE businesses. Talk to our team for a free estimate.', kw: 'AI development company in Dubai', title: 'AI Development in Dubai',
    faq: [['What AI solutions can you build?', 'We build AI assistants, chatbots, recommendation engines, document processing and workflow automation, and add AI features to existing apps.'], ['Is my business data safe with AI?', 'Yes. We design for privacy, keep data in your cloud where required and limit what each model can access.'], ['How do we start with AI?', 'We run a short discovery to find the use case with the best return, then build a working prototype before you commit to a full project.']],
    icon: 'spark', short: 'AI assistants, automation and AI-powered apps.',
    heading: <>AI that works <em>inside your business.</em></>,
    lead: 'We are an AI development company in Dubai building assistants, chatbots, automation and AI-powered mobile and web apps that save time and grow revenue for UAE businesses.',
    tags: ['AI apps', 'Chatbots', 'Automation', 'LLMs'],
    highlights: [
      { icon: 'spark', title: 'Practical use cases', text: 'We start from the problem and pick AI where it clearly pays off.' },
      { icon: 'shield', title: 'Private and secure', text: 'Your data stays protected, with clear access control and audit trails.' },
      { icon: 'clock', title: 'Prototype fast', text: 'A working proof of concept in weeks, so you decide with real results.' },
    ],
    features: ['AI assistants and chatbots', 'Workflow and document automation', 'Recommendation and search', 'AI features inside mobile apps', 'Arabic and English language support', 'Monitoring and continuous improvement'],
    stack: ['Python', 'Node.js', 'AWS', 'Firebase', 'React', 'Flutter', 'Figma'],
  },
  {
    slug: 'app-development-company-uae', contact: 'Mobile App Development', seo: 'App Development Company in the UAE | DeviceApps', desc: 'App development company in the UAE with 13+ years and 700+ projects. Mobile, web and AI apps built by a local team in Dubai. Get a free estimate.', kw: 'App development company in the UAE', title: 'App Development in the UAE',
    faq: [['What does an app development company in the UAE do?', 'We plan, design, build, launch and support mobile, web and AI products, from first idea to a live app with real users.'], ['Which cities do you serve?', 'We work with clients across the UAE, including Dubai, Abu Dhabi, Sharjah and beyond, in person or remotely.'], ['What makes DeviceApps different?', 'A senior local team, 700+ delivered projects, clear fixed milestones and support after launch.']],
    icon: 'layers', short: 'Mobile, web and AI apps built by a local team.',
    heading: <>One app partner <em>across the UAE.</em></>,
    lead: 'DeviceApps is an app development company in the UAE with 13+ years of experience and 700+ projects. We build mobile, web and AI products for startups, enterprises and government.',
    tags: ['UAE', 'Mobile', 'Web', 'AI'],
    highlights: [
      { icon: 'shield', title: 'Proven delivery', text: '700+ projects delivered for 150+ clients across industries.' },
      { icon: 'pen', title: 'Design led', text: 'Interfaces that are simple to use and ready to scale.' },
      { icon: 'clock', title: 'Clear milestones', text: 'Transparent timelines, weekly demos and support after launch.' },
    ],
    features: ['Mobile apps for iOS and Android', 'Web apps and portals', 'AI and automation', 'UI/UX design', 'Cloud and DevOps', 'Maintenance and growth'],
    stack: ['Swift', 'Kotlin', 'Flutter', 'React', 'Node.js', 'AWS', 'Firebase', 'Figma'],
  },
];
export const allServices = [...serviceList, ...landingList];

// clientLogo: ['file in /public/logos (no extension)', width@64h]; appIcon: '/apps/<file>.webp'. Both are placeholders until the client supplies real logos.
export const projectList = [
  { slug: 'legal-platform', name: 'Legal Platform', tag: 'Legal Tech', text: 'Connect instantly with experienced lawyers through secure video calls for any legal issue.', stats: [['1M+', 'Downloads'], ['4.8/5', 'Rating']], hue: 'violet', kind: 'dash', image: null },
  { slug: 'ngi-health', clientLogo: ['ngi', 132], name: 'NGI Health', tag: 'Insure Tech', text: 'Claims, telehealth, appointment booking, AI health tips and UAE Pass in one app.', stats: [['100K+', 'Downloads'], ['4.5/5', 'Rating']], hue: 'blue', kind: 'shop', image: null },
  { slug: 'wecares', name: 'WeCares', tag: 'Health Commerce', text: 'Mobile and web platform to buy and book healthcare services across the UAE.', stats: [['10K+', 'Downloads'], ['4.8/5', 'Rating']], hue: 'teal', kind: 'ride', image: null },
  { slug: 'wingstop', clientLogo: ['wingstop', 184], name: 'Wingstop', tag: 'Food Ordering', text: 'Ordering app with real-time tracking, loyalty rewards and fast reorder.', stats: [['50K+', 'Orders'], ['4.7/5', 'Rating']], hue: 'orange', kind: 'shop', image: null },
  { slug: 'emirati-hub', name: 'Emirati Hub', tag: 'Community', text: 'A community and events platform for Emirati professionals and creators.', stats: [['20K+', 'Members'], ['4.6/5', 'Rating']], hue: 'navy', kind: 'dash', image: null },
  { slug: 'superstamp', name: 'SuperStamp', tag: 'Loyalty', text: 'Digital stamp cards and rewards for cafés and retail brands.', stats: [['300+', 'Merchants'], ['4.8/5', 'Rating']], hue: 'pink', kind: 'ride', image: null },
];

export const clientLogos = [
  ['Emaar', 'emaar', 160], ['Unilever', 'unilever', 160], ['LG', 'lg', 160], ['RTA', 'rta', 209], ['Mubadala', 'mubadala', 160],
  ['Honeywell', 'honeywell', 160], ['Majid Al Futtaim', 'majid-al-futtaim', 160], ['Chalhoub Group', 'chalhoub-group', 74],
  ['Al Tamimi & Co.', 'al-tamimi-co', 160], ['Volkswagen', 'volkswagen', 65], ['Wingstop', 'wingstop', 184], ['Dubai Media', 'dubai-media', 90],
  ['Union Properties', 'union-properties', 160], ['SLB', 'slb', 96], ['Federal Youth Authority', 'federal-youth-authority', 160],
  ['Candy', 'candy', 243], ['Nutella', 'nutella', 211], ['NGI', 'ngi', 132],
];
