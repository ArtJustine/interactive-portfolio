// Case study data for /frontend/[slug].
// Facts here come from the live sites and from the CV (public/artgonzales.pdf).
// If something changes on a project, edit it here and the page, metadata,
// FAQ schema and sitemap all update together.

export interface ProjectFaq {
  q: string
  a: string
}

export interface ProjectService {
  name: string
  /** Plain-language experience line shown next to the service */
  experience: string
}

export type ProjectSection = "frontend" | "e-commerce"

export const SECTION_LABELS: Record<ProjectSection, string> = {
  frontend: "Web Development",
  "e-commerce": "E-Commerce",
}

export interface ProjectPageData {
  slug: string
  section: ProjectSection
  /** Card title, also the brand name used in copy */
  name: string
  image: string
  imageAlt: string
  liveUrl: string
  liveLabel: string
  role: string
  /** Optional. Only shown when filled in, so nothing is invented. */
  timeline?: string
  projectType: string
  /** SEO */
  metaTitle: string
  metaDescription: string
  keywords: string[]
  /** On page */
  h1: string
  intro: string
  stack: string[]
  whatIDid: { title: string; body: string }[]
  services: ProjectService[]
  /** Short, natural paragraph aimed at what a client would type into Google */
  lookingFor: { heading: string; body: string }
  faqs: ProjectFaq[]
  related: string[]
}

const SINCE = {
  webDev: "Web development since 2019",
  shopify: "Shopify since 2021",
  seo: "SEO since 2020",
  writing: "Over 10 years of writing",
  smartHome: "Hands-on with smart home tech since 2020",
}

const COMMON_FAQ_HOW_LONG: ProjectFaq = {
  q: "How long have you been building websites?",
  a: "I have been working as a web developer since 2019, and I started on Shopify stores in 2021. Since then I have also handled SEO, copywriting and ad setup for clients, so the site I build is not just pretty, it is set up to be found.",
}

const COMMON_FAQ_REMOTE: ProjectFaq = {
  q: "Do you work with clients outside the Philippines?",
  a: "Yes. I am based in Pampanga, Philippines, and I work remotely with clients in the US, Europe, Australia and New Zealand. We talk over email or a video call, and I send progress updates so you always know where the project stands.",
}

export const PROJECT_PAGES: ProjectPageData[] = [
  {
    slug: "smarterhomeph",
    section: "frontend",
    name: "Smarter Home PH",
    image: "/images/smarterhomeph.jpg",
    imageAlt: "Smarter Home PH website, a smart home installer site for Pampanga, Tarlac and Bulacan",
    liveUrl: "https://smarterhomephilippines.com/",
    liveLabel: "Visit Smarter Home PH",
    role: "Web developer",
    projectType: "Local service business website",
    metaTitle: "Smart Home Installer Website Developer, Pampanga",
    metaDescription:
      "How I built a fast, lead-focused website for a smart home installer serving Pampanga, Tarlac and Bulacan, with city pages, a 3D house demo and a plan-by-room quote tool.",
    keywords: [
      "website for smart home installer",
      "local service business website",
      "web developer Pampanga",
      "web developer Philippines",
      "local SEO website",
      "smart home website design",
    ],
    h1: "Smart Home Installer Website Built to Get Quote Requests in Pampanga, Tarlac and Bulacan",
    intro:
      "Smarter Home PH plans, supplies and installs smart devices that work with Alexa, Google Home and Home Assistant. They needed a website that explains smart home setups in plain language and turns a visitor into a quote request. I built it to be clean, fast and easy to find on Google for the cities they serve.",
    stack: ["Responsive front end", "Interactive 3D house demo", "WebP and SVG images", "SEO metadata and Open Graph", "Hosted on Vercel"],
    whatIDid: [
      {
        title: "Service pages that match how people search",
        body: "Separate pages for smart lighting, security, climate and appliances, so someone searching for smart locks or aircon control lands on a page about exactly that.",
      },
      {
        title: "City pages for local search",
        body: "Dedicated pages for Angeles City, Mabalacat, San Fernando, Tarlac City and Malolos, plus coverage for Pampanga, Tarlac and Bulacan. This is the local SEO structure a service business needs to show up for 'smart home installer near me' type searches.",
      },
      {
        title: "A 3D house demo that sells the idea",
        body: "A clickable house with rooms and scenes like Morning, Movie night, Goodnight and Away, so visitors can see what a smart home does before they ask for a quote.",
      },
      {
        title: "Plan by room quote tool",
        body: "Visitors pick a service, choose a room, count devices and send the plan to the company. Less back and forth, better leads.",
      },
      {
        title: "Everything a buyer wants to check",
        body: "A 60 second explainer video, a three step How it works section, FAQs, a blog, an About page and a For Builders page for pre-construction consultations.",
      },
    ],
    services: [
      { name: "Website design and development", experience: SINCE.webDev },
      { name: "Local SEO and on-page SEO", experience: SINCE.seo },
      { name: "Website copywriting", experience: SINCE.writing },
      { name: "Smart home know-how (Alexa, Google Home, Home Assistant)", experience: SINCE.smartHome },
    ],
    lookingFor: {
      heading: "Need a website for your installation or local service business?",
      body: "If you run a service business and want customers in your city to find you, you need more than a nice homepage. You need service pages, location pages, a clear quote path and fast loading on mobile. That is what I build as a freelance web developer in the Philippines, for local businesses here and abroad.",
    },
    faqs: [
      {
        q: "Can you build a website for a local service business like an installer, plumber or contractor?",
        a: "Yes. I build service pages, city or region pages, a clear call to action and the technical SEO that goes with it. I also manage local SEO for service businesses, so the site and the search side are planned together.",
      },
      {
        q: "Does the site help me show up in Google for my city?",
        a: "That is the goal of the structure. Each service and each city gets its own page with its own title and description, which gives Google a clear reason to show you for local searches. No one can promise a ranking, but a proper structure is what makes ranking possible.",
      },
      {
        q: "Can you add tools like a quote form or a planner?",
        a: "Yes. On this project I built a plan-by-room tool that lets visitors choose a service, a room and the number of devices, then send it in. I can build similar tools for your business.",
      },
      {
        q: "How much does a website like this cost and how long does it take?",
        a: "It depends on the number of pages and features. A simple business site is quicker than one with custom tools like a 3D demo. Send me what you need and I will give you a clear scope, price and timeline before we start.",
      },
      COMMON_FAQ_HOW_LONG,
      COMMON_FAQ_REMOTE,
    ],
    related: ["fewmacslatr", "blog-website", "petcareland"],
  },
  {
    slug: "fewmacslatr",
    section: "frontend",
    name: "Few Macs Latr",
    image: "/images/Tech News.png",
    imageAlt: "Few Macs Latr, an independent Apple news website built with Next.js",
    liveUrl: "https://fewmacslatr.com/",
    liveLabel: "Visit Few Macs Latr",
    role: "Founder and developer",
    projectType: "News and blog website",
    metaTitle: "Next.js News Website Developer, SEO Friendly",
    metaDescription:
      "How I built Few Macs Latr, an independent Apple news site with clean categories, article pages, trust pages, an RSS feed and fast image loading, set up for search from day one.",
    keywords: [
      "Next.js news website developer",
      "SEO friendly blog developer",
      "news website development",
      "blog website developer",
      "fast website Core Web Vitals",
      "hire Next.js developer",
    ],
    h1: "SEO Friendly News Website Built with Next.js: Few Macs Latr",
    intro:
      "Few Macs Latr is an independent Apple news site covering Mac, iPhone, iPad, Apple Home and software. I own it, so I built it the way I would want a client's site built: easy to read, quick to load and organized so Google understands every page.",
    stack: ["Next.js", "Optimized WebP images", "RSS feed", "Open Graph and Twitter cards", "Hosted on Vercel"],
    whatIDid: [
      {
        title: "A category structure built for search",
        body: "Main sections for News, Deals, Mac, iPad, iPhone, Watch, AirPods and Home, with more for Vision, Accessories and Software. Each category is its own page, which gives every topic a place to rank.",
      },
      {
        title: "Article pages readers finish",
        body: "Every story has a clear headline, a short dek, date, read time and hero image. Clean layout, no clutter, easy on mobile.",
      },
      {
        title: "Trust pages that Google and readers look for",
        body: "About, Contact, Editorial policy, Corrections policy, Affiliate disclosure, Privacy, Terms and Disclaimer. A news or review site without these looks thin, so they were part of the build.",
      },
      {
        title: "Technical SEO and speed",
        body: "Images are served through the Next.js optimizer in WebP, pages carry proper metadata and social cards, there is an RSS feed, and the site has a skip-to-content link for accessibility.",
      },
      {
        title: "A clear reporting standard",
        body: "A How we report section labels stories as Apple-confirmed, reported by others or rumor, which builds the kind of trust that keeps readers coming back.",
      },
    ],
    services: [
      { name: "Next.js website development", experience: SINCE.webDev },
      { name: "Technical SEO and on-page SEO", experience: SINCE.seo },
      { name: "Blog and article writing", experience: SINCE.writing },
      { name: "Site maintenance and updates", experience: "Ongoing, I run this site myself" },
    ],
    lookingFor: {
      heading: "Looking for a Next.js developer to build a news site or blog?",
      body: "A blog that is built right from the start is easier to rank than one you fix later. I set up categories, templates, metadata, sitemaps, image optimization and policy pages together, so you can focus on publishing. I work as a freelance Next.js and web developer from the Philippines.",
    },
    faqs: [
      {
        q: "Why use Next.js for a blog or news site instead of WordPress?",
        a: "Next.js pages load fast and give you tight control over titles, descriptions and structure, which helps with search and Core Web Vitals. WordPress is still a good choice for some teams, and I build with it too. I will tell you which fits your budget and how you plan to publish.",
      },
      {
        q: "Can you set up the SEO side, not just the design?",
        a: "Yes. I handle category structure, internal linking, metadata, sitemaps, structured data and image optimization. I have worked on SEO since 2020, so it is part of how I build, not an add-on at the end.",
      },
      {
        q: "Can you also write the articles?",
        a: "I can. I have more than ten years of blog and article writing behind me, and I write search-focused content for clients. You can hire me for the site, the content, or both.",
      },
      {
        q: "How long does a blog or news website take to build?",
        a: "It depends on the number of templates and features. A clean blog with categories is quicker than a site with deals, comparisons and custom tools. I will give you a timeline once the scope is clear.",
      },
      COMMON_FAQ_HOW_LONG,
      COMMON_FAQ_REMOTE,
    ],
    related: ["blog-website", "smarterhomeph", "chiyu-social"],
  },
  {
    slug: "saas-order-pos",
    section: "frontend",
    name: "SaaS Order POS",
    image: "/images/saas.png",
    imageAlt: "SaaS Order POS web app for monitoring restaurant orders and upsells, built with React and TypeScript",
    liveUrl: "https://order-pos.vercel.app/",
    liveLabel: "Open the web app",
    role: "Developer (React and TypeScript)",
    projectType: "Custom web application",
    metaTitle: "React and TypeScript Web App Developer, Order Monitoring",
    metaDescription:
      "A custom web app for a quick-service restaurant: event monitoring, order entry with sizes and categories, upsell tracking and export. Built with React and TypeScript.",
    keywords: [
      "React TypeScript developer",
      "custom web app developer",
      "hire web app developer",
      "restaurant ordering app",
      "dashboard developer",
      "SaaS web app development",
    ],
    h1: "Custom Web App Development with React and TypeScript: Restaurant Order and Upsell Monitoring",
    intro:
      "This is a web app for monitoring orders and upsells in a quick-service restaurant. Staff can run a monitoring session, build an order from the menu, and track how often upsells and upsizes were offered and accepted. I built it as a clean, fast tool that works the way a busy team actually works.",
    stack: ["React", "TypeScript", "Component based UI", "Hosted on Vercel"],
    whatIDid: [
      {
        title: "Event monitoring screen",
        body: "Shows the event date, start and end time, assigned employee and location, with a pause button, a task counter and a live timer so a session is easy to follow.",
      },
      {
        title: "Fast order entry",
        body: "Menu items are grouped into categories like Blizzards, Blended, Cones, Chicken, Basket, Sandwich and Sides. Each item has quantity controls and size options, and an order summary on the side.",
      },
      {
        title: "Upsell and upsize tracking",
        body: "The app records chances, offers and successful upsells and upsizes, plus total items ordered. That turns a gut feeling into numbers a manager can use.",
      },
      {
        title: "App navigation that scales",
        body: "A sidebar with Monitoring Form, Guide, History, Audits, Notifications and Settings, so the app can grow into a full tool without a redesign.",
      },
      {
        title: "Export for reporting",
        body: "One click to export events, so results can move into whatever reporting a business already uses.",
      },
    ],
    services: [
      { name: "Custom web app development", experience: SINCE.webDev },
      { name: "React and TypeScript front end", experience: SINCE.webDev },
      { name: "UI and UX design for tools and dashboards", experience: SINCE.webDev },
    ],
    lookingFor: {
      heading: "Need a custom web app, dashboard or internal tool?",
      body: "If a spreadsheet or a pile of forms is slowing your team down, a small custom web app can fix it. I build clean tools in React and TypeScript, with a focus on speed and screens that staff understand without training. I work as a freelance web developer from the Philippines.",
    },
    faqs: [
      {
        q: "Can you build a custom web app for my business?",
        a: "Yes. I build tools like order entry screens, monitoring forms, dashboards and internal apps. I start with how your team works today, then design screens around that.",
      },
      {
        q: "Which technologies do you use for web apps?",
        a: "For apps like this one I use React and TypeScript, with a component based UI and hosting on Vercel. I will recommend what fits your needs instead of pushing one stack.",
      },
      {
        q: "Can the app track numbers and export reports?",
        a: "Yes. This app tracks upsell and upsize counts and has an export button. I can add other metrics and reporting formats based on what you need to measure.",
      },
      {
        q: "How much does a custom web app cost and how long does it take?",
        a: "It depends on the screens, the features and whether you need logins or a database. Tell me what the app should do and I will give you a scope, a price and a timeline before any work begins.",
      },
      COMMON_FAQ_HOW_LONG,
      COMMON_FAQ_REMOTE,
    ],
    related: ["chiyu-social", "fewmacslatr", "smarterhomeph"],
  },
  {
    slug: "blog-website",
    section: "frontend",
    name: "Blog Website",
    image: "/images/blog.png",
    imageAlt: "Smart home blog website built with Next.js and Framer Motion, with news, deals and video sections",
    liveUrl: "https://youtube-indol-two.vercel.app/",
    liveLabel: "Visit the blog",
    role: "Designer and developer",
    projectType: "Blog and creator website",
    metaTitle: "Blog Website Developer, Next.js and Framer Motion",
    metaDescription:
      "A smart home blog with news, deals and video sections, filter tabs and article cards. Built with Next.js and Framer Motion for creators who want a blog that looks and loads well.",
    keywords: [
      "blog website developer",
      "creator website developer",
      "Next.js blog developer",
      "YouTube creator website",
      "personal blog website design",
      "web developer for bloggers",
    ],
    h1: "Blog Website for Creators: Smart Home News, Deals and Videos Built with Next.js",
    intro:
      "This is my own smart home blog. It brings news, product deals and video guides into one place, with a layout that makes it easy to browse by topic. I built it for the kind of creator who publishes on YouTube and needs a home base that feels as good as the channel.",
    stack: ["Next.js", "Framer Motion", "Open Graph and Twitter metadata", "Hosted on Vercel"],
    whatIDid: [
      {
        title: "Content sections that split the audience",
        body: "News, Deals and Videos each get their own area with filters, for example Security, Lighting and Climate Control for deals, or Tutorials and Reviews for videos.",
      },
      {
        title: "Cards that make people click",
        body: "Article cards with image, date and summary. Deal cards with discount badges and sale prices. Video cards with run times.",
      },
      {
        title: "Topic structure for a growing blog",
        body: "Categories for Smart Home, Freelancing, Cars and Motorcycles, Tech, Lifestyle and Fatherhood, so the blog can grow in more than one direction.",
      },
      {
        title: "Built for sharing",
        body: "Open Graph and Twitter card metadata, so links look good when they are shared on social.",
      },
      {
        title: "Smooth, modern feel",
        body: "Clean layout and motion built with Framer Motion.",
      },
    ],
    services: [
      { name: "Blog and creator website development", experience: SINCE.webDev },
      { name: "UI and UX design", experience: SINCE.webDev },
      { name: "Blog writing and storytelling", experience: SINCE.writing },
      { name: "Smart home content", experience: SINCE.smartHome },
    ],
    lookingFor: {
      heading: "Looking for a developer to build a blog or a creator website?",
      body: "A good creator site does three things: it looks like you, it loads fast, and it gives search engines clear pages to rank. I design and build blogs for creators and small brands, and I can help write the content too. I am a freelance web developer in the Philippines.",
    },
    faqs: [
      {
        q: "Can you build a website for a YouTuber or content creator?",
        a: "Yes. I have run a smart home YouTube channel and blog myself, so I know what creators need: a clear place to send viewers, easy ways to show videos and deals, and pages that rank in search.",
      },
      {
        q: "Can I update the blog myself after you build it?",
        a: "Yes. I can set it up so adding posts is simple, and I can walk you through it. If you want me to handle updates, I can do that too.",
      },
      {
        q: "Do you add affiliate or deal sections?",
        a: "I can. This blog has a Deals section with discount badges and sale prices. If you use affiliate links, I will make sure they are clearly marked, which is also good practice for search.",
      },
      {
        q: "How much does a blog website cost and how long does it take?",
        a: "It depends on the number of templates, sections and features. Send me a rough idea and I will give you a price and timeline before we start.",
      },
      COMMON_FAQ_HOW_LONG,
      COMMON_FAQ_REMOTE,
    ],
    related: ["fewmacslatr", "smarterhomeph", "chiyu-social"],
  },
  {
    slug: "chiyu-social",
    section: "frontend",
    name: "Chiyu Social",
    image: "/images/socialscheduler.png",
    imageAlt: "Chiyu Social, a social media scheduler and manager for creators and teams",
    liveUrl: "https://chiyusocial.com",
    liveLabel: "Visit Chiyu Social",
    role: "Founder and developer",
    projectType: "SaaS product and landing page",
    metaTitle: "SaaS Web App Developer, Social Media Scheduler",
    metaDescription:
      "I built Chiyu Social, a social media scheduling tool for creators and teams, from the product idea to the landing page. See how I approach SaaS and MVP web development.",
    keywords: [
      "SaaS developer",
      "hire SaaS web developer",
      "MVP web app developer",
      "social media scheduler development",
      "startup web developer",
      "full stack web developer Philippines",
    ],
    h1: "SaaS Product Development: How I Built Chiyu Social, a Social Media Scheduler",
    intro:
      "Chiyu Social is a social media scheduling and management tool for creators and teams. I am the founder and the developer, so I handled the idea, the product pages and the build. It is a good example of how I work with startup founders: start with a clear problem, build the useful parts first, and explain it simply.",
    stack: ["Modern web app", "Marketing landing page", "Waitlist signup", "Hosted on Vercel"],
    whatIDid: [
      {
        title: "A clear product story",
        body: "The page explains the product in plain words: plan, schedule and auto-publish content, even when you are offline.",
      },
      {
        title: "Multi-platform publishing",
        body: "Built around publishing to platforms like Instagram, X, YouTube, TikTok, Facebook, LinkedIn, Threads, Bluesky and Pinterest from one place.",
      },
      {
        title: "Creator-focused tools",
        body: "A short-form studio for bulk uploads of Reels, Shorts and TikToks, a drag-and-drop content calendar, and smart posts that follow each platform's rules.",
      },
      {
        title: "Insights and AI help",
        body: "Analytics for reach, engagement and follower growth, plus tools for hashtags, captions and suggested posting times.",
      },
      {
        title: "Waitlist-first launch",
        body: "Signup runs through a waitlist so demand can be measured before opening the doors to everyone.",
      },
    ],
    services: [
      { name: "SaaS and MVP web development", experience: SINCE.webDev },
      { name: "Landing page design and copy", experience: SINCE.writing },
      { name: "Social media management knowledge", experience: "Hands-on since 2021" },
      { name: "SEO for product pages", experience: SINCE.seo },
    ],
    lookingFor: {
      heading: "Want to turn your idea into a working product?",
      body: "If you are a founder with an idea for a tool, I can help you scope the first version, design the screens, build it and write the page that explains it. I have built my own product, so I understand the trade-offs a founder faces. I work as a freelance web developer from the Philippines.",
    },
    faqs: [
      {
        q: "Can you build an MVP for my startup idea?",
        a: "Yes. I help you decide what the first version must do, then build that and nothing extra. It keeps cost and time down and gets you real feedback sooner.",
      },
      {
        q: "Do you build the landing page and the product?",
        a: "Yes. I can do the product screens, the marketing page, the copy and the SEO setup, so the whole launch looks consistent.",
      },
      {
        q: "Do you know social media tools well enough to build one?",
        a: "I have managed social media for clients since 2021 so I know what creators and small teams struggle with. That is why Chiyu Social focuses on scheduling, calendars and cross-platform publishing.",
      },
      {
        q: "How much does a SaaS or MVP build cost and how long does it take?",
        a: "It depends on features, logins, integrations and data. I will give you a scoped plan with a price and timeline after one call about what you want to build.",
      },
      COMMON_FAQ_HOW_LONG,
      COMMON_FAQ_REMOTE,
    ],
    related: ["saas-order-pos", "blog-website", "fewmacslatr"],
  },
  {
    slug: "petcareland",
    section: "frontend",
    name: "PetCareLand",
    image: "/images/ecommerce.png",
    imageAlt: "PetCareLand pet website, with Shopify development, product updates and Meta ads by Art Gonzales",
    liveUrl: "https://petcareland.com/",
    liveLabel: "Visit PetCareLand",
    role: "Shopify developer and general VA",
    timeline: "April 2025 to December 2025",
    projectType: "Pet brand website and Shopify store",
    metaTitle: "Shopify Developer for Pet Brands, Store Build and Ads",
    metaDescription:
      "How I built, optimized and updated the Shopify site for PetCareLand over eight months, plus product listings, social posts and Meta ads. Hire a Shopify developer who also gets marketing.",
    keywords: [
      "Shopify developer",
      "hire Shopify developer",
      "Shopify store setup",
      "ecommerce website developer",
      "pet store website",
      "Shopify developer Philippines",
    ],
    h1: "Shopify Developer for a Pet Brand: Store Build, Product Updates and Meta Ads",
    intro:
      "I worked with PetCareLand from April to December 2025 as the Shopify developer and general virtual assistant. I built, optimized and kept the site updated, handled product listings, and ran the social and ad side. If you want one person who can build the store and help it sell, this is the kind of work I do.",
    stack: ["Shopify", "Product and collection setup", "Responsive, mobile-first design", "Meta Ads Manager", "Google Analytics"],
    whatIDid: [
      {
        title: "Built and optimized the Shopify site",
        body: "Set up and refined the store so it is clear, quick to browse and comfortable on a phone, since many shoppers browse on their phones.",
      },
      {
        title: "Kept products accurate and sellable",
        body: "Researched and listed products, then adjusted pricing, titles, descriptions and variants so each product page is clear and easy to buy from.",
      },
      {
        title: "Social posts that support the store",
        body: "Created, edited and scheduled social media posts to bring traffic back to the site.",
      },
      {
        title: "Meta ads, from setup to review",
        body: "Built, wrote, ran, optimized and analyzed Meta ads, so the store is not waiting on organic traffic alone.",
      },
      {
        title: "Ongoing updates",
        body: "Regular updates to pages and products as things changed, which keeps a store from going stale.",
      },
    ],
    services: [
      { name: "Shopify store development and updates", experience: SINCE.shopify },
      { name: "Product listing and conversion work", experience: "Ecommerce since 2021" },
      { name: "Meta ads setup and optimization", experience: "Since 2024" },
      { name: "Social media content and scheduling", experience: "Since 2021" },
    ],
    lookingFor: {
      heading: "Looking for a Shopify developer who understands selling, not just code?",
      body: "A store is more than a theme. I build and maintain Shopify sites, write the product pages, and set up the ads and social posts that send people to them. I am a freelance Shopify developer based in the Philippines, available for new stores, redesigns and monthly updates.",
    },
    faqs: [
      {
        q: "Can you build or fix my Shopify store?",
        a: "Yes. I can build a new store, clean up an existing one, and handle collections, product pages, variants and ongoing updates. I have worked on Shopify since 2021.",
      },
      {
        q: "Can you also run Meta ads for the store?",
        a: "Yes. I have built, written, run, optimized and analyzed Meta ads, and I use Meta Ads Manager and Google Analytics to track results. I do not promise specific returns, but I do set things up properly and review the numbers.",
      },
      {
        q: "Will my store be ready for SEO?",
        a: "I set up clean titles, descriptions, collection and product structure and fast, mobile-friendly pages, so the store is ready to be found. I also do SEO work, so I can take it further if you want.",
      },
      {
        q: "How long did the PetCareLand project run?",
        a: "I worked on it from April 2025 to December 2025, about eight months. For your store, the timeline depends on the size of the catalog and the features you want, and I will give you a clear estimate first.",
      },
      {
        q: "How much does a Shopify store cost to build?",
        a: "It depends on the number of products, the design work and any custom features. Send me what you have in mind and I will give you a scope and a price before starting.",
      },
      COMMON_FAQ_REMOTE,
    ],
    related: ["maisonpets-nl", "lets-go-cornhole", "smarterhomeph"],
  },
  {
    slug: "lets-go-cornhole",
    section: "e-commerce",
    name: "Let's Go Cornhole",
    image: "/images/lets-go-cornhole.jpg",
    imageAlt: "Let's Go Cornhole Shopify store selling custom cornhole patches, pouches, poker gear and jerseys",
    liveUrl: "https://g6najf-1t.myshopify.com",
    liveLabel: "Visit the Shopify store",
    role: "Shopify developer",
    projectType: "Shopify store build for an Amazon brand",
    metaTitle: "Shopify Developer: Build a Shopify Store from Amazon",
    metaDescription:
      "How I built a Shopify store for Let's Go Cornhole, based on the brand's Amazon storefront, with clear collections, best sellers, reviews and search-friendly product pages.",
    keywords: [
      "Shopify developer",
      "hire Shopify developer",
      "Amazon to Shopify store",
      "Shopify store setup",
      "Shopify store for Amazon sellers",
      "ecommerce website developer",
    ],
    h1: "Shopify Store Development for an Amazon Brand: Let's Go Cornhole",
    intro:
      "Let's Go Cornhole sells custom cornhole patches and gear, including the Original Patch Pouch. They already had an Amazon Brand Store and wanted a Shopify store of their own to match. I built it from their Amazon storefront, kept the structure simple for shoppers, and set it up so the products can be found on Google.",
    stack: ["Shopify", "Collections and product pages", "Search-friendly structure", "Responsive design"],
    whatIDid: [
      {
        title: "Collections that match how people shop",
        body: "Patches for cornhole and pickleball, pouches and carriers, poker gear, coins and tokens, jerseys and apparel, accessories and gifts. Shoppers find what they want in a click or two.",
      },
      {
        title: "Best sellers up front",
        body: "The homepage leads with top products and clear prices, from patches around $6.49 to jerseys near $30, so first-time visitors see what the brand is about right away.",
      },
      {
        title: "A hero product with its own spotlight",
        body: "The Original Patch Pouch gets a dedicated section that explains what it holds and how it works, which helps the product that sets the brand apart.",
      },
      {
        title: "Social proof from real customers",
        body: "5-star testimonials from Etsy and Amazon buyers, plus a photo section tagged #letsgocornhole, so the store has trust built in from day one.",
      },
      {
        title: "Everything a store needs to take orders",
        body: "Search, cart and account access, an email signup for new drops, and linked Shipping, Return, Privacy, Terms, About and Contact pages. Shop Pay, Apple Pay and Google Pay are available at checkout.",
      },
    ],
    services: [
      { name: "Shopify store development", experience: SINCE.shopify },
      { name: "Moving an Amazon storefront to Shopify", experience: "E-commerce since 2021" },
      { name: "Product pages and descriptions", experience: SINCE.writing },
      { name: "On-page SEO for stores", experience: SINCE.seo },
    ],
    lookingFor: {
      heading: "Selling on Amazon and want your own Shopify store?",
      body: "If your products live on Amazon or Etsy, your own store gives you a place that you control, with your branding, your email list and your product pages. I build Shopify stores from existing listings and storefronts, and I write the product pages so they are ready for search. I am a freelance Shopify developer in the Philippines.",
    },
    faqs: [
      {
        q: "Can you build a Shopify store from my Amazon storefront?",
        a: "Yes. I use your Amazon Brand Store and listings as the starting point, then organize products into clear collections, set up product pages and rewrite titles and descriptions for search. I do not just copy and paste, because Amazon copy is written for Amazon.",
      },
      {
        q: "Why have a Shopify store if I already sell on Amazon or Etsy?",
        a: "A Shopify store gives you your own branding, your own customer emails and a site you control. Marketplaces are still great for finding new buyers, so many brands run both. I can help you decide how much effort each deserves.",
      },
      {
        q: "Will the store be set up for SEO?",
        a: "Yes. I build with a clean collection structure, clear page titles and descriptions and product pages written for search. No one can guarantee rankings, but a store built this way has a real chance of getting found.",
      },
      {
        q: "How much does a Shopify store cost and how long does it take?",
        a: "It depends on how many products you have, how much custom design you want and whether you need extras like bundles or apps. Send me your store link or product list and I will give you a scope, price and timeline before we start.",
      },
      COMMON_FAQ_HOW_LONG,
      COMMON_FAQ_REMOTE,
    ],
    related: ["maisonpets-nl", "petcareland", "smarterhomeph"],
  },
  {
    slug: "maisonpets-nl",
    section: "e-commerce",
    name: "MaisonPets NL",
    image: "/images/ecommerce.png",
    imageAlt: "MaisonPets NL, a Dutch Shopify pet shop for dogs and cats",
    liveUrl: "https://maisonpets.nl/",
    liveLabel: "Visit MaisonPets NL",
    role: "Shopify developer",
    timeline: "January 2026 to August 2026",
    projectType: "Dutch and German Shopify store",
    metaTitle: "Shopify Developer for Dutch and German Online Stores",
    metaDescription:
      "How I built and maintained the MaisonPets NL Shopify store for the Dutch and German markets, kept it SEO and AI-search ready, and refreshed collections for EU seasons.",
    keywords: [
      "Shopify developer",
      "Shopify developer Netherlands",
      "Dutch Shopify store",
      "Shopify SEO",
      "multi-market Shopify store",
      "hire Shopify developer",
    ],
    h1: "Shopify Developer for a Dutch and German Online Store: MaisonPets NL",
    intro:
      "MaisonPets NL is a Dutch online pet shop for dogs and cats. From January to August 2026 I built and maintained its Shopify store for both the Dutch and German markets. I kept it ready for Google and AI search, and I refreshed collection, product and pillar pages whenever the EU holiday season changed.",
    stack: ["Shopify", "SEO and GEO (AI search) setup", "Seasonal collection management"],
    whatIDid: [
      {
        title: "Built and maintained the store for NL and DE",
        body: "One Shopify store serving two markets, with content, collections and product pages that make sense for Dutch and German shoppers.",
      },
      {
        title: "A collection structure shoppers can follow",
        body: "Separate dog and cat sections, each broken into categories like Play and Challenge, Walks and On the Go, Sleep and Comfort, Grooming and Food and Drink, plus New, Holidays and a Tips and Advice blog.",
      },
      {
        title: "SEO and GEO ready",
        body: "Pages are structured so Google can read them, and so AI search tools can pull clear answers from them. That means tidy titles, descriptions, headings and helpful pillar content.",
      },
      {
        title: "Seasonal refreshes",
        body: "I updated collection, product and pillar pages for EU holidays and seasons, such as the Holidays collection with dog and cat gift sets, so the store always matches what shoppers are looking for.",
      },
      {
        title: "A store set up for Dutch buyers",
        body: "The shop uses local payment methods like iDEAL, Klarna and Bancontact, shows delivery times and free shipping in NL and BE, and offers 30-day returns. These details build trust, and they matter more than a flashy theme.",
      },
    ],
    services: [
      { name: "Shopify store development and maintenance", experience: SINCE.shopify },
      { name: "SEO and AI-search (GEO) setup", experience: SINCE.seo },
      { name: "Seasonal collection and content updates", experience: SINCE.shopify },
      { name: "Multi-market (NL and DE) store management", experience: "January to August 2026" },
    ],
    lookingFor: {
      heading: "Need a Shopify developer for an EU or multi-market store?",
      body: "Selling in more than one country means more than translating a theme. You need the right collections, local payment options, clear delivery details and content that matches each market's holidays. I build and maintain Shopify stores like this, and I keep them search-ready. I work as a freelance Shopify developer from the Philippines.",
    },
    faqs: [
      {
        q: "Can you build and manage a Shopify store for the Dutch or German market?",
        a: "Yes. I did exactly that for MaisonPets NL, covering both the Dutch and German markets. I handle the store structure, product pages and content, and the details that local shoppers expect.",
      },
      {
        q: "What does SEO and GEO ready mean?",
        a: "SEO is getting found on Google. GEO means being easy for AI search tools to read and quote. In practice both rely on the same basics: clear structure, good titles and descriptions, helpful content and accurate product information.",
      },
      {
        q: "Can you keep my store updated for holidays and seasons?",
        a: "Yes. For MaisonPets NL I refreshed collection, product and pillar pages for EU holiday and seasonal changes. I can do the same on a monthly basis or as needed.",
      },
      {
        q: "How long did you work on MaisonPets NL?",
        a: "I worked on it from January 2026 to August 2026, about eight months. For your store, I will give you a clear estimate once I know the number of products and markets.",
      },
      {
        q: "How much does it cost to hire a Shopify developer for ongoing work?",
        a: "It depends on whether you need a one-time build, monthly maintenance or both. Tell me what you need and how often, and I will give you a clear price before we start.",
      },
      COMMON_FAQ_HOW_LONG,
      COMMON_FAQ_REMOTE,
    ],
    related: ["lets-go-cornhole", "petcareland", "fewmacslatr"],
  },
]

export function getProject(slug: string, section?: ProjectSection) {
  return PROJECT_PAGES.find((p) => p.slug === slug && (!section || p.section === section))
}

export function projectPath(p: Pick<ProjectPageData, "slug" | "section">) {
  return `/${p.section}/${p.slug}`
}
