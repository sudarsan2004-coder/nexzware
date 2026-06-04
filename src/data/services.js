import {
  Code2, Globe, Smartphone, Palette, Megaphone, Bot, Cloud, ShieldCheck,
  Headphones, GraduationCap
} from "lucide-react";

export const services = [
  {
    slug: "software-development",
    title: "Software Development",
    tagline: "We Code. We Build. We Deliver.",
    short: "Custom software, web apps, mobile apps, ERP, CRM and enterprise solutions.",
    icon: Code2,
    gradient: "blue",
    points: [
      "Custom Software Development", "Web Application Development", "Mobile Application Development",
      "Enterprise Software Solutions", "Cloud Based Solutions", "Software Maintenance",
      "Testing & Quality Assurance", "Support & Maintenance"
    ],
    tech: ["Java", ".NET", "PHP", "Python", "Node.js", "React", "Angular", "Laravel", "MySQL", "MongoDB", "Firebase", "AWS"],
    ideal: ["Retail & E-Commerce", "Healthcare", "Education", "Real Estate", "Finance", "Manufacturing"]
  },
  {
    slug: "website-development",
    title: "Website Development",
    tagline: "Powerful Websites. Real Results.",
    short: "Responsive, SEO-friendly and fast websites for business growth.",
    icon: Globe,
    gradient: "blue",
    points: [
      "Business Websites", "E-Commerce Websites", "Portfolio Websites", "Corporate Websites",
      "School & College Websites", "Hospital & Clinic Websites", "Real Estate Websites", "Hotel & Restaurant Websites"
    ],
    tech: ["WordPress", "Laravel", "React", "PHP", "HTML5", "CSS3", "JavaScript", "Bootstrap"],
    ideal: ["Startups", "Small Business", "Corporate Brands", "Schools", "Clinics", "Real Estate"]
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    tagline: "Ideas in Your Mind. Apps in Your Hand.",
    short: "Android, iOS and cross-platform mobile apps.",
    icon: Smartphone,
    gradient: "blue",
    points: [
      "Android Development", "iOS Development", "Cross-Platform Development", "E-Commerce Apps",
      "Food Delivery Apps", "Booking Apps", "Fintech Apps", "Enterprise Apps"
    ],
    tech: ["Kotlin", "Swift", "Flutter", "React Native", "Java", "Firebase", "Node.js", "MongoDB", "PHP", "MySQL"],
    ideal: ["E-Commerce", "Food Delivery", "Booking", "Education", "Healthcare", "Finance"]
  },
  {
    slug: "ui-ux-graphic-design",
    title: "UI/UX & Graphic Design",
    tagline: "Great Design. Better Experience. Stronger Brand.",
    short: "Modern UI design, branding, posters, brochures and creative graphics.",
    icon: Palette,
    gradient: "purple",
    points: [
      "User Research & Analysis", "Wireframing & Prototyping", "Web & Mobile App UI Design",
      "Logo Design & Branding", "Social Media Creatives", "Brochures & Flyers", "Business Cards", "Presentation Design"
    ],
    tech: ["Figma", "Adobe XD", "Photoshop", "Illustrator", "InDesign", "Canva", "Sketch"],
    ideal: ["Websites", "Mobile Apps", "SaaS Products", "Startups", "Brands", "Campaigns"]
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    tagline: "More Traffic. More Leads. More Sales.",
    short: "SEO, ads, social media, content marketing and lead generation.",
    icon: Megaphone,
    gradient: "gold",
    points: [
      "Search Engine Optimization", "Google Ads PPC", "Social Media Marketing", "Content Marketing",
      "Email Marketing", "E-Commerce Marketing", "YouTube Marketing", "Online Reputation Management"
    ],
    tech: ["Google Ads", "Meta Ads", "SEO Tools", "Analytics", "YouTube", "LinkedIn", "Email Tools"],
    ideal: ["Startups", "Small Businesses", "E-Commerce", "Education", "Healthcare", "Real Estate"]
  },
  {
    slug: "ai-automation",
    title: "AI & Automation",
    tagline: "Automate Tasks. Accelerate Growth. Stay Ahead.",
    short: "AI chatbots, WhatsApp automation, workflow automation and voice agents.",
    icon: Bot,
    gradient: "purple",
    points: [
      "AI Chatbots", "WhatsApp Automation", "Business Process Automation", "Email Automation",
      "Lead Generation Automation", "AI Voice Agents", "Workflow Automation", "Customer Support Bots"
    ],
    tech: ["OpenAI", "ChatGPT", "Python", "Zapier", "Make", "Twilio", "Dialogflow", "ManyChat"],
    ideal: ["E-Commerce", "Startups", "Real Estate", "Education", "Healthcare", "Agencies"]
  },
  {
    slug: "aws-cloud-services",
    title: "AWS Cloud Services",
    tagline: "Build on AWS. Innovate Faster. Grow Stronger.",
    short: "Cloud migration, infrastructure, storage, monitoring and backup.",
    icon: Cloud,
    gradient: "orange",
    points: [
      "Cloud Migration", "Cloud Infrastructure", "Storage Solutions", "Security & Compliance",
      "Cloud Monitoring", "Backup & Disaster Recovery", "Cost Optimization", "Scalable Architecture"
    ],
    tech: ["Amazon EC2", "Amazon S3", "Amazon RDS", "Lambda", "VPC", "CloudFront", "CloudWatch", "IAM", "Route 53"],
    ideal: ["Startups", "E-Commerce", "Web Apps", "AI Workloads", "Enterprises", "Large Systems"]
  },
  {
    slug: "cyber-security",
    title: "Cyber Security Solutions",
    tagline: "Secure Your Business. Secure Your Future.",
    short: "Protect your systems, data and customers from cyber threats.",
    icon: ShieldCheck,
    gradient: "blue",
    points: [
      "Vulnerability Assessment", "Penetration Testing", "Network Security", "Endpoint Protection",
      "Email & Phishing Protection", "Data Protection", "Security Audit", "Compliance"
    ],
    tech: ["SIEM", "Palo Alto", "Fortinet", "CrowdStrike", "Tenable", "Sophos", "Microsoft Defender", "Wireshark"],
    ideal: ["SMBs", "E-Commerce", "Education", "Healthcare", "Finance", "Government"]
  },
  {
    slug: "it-support-maintenance",
    title: "IT Support & Maintenance",
    tagline: "We Maintain Your IT. You Maintain Your Lead.",
    short: "24/7 support, monitoring, maintenance and network support.",
    icon: Headphones,
    gradient: "blue",
    points: [
      "Help Desk Support", "System Monitoring", "Maintenance & Updates", "Network Support",
      "Data Backup & Recovery", "User Access Management", "Hardware Support", "Remote Support"
    ],
    tech: ["Monitoring", "Ticketing", "Backup Tools", "Remote Support", "Security Tools"],
    ideal: ["SMBs", "Startups", "Enterprises", "Remote Teams", "Non-Profits"]
  },
  {
    slug: "training-placement",
    title: "Training & Placement",
    tagline: "Learn. Grow. Get Placed.",
    short: "Industry-focused training, projects, certifications and placement support.",
    icon: GraduationCap,
    gradient: "blue",
    points: [
      "Industry-Focused Training", "Hands-on Live Projects", "Certification Programs",
      "Placement Assistance", "Resume Preparation", "Interview Support"
    ],
    tech: ["React", "Java", "Spring Boot", "MySQL", "Python", "Cloud", "Digital Marketing"],
    ideal: ["Students", "Freshers", "Career Switchers", "Job Seekers"]
  }
];

export const whyChoose = [
  "Expert Team", "Quality Assured", "Customer Focused", "Innovative Solutions",
  "Affordable Pricing", "On-Time Delivery", "24/7 Support", "Reliable & Secure"
];
