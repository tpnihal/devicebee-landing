/*
 * Service and project content. Images: set `image` to a file in /public (e.g. '/projects/ngi.webp')
 * and it replaces the placeholder art automatically.
 */

export const serviceList = [
  {
    slug: 'mobile-app-development', seo: 'iOS & Android App Development Services in Dubai | DeviceBee', icon: 'phone', title: 'Mobile App Development',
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
    slug: 'cross-platform-apps', seo: 'Flutter & React Native App Development in Dubai | DeviceBee', icon: 'layers', title: 'Cross-platform Apps',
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
    slug: 'web-development', seo: 'Web Development Company in Dubai, UAE | DeviceBee', icon: 'globe', title: 'Web Development',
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
    slug: 'ai-automation', seo: 'AI Development Company in Dubai, UAE | DeviceBee', icon: 'spark', title: 'AI & Automation',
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
    slug: 'ui-ux-design', seo: 'UI/UX Design Agency in Dubai, UAE | DeviceBee', icon: 'pen', title: 'UI/UX & Product Design',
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
    slug: 'ecommerce-solutions', seo: 'E-commerce App & Website Development in Dubai | DeviceBee', icon: 'cart', title: 'E-commerce Solutions',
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
    slug: 'enterprise-software', seo: 'Enterprise Software Development in Dubai, UAE | DeviceBee', icon: 'grid', title: 'Enterprise Software',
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
    slug: 'cloud-devops', seo: 'Cloud & DevOps Services in Dubai, UAE | DeviceBee', icon: 'cloud', title: 'Cloud & DevOps',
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

export const serviceFaqs = (title) => [
  { q: `What does ${title} cost in Dubai?`, a: 'It depends on scope, features and integrations. After a free discovery call we send a clear, itemised estimate with milestones.' },
  { q: 'How long does a typical project take?', a: 'Most first releases take 8 to 16 weeks. We agree on a timeline and demo progress every two weeks.' },
  { q: 'Do you support the product after launch?', a: 'Yes. We offer maintenance plans for updates, monitoring, fixes and new features.' },
];

export const projectList = [
  { slug: 'legal-platform', name: 'Legal Platform', tag: 'Legal Tech', text: 'Connect instantly with experienced lawyers through secure video calls for any legal issue.', stats: [['1M+', 'Downloads'], ['4.8/5', 'Rating']], hue: 'violet', kind: 'dash', image: null },
  { slug: 'ngi-health', name: 'NGI Health', tag: 'Insure Tech', text: 'Claims, telehealth, appointment booking, AI health tips and UAE Pass in one app.', stats: [['100K+', 'Downloads'], ['4.5/5', 'Rating']], hue: 'blue', kind: 'shop', image: null },
  { slug: 'wecares', name: 'WeCares', tag: 'Health Commerce', text: 'Mobile and web platform to buy and book healthcare services across the UAE.', stats: [['10K+', 'Downloads'], ['4.8/5', 'Rating']], hue: 'teal', kind: 'ride', image: null },
  { slug: 'wingstop', name: 'Wingstop', tag: 'Food Ordering', text: 'Ordering app with real-time tracking, loyalty rewards and fast reorder.', stats: [['50K+', 'Orders'], ['4.7/5', 'Rating']], hue: 'orange', kind: 'shop', image: null },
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
