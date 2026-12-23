// Content for the service, industry and location landing pages.
// Only facts the business has confirmed go here: no invented prices, numbers or clients.

export type Landing = {
  path: string;
  kind: 'service' | 'industry' | 'location';
  title: string; // <title>, without the brand
  description: string; // meta description, under ~155 characters
  parent: { name: string; path: string };
  crumb: string;
  kicker: string;
  h1: string;
  lede: string;
  glance: [string, string][];
  includesTitle: string;
  includes: [string, string][];
  pointsTitle: string;
  points: [string, string][];
  workTitle: string;
  projects: string[]; // names from lib/projects.ts
  faqs: { q: string; a: string }[];
  related: [string, string][];
  ctaLine: string;
  serviceType: string;
  schemaDescription: string;
};

const SERVICES = { name: 'Services', path: '/services' };
const INDUSTRIES = { name: 'Industries', path: '/industries' };

const OWN = { q: 'Will I own the website and the code?', a: 'Yes. The domain, hosting and code are registered to you, and we hand over every login at launch. There is no lock-in: you can keep working with us or take the site anywhere.' };
const TIMEZONE = { q: "How do we work together if we're not in the same country?", a: 'Our working hours overlap with US Eastern and UK business hours. You get a private preview link, a short written update every Friday, and calls scheduled in your time zone.' };

export const LANDINGS: Landing[] = [
  // ---------------- Services ----------------
  {
    path: '/services/ecommerce-development',
    kind: 'service',
    title: 'eCommerce website development',
    description: 'Online stores on Shopify, WooCommerce or a custom build, with Stripe or PayPal checkout, tax and shipping set up. Fixed scope, live in 4 to 6 weeks.',
    parent: SERVICES,
    crumb: 'eCommerce development',
    kicker: 'eCommerce development',
    h1: 'Online stores your team can run without calling a developer.',
    lede: 'We build stores on Shopify, WooCommerce or a custom stack, with checkout, tax and shipping set up, and a catalogue your team can update on its own. Scoped and priced in writing before we start.',
    glance: [['Platforms', 'Shopify, WooCommerce, custom'], ['Payments', 'Stripe, PayPal'], ['Timeline', '4–6 weeks'], ['Engagement', 'Fixed scope'], ['Aftercare', '30 days free']],
    includesTitle: "What's included in every store",
    includes: [
      ['Catalogue built around how people shop', 'Categories, product ranges, filters and search, set up from your real product list.'],
      ['Checkout that works', 'Stripe or PayPal, tax and shipping rules, order emails and a test order before launch.'],
      ['Easy to update', 'Your team adds products, prices and offers from the admin. We show you how on a call.'],
      ['Fast on a phone', 'Compressed images and lean pages, tested on iPhone, Android and desktop.'],
      ['Search-ready product pages', 'Titles, descriptions, product schema and a sitemap submitted to Google.'],
      ['Analytics from day one', 'Google Analytics and Search Console set up, so you can see what sells and where buyers come from.'],
    ],
    pointsTitle: 'When each platform makes sense',
    points: [
      ['Shopify', 'The quickest route for a direct-to-consumer brand that wants hosting, payments and apps handled in one place.'],
      ['WooCommerce', 'Best when the store sits inside a content-heavy WordPress site, or you need B2B pricing and quote requests.'],
      ['Custom build', 'For unusual pricing, configurators or integrations a hosted platform cannot do well. We will tell you if you do not need it.'],
    ],
    workTitle: 'Stores and catalogues we have built',
    projects: ['Zona Bath Accessories', 'Gaira Chemicals', 'Wrapped Theory'],
    faqs: [
      { q: 'How long does an online store take?', a: 'Most stores go live in 4 to 6 weeks. The timeline is agreed in writing in the proposal, along with the scope and price.' },
      { q: 'Which payment providers can you connect?', a: 'Stripe and PayPal are the most common. We can connect other gateways your business already uses, and we test a real order before launch.' },
      { q: 'Can you move my existing store to a new platform?', a: 'Yes. We plan the move so products, customers and order history come across, and set up redirects so your existing Google rankings are kept.' },
      OWN,
    ],
    related: [['Website maintenance', '/services/website-maintenance'], ['WordPress development', '/services/wordpress-development'], ['Retail and eCommerce', '/industries/retail-and-ecommerce']],
    ctaLine: 'Tell us what you sell and how you sell it. You will get a written proposal within 2 working days.',
    serviceType: 'eCommerce website development',
    schemaDescription: 'Online stores on Shopify, WooCommerce or a custom stack, with Stripe or PayPal checkout, tax and shipping, delivered in 4 to 6 weeks against a fixed scope.',
  },
  {
    path: '/services/website-maintenance',
    kind: 'service',
    title: 'Website maintenance plans',
    description: 'Monthly website maintenance: updates, daily backups, uptime and security monitoring, and small content changes. Works for sites we did not build too.',
    parent: SERVICES,
    crumb: 'Website maintenance',
    kicker: 'Website maintenance',
    h1: 'A monthly plan that keeps your website updated, backed up and online.',
    lede: 'We look after the updates, backups, monitoring and small changes, so your site keeps working and your team never has to think about it. It works for sites we did not build too.',
    glance: [['Engagement', 'Monthly retainer'], ['Backups', 'Daily'], ['Monitoring', 'Uptime and security'], ['Content changes', 'Included'], ['Clients on maintenance', '8+']],
    includesTitle: "What's included every month",
    includes: [
      ['Updates', 'Core, theme and plugin updates, applied and checked so nothing breaks.'],
      ['Daily backups', 'So a bad update or a hack can be rolled back quickly.'],
      ['Uptime monitoring', 'We are alerted when the site goes down, usually before you notice.'],
      ['Security monitoring', 'We watch for problems and fix them if something is found.'],
      ['Small content changes', 'Text, images, new team members, a new page section. Send it over and it is done.'],
      ['A named team', 'The same people every month, who know your site and reply in your working hours.'],
    ],
    pointsTitle: 'Why businesses move their site to us',
    points: [
      ['The original developer is gone', 'We take over sites built by other agencies or freelancers, review them, and fix what needs fixing first.'],
      ['Updates keep breaking things', 'We test updates before applying them, and keep a backup ready in case one goes wrong.'],
      ['Small changes take weeks', 'Content changes are part of the plan, so you are not waiting on quotes for a five-minute job.'],
    ],
    workTitle: 'Sites we build and look after',
    projects: ['VIA INDIGOS', 'MediGuide Worldwide', 'Kulphis'],
    faqs: [
      { q: 'Do you maintain websites you did not build?', a: 'Yes. We start with a review of the site, its hosting and its plugins, fix anything urgent, then move it onto the monthly plan.' },
      { q: 'What does a small content change cover?', a: 'Edits like updating text and images, adding a team member or a product, or adding a section to an existing page. Larger new features are scoped and quoted separately.' },
      { q: 'What happens if my site goes down?', a: 'Monitoring alerts us, and we restore it from the latest backup or fix the cause. You get a short written note on what happened.' },
      TIMEZONE,
    ],
    related: [['Website development', '/services/website-development'], ['WordPress development', '/services/wordpress-development'], ['eCommerce development', '/services/ecommerce-development']],
    ctaLine: 'Send us your website address and we will tell you what it needs, and what a monthly plan would cover.',
    serviceType: 'Website maintenance',
    schemaDescription: 'Monthly website maintenance retainer covering updates, daily backups, uptime and security monitoring, and small content changes, including for sites built by others.',
  },
  {
    path: '/services/nextjs-development',
    kind: 'service',
    title: 'Next.js development',
    description: 'Fast Next.js and React websites and web tools: calculators, portals and marketing sites that load fast and rank. Fixed scope, built by a senior team.',
    parent: SERVICES,
    crumb: 'Next.js development',
    kicker: 'Next.js development',
    h1: 'Next.js websites and web tools that load fast and do real work.',
    lede: 'When a site needs to calculate, filter, log in or connect to other systems, we build it in Next.js and React. It stays fast, it is easy for Google and AI search to read, and you own the code.',
    glance: [['Stack', 'Next.js, React, Node.js'], ['Data', 'MongoDB, SQL'], ['Engagement', 'Fixed scope'], ['Hosting', 'Your choice'], ['Aftercare', '30 days free']],
    includesTitle: 'What we build with Next.js',
    includes: [
      ['Interactive tools', 'Calculators, configurators and estimators that turn visitors into qualified enquiries.'],
      ['Marketing sites', 'Server-rendered pages that load quickly and are easy for search engines and AI assistants to read.'],
      ['Portals and dashboards', 'Logged-in areas for clients, dealers or staff, connected to your data.'],
      ['Integrations', 'Forms and data flowing into your CRM, ERP, email or payment provider.'],
      ['Search and AI readiness', 'Structured data, sitemaps, fast pages and plain-text summaries for AI crawlers.'],
      ['Clean handover', 'Code in your GitHub, documented, deployable to the host you choose.'],
    ],
    pointsTitle: 'When Next.js is the right choice',
    points: [
      ['The site has to do something', 'Calculations, logins, filtering or live data are where a CMS starts to strain.'],
      ['Speed matters to your sales', 'Pages are pre-built and served fast, which helps both conversions and rankings.'],
      ['You want to own and grow it', 'Standard React code any good developer can pick up later, with no platform lock-in.'],
    ],
    workTitle: 'Built with Next.js',
    projects: ['Wankel Energy Systems'],
    faqs: [
      { q: 'Should my business website be on Next.js or WordPress?', a: 'If your team mainly edits pages and posts, WordPress is often simpler. If the site needs to calculate, log users in or connect to other systems, Next.js is usually the better fit. We will recommend one in the proposal and say why.' },
      { q: 'Can my team still edit content?', a: 'Yes. We can connect a content editor so your team can change text and images without touching code.' },
      { q: 'Where will it be hosted?', a: 'Wherever suits you: your existing host, Vercel, or a Node.js plan such as Hostinger. The hosting account is in your name.' },
      OWN,
    ],
    related: [['Website development', '/services/website-development'], ['Green Genie case study', '/work/wankel-green-genie'], ['Manufacturing websites', '/industries/manufacturing']],
    ctaLine: 'Tell us what the site or tool needs to do. You will get a written proposal within 2 working days.',
    serviceType: 'Next.js and React web development',
    schemaDescription: 'Next.js and React websites, calculators, portals and integrations, built against a fixed scope with the code handed over to the client.',
  },
  {
    path: '/services/wordpress-development',
    kind: 'service',
    title: 'WordPress website development',
    description: 'Custom WordPress and WooCommerce websites that are fast, secure and easy for your team to edit. Fixed scope, most sites live in 2 to 4 weeks.',
    parent: SERVICES,
    crumb: 'WordPress development',
    kicker: 'WordPress development',
    h1: 'WordPress websites your team can edit, built to load fast and stay secure.',
    lede: 'Most of the sites we have delivered run on WordPress. We build them around your content, keep the plugin list short, and set them up so your team can make changes without breaking anything.',
    glance: [['Platform', 'WordPress, WooCommerce'], ['Timeline', '2–4 weeks'], ['Engagement', 'Fixed scope'], ['Editing', 'Your team, no code'], ['Aftercare', '30 days free']],
    includesTitle: "What's included in every WordPress site",
    includes: [
      ['Designed for your content', 'Layouts made around your real pages and products, not a bought theme.'],
      ['A short plugin list', 'Fewer plugins means a faster site, fewer updates and fewer security holes.'],
      ['Easy editing', 'Your team edits pages, posts and products from the dashboard. We show you how.'],
      ['Speed and security', 'Caching, compressed images, login protection and backups set up before launch.'],
      ['On-page SEO', 'Titles, descriptions, schema markup and a sitemap submitted to Google.'],
      ['Rescue and rebuilds', 'We take over slow or broken WordPress sites, clean up the database and rebuild what needs it.'],
    ],
    pointsTitle: 'What we fix most often',
    points: [
      ['Slow pages', 'Heavy themes and page builders replaced with lean templates that load quickly on a phone.'],
      ['Too many plugins', 'Overlapping plugins removed or replaced, so updates stop breaking the site.'],
      ['A back end nobody understands', 'A cleaned-up database and a simple editing setup your team can actually use.'],
    ],
    workTitle: 'WordPress sites we have built',
    projects: ['VIA INDIGOS', 'MediGuide Worldwide', 'Kulphis'],
    faqs: [
      { q: 'Can you rebuild my existing WordPress site?', a: 'Yes. VIA INDIGOS came to us with a WordPress site that had become hard to manage; we rebuilt the front end and back end and cleaned up the database in 45 to 50 days.' },
      { q: 'How long does a WordPress site take?', a: 'Most business websites go live in 2 to 4 weeks. Larger sites and stores take longer, and the timeline is agreed in writing up front.' },
      { q: 'Who looks after updates after launch?', a: 'You can, or we can on a monthly maintenance plan that covers updates, daily backups, monitoring and small changes.' },
      OWN,
    ],
    related: [['Website maintenance', '/services/website-maintenance'], ['eCommerce development', '/services/ecommerce-development'], ['VIA INDIGOS case study', '/work/via-indigos']],
    ctaLine: 'Tell us about the site you need, or send the one you have. You will get a written proposal within 2 working days.',
    serviceType: 'WordPress website development',
    schemaDescription: 'Custom WordPress and WooCommerce websites, rebuilds and rescues, delivered against a fixed scope, most within 2 to 4 weeks.',
  },

  // ---------------- Industries ----------------
  {
    path: '/industries/healthcare',
    kind: 'industry',
    title: 'Website design for healthcare providers',
    description: 'Websites for clinics, hospitals and medical travel services: treatment and specialty pages, patient enquiry forms and pages patients can find on Google.',
    parent: INDUSTRIES,
    crumb: 'Healthcare',
    kicker: 'Healthcare websites',
    h1: 'Healthcare websites that help patients find the right care and get in touch.',
    lede: 'We build sites for clinics, hospitals and medical travel services, with clear treatment and specialty pages, simple enquiry forms and the details patients look for before they reach out.',
    glance: [['Typical build', '2–4 weeks'], ['Engagement', 'Fixed scope'], ['Built for', 'Clinics, hospitals, medical travel'], ['Aftercare', '30 days free']],
    includesTitle: 'What healthcare sites usually need',
    includes: [
      ['Treatment and specialty pages', 'One clear page per treatment or specialty, written so patients understand it and Google can rank it.'],
      ['Provider and hospital profiles', 'Doctors, hospitals and accreditations presented so patients can compare and trust them.'],
      ['Short enquiry forms', 'Forms that ask only what your team needs to reply, with WhatsApp and email options alongside.'],
      ['Case and report submission', 'A simple way for patients to share reports so your team can prepare a treatment plan.'],
      ['Local and international search', 'Pages and structured data that help patients searching from home or abroad find you.'],
      ['Easy updates', 'Your team updates doctors, prices and packages without waiting on a developer.'],
    ],
    pointsTitle: 'What we keep in mind',
    points: [
      ['Trust comes first', 'Real names, credentials and clear next steps matter more to patients than animation.'],
      ['Ask only what you need', 'We keep forms short and agree with you what information the website should and should not collect.'],
      ['Mobile is the main screen', 'Most patients arrive on a phone, often from a search or a WhatsApp link.'],
    ],
    workTitle: 'Healthcare work',
    projects: ['MediGuide Worldwide'],
    faqs: [
      { q: 'Can patients send their medical reports through the site?', a: 'Yes. We can build a report upload into the enquiry form so your team can prepare a treatment plan. We agree with you up front where those files go and who can see them.' },
      { q: 'Can you help us rank for specific treatments?', a: 'Yes. Each treatment or specialty gets its own page with the details patients search for, plus structured data and a sitemap submitted to Google.' },
      TIMEZONE,
    ],
    related: [['Website development', '/services/website-development'], ['Website maintenance', '/services/website-maintenance'], ['All industries', '/industries']],
    ctaLine: 'Tell us about your practice or service. You will get a written proposal within 2 working days.',
    serviceType: 'Healthcare website design and development',
    schemaDescription: 'Websites for clinics, hospitals and medical travel services, with treatment pages, provider profiles and patient enquiry forms.',
  },
  {
    path: '/industries/food-and-hospitality',
    kind: 'industry',
    title: 'Websites for food and gifting businesses',
    description: 'Websites for food shops, cafés and gifting studios: menus, pickup and catering enquiries, WhatsApp ordering and pages that rank for local searches.',
    parent: INDUSTRIES,
    crumb: 'Food and hospitality',
    kicker: 'Food and hospitality websites',
    h1: 'Websites for food and gifting businesses that turn hungry visitors into orders.',
    lede: 'Menus people can read on a phone, simple pickup and catering enquiries, and WhatsApp ordering where your customers already are. Built so you can change the menu yourself.',
    glance: [['Typical build', '2–4 weeks'], ['Engagement', 'Fixed scope'], ['Ordering', 'Pickup, catering, WhatsApp'], ['Aftercare', '30 days free']],
    includesTitle: 'What food and gifting sites usually need',
    includes: [
      ['A menu that works on a phone', 'Flavours, prices and photos laid out so people can decide quickly.'],
      ['Pickup and catering enquiries', 'Short forms for orders, parties and events, sent straight to your inbox.'],
      ['WhatsApp ordering', 'One tap from a product to a WhatsApp chat with the order already typed.'],
      ['Local search', 'Your address, opening hours and Google Business details set up so nearby customers find you.'],
      ['Seasonal updates', 'Your team changes the menu, offers and photos without a developer.'],
      ['Gift and occasion pages', 'Pages for birthdays, corporate gifting and festivals that people search for.'],
    ],
    pointsTitle: 'What makes these sites work',
    points: [
      ['Photos do the selling', 'We lay pages out around your product photos, not stock images.'],
      ['Fewer steps to order', 'Every page has one obvious next step: order, enquire or chat.'],
      ['Found nearby', 'Local search setup matters more than anything else for a shop or café.'],
    ],
    workTitle: 'Food and gifting work',
    projects: ['Kulphis', 'Wrapped Theory'],
    faqs: [
      { q: 'Can customers order on WhatsApp from the site?', a: 'Yes. Wrapped Theory takes hamper orders this way: each product links to a WhatsApp chat with the order details already filled in.' },
      { q: 'Can we update the menu ourselves?', a: 'Yes. Menus, prices, photos and offers are editable from the dashboard, and we show your team how at handover.' },
      OWN,
    ],
    related: [['Website development', '/services/website-development'], ['eCommerce development', '/services/ecommerce-development'], ['All industries', '/industries']],
    ctaLine: 'Tell us what you sell and how people order today. You will get a written proposal within 2 working days.',
    serviceType: 'Restaurant, food and gifting website design',
    schemaDescription: 'Websites for food shops, cafés and gifting studios, with menus, pickup and catering enquiries and WhatsApp ordering.',
  },
  {
    path: '/industries/retail-and-ecommerce',
    kind: 'industry',
    title: 'Websites for retail and product brands',
    description: 'Online stores and product catalogues for retail brands and B2B suppliers: product ranges, search, quote requests and checkout your team can manage.',
    parent: INDUSTRIES,
    crumb: 'Retail and eCommerce',
    kicker: 'Retail and eCommerce websites',
    h1: 'Stores and catalogues that make products easy to find and easy to buy.',
    lede: 'For retail brands and B2B suppliers: product ranges people can browse, search that works, and either a checkout or a quote request, depending on how you sell.',
    glance: [['Typical build', '4–6 weeks'], ['Engagement', 'Fixed scope'], ['Platforms', 'Shopify, WooCommerce'], ['Aftercare', '30 days free']],
    includesTitle: 'What retail and product sites usually need',
    includes: [
      ['Browse by type and by range', 'Products organised the way your customers think about them, with filters and search.'],
      ['Checkout or quote requests', 'Card payments for retail, bulk quote requests for trade and B2B buyers.'],
      ['Product documents', 'Certifications, spec sheets and PDF downloads next to each product.'],
      ['Retailer and dealer information', 'Where to buy, dealer enquiries and trade pricing where you need it.'],
      ['Product search on Google', 'Product schema, clean URLs and a sitemap so products show up in search.'],
      ['Self-serve catalogue', 'Your team adds products, prices and stock without a developer.'],
    ],
    pointsTitle: 'What we focus on',
    points: [
      ['Findability', 'If a buyer cannot find the product in two clicks or one search, they leave.'],
      ['The right buying path', 'Retail customers want a cart; trade buyers want a quote. Many sites need both.'],
      ['Speed with big catalogues', 'Image compression and lean pages keep large catalogues fast on a phone.'],
    ],
    workTitle: 'Retail and product work',
    projects: ['Zona Bath Accessories', 'Gaira Chemicals', 'Wrapped Theory'],
    faqs: [
      { q: 'Can one site handle retail customers and trade buyers?', a: 'Yes. We can show prices and a cart to retail customers and a quote request to trade buyers on the same catalogue.' },
      { q: 'We have hundreds of products. Can you import them?', a: 'Yes. We import products from a spreadsheet or your current store, then check categories, images and prices before launch.' },
      OWN,
    ],
    related: [['eCommerce development', '/services/ecommerce-development'], ['Manufacturing websites', '/industries/manufacturing'], ['All industries', '/industries']],
    ctaLine: 'Tell us about your products and how you sell them. You will get a written proposal within 2 working days.',
    serviceType: 'Retail and eCommerce website design',
    schemaDescription: 'Online stores and product catalogues for retail brands and B2B suppliers, with product ranges, search, checkout and quote requests.',
  },
  {
    path: '/industries/fintech',
    kind: 'industry',
    title: 'Websites for fintech and trading platforms',
    description: 'Websites for fintech and trading platforms: clear product and market pages, account sign-up flows, partner programmes and support pages.',
    parent: INDUSTRIES,
    crumb: 'Fintech',
    kicker: 'Fintech websites',
    h1: 'Fintech websites that explain the product clearly and earn sign-ups.',
    lede: 'Clear product and market pages, a sign-up path that does not lose people, partner programme pages and support content, built so your compliance team can review every word.',
    glance: [['Engagement', 'Fixed scope'], ['Built for', 'Trading and fintech platforms'], ['Updates', 'Every Friday, in writing'], ['Aftercare', '30 days free']],
    includesTitle: 'What fintech sites usually need',
    includes: [
      ['Product and market pages', 'Each product explained plainly, with the details people compare before signing up.'],
      ['Account sign-up path', 'A short route from landing page to registration, linked to your platform.'],
      ['Partner and affiliate pages', 'Programme details and an application form for introducers and partners.'],
      ['Support and FAQ content', 'Answers to the questions your support team hears every day.'],
      ['Risk and legal pages', 'Disclosures, terms and policies laid out clearly, with wording supplied by your compliance team.'],
      ['Fast on a phone', 'Lean pages that load quickly, tested on iPhone, Android and desktop.'],
    ],
    pointsTitle: 'What we keep in mind',
    points: [
      ['Clarity builds trust', 'Plain explanations of fees, risks and how the platform works convert better than hype.'],
      ['Compliance reviews the copy', 'We build review into the timeline, so legal wording is right before launch.'],
      ['Every page has a next step', 'Sign up, talk to us or read more: never a dead end.'],
    ],
    workTitle: 'Fintech work',
    projects: ['Master Stroke'],
    faqs: [
      { q: 'Can you connect the website to our trading platform sign-up?', a: 'Yes. We link registration buttons and forms to your platform, so visitors move from the website to account opening without friction.' },
      { q: 'Who writes the legal and risk wording?', a: 'Your compliance or legal team supplies it, and we lay it out clearly. We build time for their review into the project plan.' },
      TIMEZONE,
    ],
    related: [['Next.js development', '/services/nextjs-development'], ['Website maintenance', '/services/website-maintenance'], ['All industries', '/industries']],
    ctaLine: 'Tell us about your platform and who you are trying to reach. You will get a written proposal within 2 working days.',
    serviceType: 'Fintech website design and development',
    schemaDescription: 'Websites for fintech and trading platforms, with product and market pages, account sign-up flows, partner programmes and support content.',
  },

  // ---------------- Locations ----------------
  {
    path: '/web-development-company-usa',
    kind: 'location',
    title: 'Web development company for US businesses',
    description: 'A senior web development team for US small and mid-sized businesses, working hours that overlap with US Eastern time. Fixed scope, most sites live in 2 to 6 weeks.',
    parent: SERVICES,
    crumb: 'For US businesses',
    kicker: 'For US businesses',
    h1: 'A web development team for US businesses, on your hours.',
    lede: 'We build and look after websites for small and mid-sized companies across the United States, from manufacturers in Ohio to a dessert shop in Washington. Calls in your time zone, a written scope and a fixed price before we start.',
    glance: [['Working hours', 'Overlap with US Eastern'], ['Typical build', '2–6 weeks'], ['Engagement', 'Fixed scope'], ['Updates', 'Every Friday, in writing'], ['Projects delivered', '40+']],
    includesTitle: 'What US clients get',
    includes: [
      ['Calls in your time zone', 'Scheduled during US Eastern business hours, with the same people every time.'],
      ['A fixed price, in writing', 'Scope, timeline and cost agreed before work starts. It only changes if you ask for more.'],
      ['A weekly written update', 'Every Friday: what was done, what is next, and anything we need from you.'],
      ['You own everything', 'Domain, hosting and code registered to your business, with every login handed over.'],
      ['Built for US buyers', 'Copy, forms and checkout set up for US customers, currencies and expectations.'],
      ['Looked after after launch', 'A monthly maintenance plan, so the team that built it keeps it running.'],
    ],
    pointsTitle: 'Why US companies work with us',
    points: [
      ['Senior people, not a call centre', 'You talk to the people who plan, build and maintain your site.'],
      ['Clear scope', 'No open-ended hourly billing: you know the cost before we start.'],
      ['Proof you can click', 'Every site in our portfolio is live, so you can judge the work yourself.'],
    ],
    workTitle: 'Work for US companies',
    projects: ['VIA INDIGOS', 'Kulphis'],
    faqs: [
      { q: 'How do payments work for US clients?', a: 'We invoice against the milestones in the proposal. The payment schedule and method are set out in writing before work starts.' },
      { q: 'Will we always talk to the same people?', a: 'Yes. The same team handles your project from the first call to launch and maintenance afterwards.' },
      TIMEZONE,
    ],
    related: [['Website development', '/services/website-development'], ['Manufacturing websites', '/industries/manufacturing'], ['For UK businesses', '/web-development-company-uk']],
    ctaLine: 'Tell us what you need. You will get a written proposal within 2 working days.',
    serviceType: 'Web development services for US businesses',
    schemaDescription: 'Website design, development and maintenance for small and mid-sized businesses in the United States, with working hours that overlap US Eastern time.',
  },
  {
    path: '/web-development-company-uk',
    kind: 'location',
    title: 'Web development company for UK businesses',
    description: 'A senior web development team for UK small and mid-sized businesses, working during UK business hours. Fixed scope, most sites live in 2 to 6 weeks.',
    parent: SERVICES,
    crumb: 'For UK businesses',
    kicker: 'For UK businesses',
    h1: 'A web development team for UK businesses, during UK working hours.',
    lede: 'We design, build and maintain websites for small and mid-sized companies, with working hours that overlap the UK business day, a written scope and a fixed price before we start.',
    glance: [['Working hours', 'Overlap with UK business day'], ['Typical build', '2–6 weeks'], ['Engagement', 'Fixed scope'], ['Updates', 'Every Friday, in writing'], ['Projects delivered', '40+']],
    includesTitle: 'What UK clients get',
    includes: [
      ['Calls during UK hours', 'Scheduled in your working day, with the same people every time.'],
      ['A fixed price, in writing', 'Scope, timeline and cost agreed before work starts. It only changes if you ask for more.'],
      ['A weekly written update', 'Every Friday: what was done, what is next, and anything we need from you.'],
      ['You own everything', 'Domain, hosting and code registered to your business, with every login handed over.'],
      ['Forms that ask for less', 'Enquiry forms that collect only what your team needs to reply.'],
      ['Looked after after launch', 'A monthly maintenance plan, so the team that built it keeps it running.'],
    ],
    pointsTitle: 'Why UK companies work with us',
    points: [
      ['Senior people, not a call centre', 'You talk to the people who plan, build and maintain your site.'],
      ['Clear scope', 'No open-ended hourly billing: you know the cost before we start.'],
      ['Proof you can click', 'Every site in our portfolio is live, so you can judge the work yourself.'],
    ],
    workTitle: 'Recent work',
    projects: ['Wankel Energy Systems', 'Zona Bath Accessories'],
    faqs: [
      { q: 'How do payments work for UK clients?', a: 'We invoice against the milestones in the proposal. The payment schedule and method are set out in writing before work starts.' },
      { q: 'Can you set up cookie consent and privacy pages?', a: 'Yes. We can add a cookie consent banner and lay out your privacy policy, using wording you or your adviser provide.' },
      TIMEZONE,
    ],
    related: [['Website development', '/services/website-development'], ['Website maintenance', '/services/website-maintenance'], ['For US businesses', '/web-development-company-usa']],
    ctaLine: 'Tell us what you need. You will get a written proposal within 2 working days.',
    serviceType: 'Web development services for UK businesses',
    schemaDescription: 'Website design, development and maintenance for small and mid-sized businesses in the United Kingdom, with working hours that overlap the UK business day.',
  },
];

export const landingBy = (path: string) => {
  const p = LANDINGS.find((l) => l.path === path);
  if (!p) throw new Error(`No landing page for ${path}`);
  return p;
};
