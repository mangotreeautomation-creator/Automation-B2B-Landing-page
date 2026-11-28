import { DEFAULT_SETTINGS } from "./settings";

export const EVENT_DATA = {
  // Brand details
  brandName: "Auto Pilot Business AI",
  brandShort: "AutoPilot AI",
  domain: "autopilotbusinessai.com",
  supportEmail: "support@autopilotbusinessai.com",

  // Masterclass core titles (exact matching word rhythm & structure)
  title: "India's Premier AI Business Masterclass", // 5 words (matching original: "India's Biggest AI Business Masterclass")
  subtitle: "Turnover Above 5Cr? Leading Over 5 Team Members? Still Trapped Handling Everything Yourself?", // 13 words
  tagline: "Transform Your Operations Into AutoPilot & Multiply Profits With AI", // 10 words (matching original 10 words)
  
  date: "Sunday, 30 August 2026",
  dateShort: "30 Aug (Sun)",
  time: "10:00 AM – 1:30 PM IST",
  duration: "3.5 Hours",
  platform: "ZOOM (Live Interactive)",
  language: "Easy Hindi + English (Hinglish)",
  originalPrice: 999,
  price: 299,
  currency: "INR",
  currencySymbol: "₹",
  gstIncluded: true,
  seatsTotal: 1500,
  seatsBooked: 1284,
  whatsappCommunityLink: "https://chat.whatsapp.com/BLI4siTKaga8NoaiZnZEl0",
  
  mentor: {
    name: "Rohit Singh",
    title: "Founder & Chief Architect — Auto Pilot Business AI",
    experience: "30+ Years Scaling Autonomous Enterprises",
    photo: DEFAULT_SETTINGS.aibb_mentor_photo,
    stats: [
      { number: "8", label: "Companies Operating On 100% AutoPilot" },
      { number: "₹1,050+ Cr", label: "Cumulative Business Empire Built" },
      { number: "50+", label: "Global Export Destinations Across Continents" },
      { number: "50,000+", label: "Business Leaders & Founders Mentored" }
    ],
    bioPoints: [
      "Built an 8-enterprise empire across manufacturing, technology, exports, and real estate operating purely on systems.",
      "Global Tier-1 supplier to Walmart, Costco, Carrefour, and Tesco across 50+ countries.",
      "Direct employer providing sustainable livelihoods to over 2,500+ Indian families.",
      "Pioneered the Auto Pilot Business AI framework, empowering 50,000+ MSME owners to step out of daily operations.",
      "Featured across TEDx, BNI National Summits, Rotary International, EO, and prime industrial conferences."
    ]
  },

  trustMetrics: [
    { value: "50,000+", label: "Entrepreneurs Trained", icon: "Users" },
    { value: "8", label: "Autonomous Businesses", icon: "Building2" },
    { value: "₹1,000Cr+", label: "Revenue Generated", icon: "TrendingUp" },
    { value: "4.9/5", label: "Average Masterclass Rating", icon: "Star" }
  ],

  // 6 Critical Business Bottlenecks & AI Solutions (Titles rewritten with matched word counts)
  problemsAndSolutions: [
    {
      number: "01",
      // Original: "Everything Depends on You" (4 words)
      problemTitle: "Business Stops Without You", // 4 words
      problemDesc: "You cannot step away for even a single week without daily operations stalling, client deliverables failing, or urgent escalation calls.",
      image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a179956c858b71654d7501/e3d1638fe_generated_image.png",
      // Original: "The Purpose-People-Process AI Engine" (5 words)
      solutionTitle: "The Autonomous AutoPilot Operations Engine", // 5 words
      solutionDesc: "Deploy the proven 3-pillar blueprint that allows enterprises to operate smoothly without owner intervention. Implement autonomous decision protocols so your leadership team executes independently."
    },
    {
      number: "02",
      // Original: "Employees Don't Follow Any Process" (5 words)
      problemTitle: "Staff Ignores Standard Working Procedures", // 5 words
      problemDesc: "You prepare detailed SOPs and rules, but nobody follows them. Team members keep repeating avoidable errors and bombarding you for routine approvals.",
      image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a179956c858b71654d7501/12589d0f7_generated_image.png",
      // Original: "Interactive AI SOPs & Automated Accountability" (6 words)
      solutionTitle: "Smart Interactive SOPs & Self-Enforcing Dashboards", // 6 words
      solutionDesc: "Build self-executing, interactive SOPs using AI in under 3 minutes that guide employees step-by-step with real-time verification and zero micromanagement."
    },
    {
      number: "03",
      // Original: "Marketing Spend Without Predictable ROI" (5 words)
      problemTitle: "Marketing Budgets Burning Without Returns", // 5 words
      problemDesc: "Bleeding capital on digital marketing agencies and lead campaigns with abysmal conversions, poor lead follow-up, and lost commercial opportunities.",
      image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a179956c858b71654d7501/2aa75ab2e_generated_image.png",
      // Original: "Automated WhatsApp & Multi-Channel Funnel" (5 words)
      solutionTitle: "AI-Powered Inbound WhatsApp Sales Engine", // 5 words
      solutionDesc: "Capture inbound inquiries, qualify prospects automatically, and nurture leads to closing. Proven Case Study: ₹17.6 Crore revenue generated in 90 days via automated WhatsApp workflows."
    },
    {
      number: "04",
      // Original: "Cashflow Always Tight Despite Strong Revenue" (6 words)
      problemTitle: "Working Capital Trapped Despite Solid Turnover", // 6 words
      problemDesc: "Annual turnover looks impressive on paper, yet liquid cash remains trapped in overdue receivables, unpredictable overheads, and inventory blockage.",
      image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a179956c858b71654d7501/a6ec032b3_generated_image.png",
      // Original: "AI Cashflow Forecaster & Auto-Recovery Systems" (6 words)
      solutionTitle: "Automated Cashflow Tracking & Debt Recovery", // 6 words
      solutionDesc: "Deploy automated payment collection bots, calculate live transaction margins instantly, and unlock working capital trapped in aging invoices."
    },
    {
      number: "05",
      // Original: "Team Is Trapped In Constant Operational Chaos" (7 words)
      problemTitle: "Departments Trapped In Endless Operational Firefighting", // 6 words -> "Team Is Stuck In Constant Operational Firefighting" (7 words)
      problemDesc: "Endless daily crises, missed project deadlines, interpersonal friction among managers, and lack of clear accountability across critical business units.",
      image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a179956c858b71654d7501/506576843_generated_image.png",
      // Original: "AI KPI Scorecards & Delegation Dashboards" (6 words)
      solutionTitle: "Automated KPI Tracking & Real-Time Delegation", // 6 words
      solutionDesc: "Transform management with real-time KPI scorecards. AI tracks departmental velocity, flags delays proactively, and establishes transparent accountability."
    },
    {
      number: "06",
      // Original: "Zero Freedom of Time as an Entrepreneur" (7 words)
      problemTitle: "Zero Personal Time Freedom For Founders", // 6 words -> "Zero Freedom Of Personal Time For Entrepreneurs" (7 words)
      problemDesc: "You launched your company to achieve freedom, yet you now work 14-hour stressful shifts trapped inside operational firefighting and WhatsApp chaos.",
      image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a179956c858b71654d7501/024b3678b_generated_image.png",
      // Original: "Complete Autonomous Business Architecture" (4 words)
      solutionTitle: "Scalable AutoPilot Enterprise Operating System", // 5 words -> "Complete Scalable AutoPilot Business Architecture" (5 words)
      solutionDesc: "Automate repetitive managerial, financial, and client-facing workflows so your enterprise scales reliably even while you take extended personal time."
    }
  ],

  // AI Adoption Awareness Timeline
  notTechPersonTimeline: [
    {
      year: "1995",
      said: "Computers are meant only for scientists and software engineers.",
      reality: "Today, running even a neighborhood retail store requires computerized billing."
    },
    {
      year: "2005",
      said: "Smartphones with internet connectivity are an unnecessary business expense.",
      reality: "Today, over 95% of mission-critical commercial decisions happen on mobile devices."
    },
    {
      year: "2015",
      said: "WhatsApp is just a casual app for chatting with friends.",
      reality: "Today, 80%+ of Indian B2B trade, negotiations, and closures happen via WhatsApp."
    },
    {
      year: "2026",
      said: "AI is too technical; our traditional workforce cannot write code.",
      reality: "Modern AI works in conversational Hindi & English. If you can send a voice note, you can automate your business on AutoPilot."
    }
  ],

  // Quotes from Industry Authorities
  industryQuotes: [
    {
      quote: "Mark my words, AI will be far more dangerous than nukes.",
      name: "Elon Musk",
      role: "CEO — Tesla & SpaceX | Tech Innovator",
      image: "https://media.base44.com/images/public/69a179956c858b71654d7501/626f75a5f_image.png",
      accent: "#38BDF8"
    },
    {
      quote: "Agar Koi Aadmi 2026 Me AI Ka Business Nahi Kar Rha, To Wo Koi Business Nahi Kar Rha!",
      name: "Vijay Shekhar Sharma",
      role: "Founder & CEO — Paytm",
      image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a179956c858b71654d7501/056a36a73_image.png",
      accent: "#10B981"
    },
    {
      quote: "AI won't replace you — but the person using AI will.",
      name: "Jensen Huang",
      role: "Founder & CEO — NVIDIA",
      image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a179956c858b71654d7501/5d6a05c84_image.png",
      accent: "#A855F7"
    }
  ],

  // Who is it for vs Who is it not for
  whoShouldAttend: {
    forYouIf: [
      "You work 60+ stressful hours weekly, yet enterprise turnover has hit an agonizing plateau.",
      "You cannot step away on vacation without fielding 50+ urgent crisis calls from managers.",
      "Your employees constantly escalate routine problems instead of bringing self-executed solutions.",
      "You've tried hiring expensive senior leaders, but operational overhead skyrocketed without results.",
      "You are exhausted by daily firefighting and want a structured, self-governing business machine.",
      "You want practical, battle-tested AutoPilot AI blueprints designed for Indian MSMEs without coding."
    ],
    notForYouIf: [
      "You are searching for get-rich-quick shortcuts, crypto speculation, or passive trading tips.",
      "You are unwilling to invest 3.5 hours of dedicated focus to transform your business model.",
      "You believe you already know everything and resist adopting modern automation technology.",
      "You are a job seeker or student looking for software programming or coding certification."
    ]
  },

  // Awards & Recognition
  awards: [
    {
      title: "Philip Kotler Award",
      organization: "Excellence in Strategic Business Automation",
      image: "https://wsrv.nl/?url=ceoitbox.com/wp-content/uploads/2025/10/Frame-52.jpg&w=800&output=webp&q=75"
    },
    {
      title: "National Business Leadership Award",
      organization: "Premier Enterprise Scale & Excellence Forum",
      image: "https://wsrv.nl/?url=ceoitbox.com/wp-content/uploads/2025/10/Frame-56.jpg&w=800&output=webp&q=75"
    },
    {
      title: "Awarded As President",
      organization: "Rotary Club - Imperial District 3011",
      image: "https://wsrv.nl/?url=ceoitbox.com/wp-content/uploads/2025/10/Frame-50.jpg&w=800&output=webp&q=75"
    },
    {
      title: "Best Contribution In Education & MSME",
      organization: "National Business Leadership Conclave",
      image: "https://wsrv.nl/?url=ceoitbox.com/wp-content/uploads/2025/07/IMG_20221218_183030-scaled-e1752130505417-1024x652.jpg&w=800&output=webp&q=75"
    },
    {
      title: "Excellence in Enterprise Automation",
      organization: "Global MSME Scalability Forum",
      image: "https://wsrv.nl/?url=ceoitbox.com/wp-content/uploads/2025/10/Frame-53.jpg&w=800&output=webp&q=75"
    },
    {
      title: "Tech Innovation Felicitation",
      organization: "Apex Indian Industry & Trade Council",
      image: "https://wsrv.nl/?url=ceoitbox.com/wp-content/uploads/2025/10/Frame-54.jpg&w=800&output=webp&q=75"
    }
  ],

  // Featured Media Recognition
  featuredIn: [
    { name: "TEDx", logo: "https://ceoitbox.com/wp-content/uploads/2025/06/tedx-logo-1.png" },
    { name: "BNI India", logo: "https://ceoitbox.com/wp-content/uploads/2025/06/bni-logo_brandlogos.net_vdxgj-1.png" },
    { name: "Rotary International", logo: "https://ceoitbox.com/wp-content/uploads/2025/06/rotary-logo-png-transparent-2048x767.png" },
    { name: "Entrepreneurs' Organization", logo: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a179956c858b71654d7501/9a05f78d5_6dc16989-41ba-4e70-a7cb-9e686af2d1d5.png" },
    { name: "JITO International", logo: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a179956c858b71654d7501/3417663f2_Untitleddesign11.png" }
  ],

  // Trusted Brand Clients
  clientLogos: [
    { name: "Advance Panels", logo: "https://ceoitbox.com/wp-content/uploads/2025/08/Logo-Advance-e1755578284435.png" },
    { name: "Aludecor", logo: "https://ceoitbox.com/wp-content/uploads/2025/08/Logo-Aludecor-e1755578235354.png" },
    { name: "Bikano Foods", logo: "https://ceoitbox.com/wp-content/uploads/2025/08/Logo-Bikano-e1755578192695.png" },
    { name: "Meena Bazaar", logo: "https://ceoitbox.com/wp-content/uploads/2025/08/Logo-Meena-Bazar-e1755578080459.png" },
    { name: "K.R. Mangalam World School", logo: "https://ceoitbox.com/wp-content/uploads/2025/08/Logo-KR-MAngalam-e1755578156511.png" },
    { name: "Bika Group", logo: "https://ceoitbox.com/wp-content/uploads/2025/06/Logo-Bika-e1750853153191.png" },
    { name: "Okaya Power", logo: "https://ceoitbox.com/wp-content/uploads/2025/06/Logo-Okaya-e1750853204462.png" },
    { name: "Honda Siel", logo: "https://ceoitbox.com/wp-content/uploads/2025/06/Logo-Honda-e1750853085989.png" }
  ],

  // FAQs
  faqs: [
    {
      q: "I am not tech-savvy. Will I actually be able to understand and implement this?",
      a: "Absolutely 100%. If you can use WhatsApp and Google search, you can run your business on AutoPilot. Rohit Singh breaks down complex workflows into simple, conversational prompts and step-by-step frameworks in plain Hindi and English. There is zero coding, zero technical jargon, and zero engineering required."
    },
    {
      q: "Will there be a recording or replay provided?",
      a: "No. This is an exclusive live-only masterclass with direct interactive Q&A. The strategies shared involve proprietary live blueprints and real business case studies. To experience the full transformation and have your specific business bottlenecks addressed, you must attend live."
    },
    {
      q: "Is this only for large corporate enterprises or also for small business owners?",
      a: "Whether your business generates ₹25 Lakhs or ₹100 Crores annually, the Auto Pilot Business AI systems apply equally. The operational chaos of employees, sales follow-ups, inventory, and cash flow is fundamentally identical — only the scale varies. In fact, smaller teams benefit even faster because they can implement AI within 48 hours."
    },
    {
      q: "What if I can't attend the full 3.5 hours?",
      a: "We strongly advise blocking the full 3.5 hours in your calendar to get the full breakthrough. However, you can join slightly late if unavoidable. The final hour contains the high-value live demonstration of Rohit's private automation stack and interactive audience Q&A."
    },
    {
      q: "Will you provide ready-to-use AI prompts and SOP templates?",
      a: "Yes! Every registered attendee receives our exclusive Auto Pilot Business AI Toolkit, containing copy-paste business automation prompts, SOP creation templates, and WhatsApp sales workflow blueprints demonstrated live during the session."
    },
    {
      q: "How will I join the masterclass after completing registration?",
      a: "Immediately upon successful payment, you will receive an instant confirmation on screen with a direct link to join our VIP WhatsApp Masterclass Community. You will also receive an email and WhatsApp message with your personal Zoom access credentials and calendar invite."
    }
  ],

  // Fast-Action Bonuses
  bonuses: [
    {
      title: "AutoPilot Business AI Prompt Vault",
      value: "₹4,999",
      desc: "50+ ready-to-use tested prompts for sales, hiring, SOP generation, and customer support."
    },
    {
      title: "The 3-Step SOP Master Framework",
      value: "₹2,999",
      desc: "Turn messy manual operations into bulletproof autonomous systems your team follows willingly."
    },
    {
      title: "VIP WhatsApp Masterclass Community Access",
      value: "₹1,999",
      desc: "Network with over 1,000+ forward-thinking business owners and entrepreneurs across India."
    }
  ],

  // FOMO notifications
  fomoNotifications: [
    { name: "Rajesh Agarwal", city: "Surat", timeAgo: "just now" },
    { name: "Pooja Sharma", city: "Delhi NCR", timeAgo: "2 mins ago" },
    { name: "Vikram Malhotra", city: "Mumbai", timeAgo: "4 mins ago" },
    { name: "Sunil Patel", city: "Ahmedabad", timeAgo: "6 mins ago" },
    { name: "Anil Singhania", city: "Bengaluru", timeAgo: "8 mins ago" },
    { name: "Deepak Mehta", city: "Jaipur", timeAgo: "11 mins ago" },
    { name: "Kavita Reddy", city: "Hyderabad", timeAgo: "14 mins ago" }
  ]
};
