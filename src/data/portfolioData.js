import sayaliPortrait from '../assets/Sayali.png';
import maxunoVideo from '../assets/Maxunovideo.mp4';
import datingAppVideo from '../assets/Datingappvideo.mp4';
import datingLogin1 from '../assets/Datingapplogin.jpeg';
import datingLogin2 from '../assets/Datingapplogin2.jpeg';
import datingLogin3 from '../assets/Datingapplogin3.jpeg';
import datingLogin4 from '../assets/Datingapplogin4.jpeg';
import datingPanel1 from '../assets/Datingpanel1.png';
import datingPanel2 from '../assets/datingpanel2.png';
import foodDel1 from '../assets/Fooddel1.png';
import foodDel2 from '../assets/Fooddel2.png';
import resumePdf from '../assets/Sayali Shinde Resume (3).pdf';

export const PERSONAL_INFO = {
  name: 'Sayali Shinde',
  initials: 'SS',
  role: 'React Developer (React.js & React Native)',
  rolesCycle: [
    'React.js Web Developer',
    'React Native Mobile Engineer',
    'Real-Time & Payment Integrator',
    'UI-Focused Frontend Builder',
  ],
  tagline:
    'Building responsive web platforms and cross-platform Android & iOS applications with real-time interactivity, native integrations, and seamless payment workflows.',
  bio: 'React Developer experienced in building responsive web and cross-platform mobile applications using React.js and React Native. Skilled in real-time features, native integrations, state management, REST API integration, authentication, and payment gateway integration.',
  experienceNote:
    'Delivered production mobile and admin systems including gaming & agent management at Walstar Technologies Pvt. Ltd., real-time dating platforms with Socket.IO & Stripe, and responsive React web dashboards.',
  avatar: sayaliPortrait,
  phone: '+91-9561986798',
  phoneHref: 'tel:+919561986798',
  email: 'sayalishinde6798@gmail.com',
  emailHref: 'mailto:sayalishinde6798@gmail.com',
  linkedin: 'linkedin.com/in/sayali-shinde-dev',
  linkedinHref: 'https://www.linkedin.com/in/sayali-shinde-dev',
  locationShort: 'Kolhapur, Maharashtra, India',
  locationFull:
    'A/P Wakare, Tal. Karvir, Dist. Kolhapur, Maharashtra, India - 416526',
  availability: 'Open to React.js & React Native Opportunities',
  resumePdf,
  resumeFileName: 'Sayali_Shinde_Resume.pdf',
};

export const HERO_METRICS = [
  { value: '4', label: 'Featured Projects', icon: 'bi-layers' },
  { value: 'Web & Mobile', label: 'React.js & React Native', icon: 'bi-phone' },
  { value: 'Real-Time', label: 'Socket.IO, FCM & Payments', icon: 'bi-lightning-charge' },
];

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const CORE_PILLARS = [
  {
    icon: 'bi-phone-flip',
    title: 'Cross-Platform Mobile Apps',
    description:
      'Production-ready Android & iOS apps built with React Native, React Navigation (Stack, Tab, Drawer), AsyncStorage, and i18next multilingual support.',
    accent: 'primary',
  },
  {
    icon: 'bi-broadcast',
    title: 'Real-Time & Native Bridges',
    description:
      'Low-latency Socket.IO chat with typing indicators & reactions, Firebase Cloud Messaging (FCM), Notifee push notifications, Geolocation, and WebView.',
    accent: 'teal',
  },
  {
    icon: 'bi-credit-card-2-front',
    title: 'Payments & Auth Architecture',
    description:
      'Secure JWT auth with automatic token-expiry logout, Redux Toolkit & Persist state sync, and Razorpay (UPI/QR/NetBanking) & Stripe Checkout integration.',
    accent: 'violet',
  },
  {
    icon: 'bi-window-sidebar',
    title: 'Responsive Web & Admin Panels',
    description:
      'Fast, responsive React.js & Vite web apps and moderation dashboards featuring pagination, filtering, dynamic plan provisioning, and Vercel deployment.',
    accent: 'amber',
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'mobile-frontend',
    title: 'Mobile & Frontend',
    subtitle: 'UI Engineering & State Architecture',
    icon: 'bi-code-slash',
    skills: [
      { name: 'React Native', icon: 'bi-phone-fill', tag: 'Android & iOS' },
      { name: 'React.js', icon: 'bi-filetype-jsx', tag: 'Web & SPA' },
      { name: 'JavaScript (ES6+)', icon: 'bi-braces', tag: 'Core Language' },
      { name: 'Redux Toolkit & Persist', icon: 'bi-diagram-3-fill', tag: 'State Sync' },
      { name: 'Bootstrap 5', icon: 'bi-bootstrap-fill', tag: 'Responsive UI' },
      { name: 'HTML5 & CSS3', icon: 'bi-layout-text-window-reverse', tag: 'Semantic & Grid' },
      { name: 'Vite', icon: 'bi-lightning-charge-fill', tag: 'Modern Build' },
      { name: 'React Navigation', icon: 'bi-signpost-split-fill', tag: 'Stack / Tab / Drawer' },
    ],
  },
  {
    id: 'realtime-native',
    title: 'Real-Time & Native',
    subtitle: 'Live Events & Device Capabilities',
    icon: 'bi-cpu',
    skills: [
      { name: 'Socket.IO', icon: 'bi-broadcast-pin', tag: 'Real-Time Chat' },
      { name: 'Firebase Cloud Messaging', icon: 'bi-bell-fill', tag: 'Push Alerts' },
      { name: 'Notifee', icon: 'bi-app-indicator', tag: 'Rich Notifications' },
      { name: 'Geolocation / GPS', icon: 'bi-geo-alt-fill', tag: 'Location Matching' },
      { name: 'AsyncStorage', icon: 'bi-database-fill', tag: 'Offline Persistence' },
      { name: 'React Native WebView', icon: 'bi-window-stack', tag: 'Embedded Checkout' },
      { name: 'i18next', icon: 'bi-translate', tag: 'Multilingual Apps' },
    ],
  },
  {
    id: 'api-tooling',
    title: 'API, Payments & Tooling',
    subtitle: 'Backend Integration & Delivery',
    icon: 'bi-hdd-network',
    skills: [
      { name: 'REST APIs & Axios', icon: 'bi-arrow-left-right', tag: 'Interceptors & Auth' },
      { name: 'JWT Authentication', icon: 'bi-shield-lock-fill', tag: 'Token Expiry Handling' },
      { name: 'Razorpay Integration', icon: 'bi-qr-code-scan', tag: 'UPI, Cards & QR' },
      { name: 'Stripe Checkout', icon: 'bi-credit-card-2-front-fill', tag: 'Subscriptions' },
      { name: 'react-select', icon: 'bi-funnel-fill', tag: 'Admin Filtering' },
      { name: 'Git & Version Control', icon: 'bi-git', tag: 'Collaboration' },
      { name: 'Vercel', icon: 'bi-cloud-upload-fill', tag: 'CI/CD Deployment' },
    ],
  },
];

export const PROJECTS = [
  {
    id: 'maxuno',
    title: 'MAXUNO — Mobile Gaming & Agent Management App',
    shortTitle: 'MAXUNO Mobile App',
    category: 'mobile',
    categoryLabel: 'React Native Mobile',
    company: 'Walstar Technologies Pvt. Ltd.',
    summary:
      'Cross-platform Android and iOS application for gaming operations, wallet management, online payments, agent management, and user support.',
    techStack: [
      'React Native',
      'JavaScript',
      'Redux Toolkit',
      'Redux Persist',
      'REST APIs',
      'Axios',
      'Razorpay',
      'React Navigation',
      'AsyncStorage',
      'i18next',
    ],
    highlights: [
      'Integrated REST APIs using Axios and managed application state and session persistence with Redux Toolkit and Redux Persist.',
      'Integrated Razorpay for UPI, cards, net banking, and Dynamic QR Code payments; developed wallet deposits, withdrawal requests, and transaction history.',
      'Implemented authentication, automatic logout on token expiry, multilingual support (i18next), and Stack, Tab, and Drawer navigation.',
      'Developed gaming entry, results, dashboard, and support ticket functionalities.',
    ],
    media: [
      {
        type: 'video',
        src: maxunoVideo,
        label: 'App Walkthrough Demo',
        aspect: 'portrait',
      },
    ],
    accentGradient:
      'linear-gradient(135deg, #fdf2f8 0%, #f3e8ff 100%)',
    featured: true,
  },
  {
    id: 'dating-mobile',
    title: 'Real-Time Dating & Social Networking Mobile App',
    shortTitle: 'Spark Dating Mobile App',
    category: 'mobile',
    categoryLabel: 'React Native Mobile',
    company: 'Cross-Platform Mobile Product',
    summary:
      'Cross-platform dating application featuring real-time Socket.IO chat, GPS-based location matching, push notifications, and Stripe subscription checkout.',
    techStack: [
      'React Native',
      'Redux Toolkit',
      'Socket.IO',
      'Firebase FCM',
      'Notifee',
      'Stripe',
      'WebView',
      'Geolocation',
    ],
    highlights: [
      'Built real-time chat features including typing indicators, message reactions, and media sharing powered by Socket.IO.',
      'Integrated Firebase Cloud Messaging (FCM) and Notifee for foreground and background push notifications.',
      'Implemented GPS-based live location capture & matching alongside OTP verification and onboarding flows.',
      'Integrated Stripe subscription checkout via React Native WebView with feature-based search and swipe limits.',
    ],
    media: [
      {
        type: 'video',
        src: datingAppVideo,
        label: 'Live App Demo',
        aspect: 'portrait',
      },
      {
        type: 'image',
        src: datingLogin1,
        label: '01 • Create Account',
        aspect: 'portrait',
      },
      {
        type: 'image',
        src: datingLogin2,
        label: '02 • Live GPS Location',
        aspect: 'portrait',
      },
      {
        type: 'image',
        src: datingLogin3,
        label: '03 • Welcome & Login',
        aspect: 'portrait',
      },
      {
        type: 'image',
        src: datingLogin4,
        label: '04 • OTP Verification',
        aspect: 'portrait',
      },
    ],
    accentGradient:
      'linear-gradient(135deg, #fff1f2 0%, #fce7f3 50%, #f5f3ff 100%)',
    featured: true,
  },
  {
    id: 'dating-admin',
    title: 'Dating App Admin Panel',
    shortTitle: 'Two Strings Admin Panel',
    urlLabel: 'datingapp-adminpanel.vercel.app',
    liveUrl: 'https://datingapp-adminpanel.vercel.app/',
    category: 'web',
    categoryLabel: 'React.js Web App',
    company: 'Deployed on Vercel',
    summary:
      'Responsive admin dashboard with JWT-authenticated APIs, multi-filter user management, moderation workflows, and Stripe subscription provisioning.',
    techStack: [
      'React.js',
      'Vite',
      'Axios',
      'JWT Authentication',
      'Stripe',
      'react-select',
      'Vercel',
    ],
    highlights: [
      'Built a responsive admin dashboard with JWT-authenticated APIs, user search/filtering, and server-ready pagination.',
      'Implemented account moderation workflows for warnings, activation/deactivation, reported users, and support tickets.',
      'Developed a dynamic subscription manager to configure plans and pricing, handle Stripe provisioning, and manage feature-level permissions.',
      'Deployed production build on Vercel with clean modular component structure.',
    ],
    media: [
      {
        type: 'image',
        src: datingPanel2,
        label: 'Admin Dashboard & User Directory',
        aspect: 'landscape',
      },
      {
        type: 'image',
        src: datingPanel1,
        label: 'Protected Admin Login Portal',
        aspect: 'landscape',
      },
    ],
    accentGradient:
      'linear-gradient(135deg, #fce7f3 0%, #ede9fe 100%)',
    featured: true,
  },
  {
    id: 'food-delivery',
    title: 'Tomato — Food Delivery Web App',
    shortTitle: 'Food Delivery Web App',
    urlLabel: 'tomato-food-order.vercel.app',
    category: 'web',
    categoryLabel: 'React.js Web App',
    company: 'Interactive Frontend Project',
    summary:
      'Interactive restaurant ordering frontend featuring category exploration, search & filtering, cart quantity management, and dynamic total calculation.',
    techStack: ['React.js', 'HTML5', 'CSS3', 'JavaScript (ES6+)'],
    highlights: [
      'Built responsive menu browsing with interactive food category carousels and dish filtering.',
      'Implemented real-time search, cart item addition/removal, quantity controls, and dynamic order subtotal calculations.',
      'Designed clean card layouts, ratings, and smooth state-driven UI transitions.',
    ],
    media: [
      {
        type: 'image',
        src: foodDel1,
        label: 'Hero Banner & Navigation',
        aspect: 'landscape',
      },
      {
        type: 'image',
        src: foodDel2,
        label: 'Category Filter & Dish Grid',
        aspect: 'landscape',
      },
    ],
    accentGradient:
      'linear-gradient(135deg, #fff7ed 0%, #ffe4e6 100%)',
    featured: false,
  },
];

export const EDUCATION = [
  {
    degree: 'B.Tech — Computer Science & Engineering',
    institution: 'D. Y. Patil College of Engineering, Kolhapur',
    score: '75.05%',
    badge: 'Undergraduate Degree',
    icon: 'bi-mortarboard-fill',
  },
  {
    degree: 'Higher Secondary School (12th)',
    institution: 'Sau. S. M. Lohiya Junior College, Kolhapur',
    score: '84.33%',
    badge: 'HSC',
    icon: 'bi-book-half',
  },
  {
    degree: 'Secondary School (10th)',
    institution: "Princess Padmaraje Girls' High School, Kolhapur",
    score: '91.20%',
    badge: 'SSC',
    icon: 'bi-award',
  },
];

export const EXPERIENCE_HIGHLIGHTS = [
  {
    role: 'React Native & React.js Developer',
    organization: 'Walstar Technologies Pvt. Ltd.',
    project: 'MAXUNO — Mobile Gaming & Agent Management Application',
    description:
      'Engineered cross-platform Android & iOS features including Razorpay UPI/Dynamic QR payments, wallet deposits/withdrawals, Redux Persist session management, automatic token-expiry logout, i18next localization, and Stack/Tab/Drawer navigation.',
  },
];

export const AWARDS_CERTIFICATIONS = [
  {
    title: 'First Rank Certificate — Poster Presentation Event',
    issuer: 'DYPSN, Kolhapur',
    icon: 'bi-trophy-fill',
    highlight: '1st Place',
  },
  {
    title: 'Participant Certificate — Poster Presentation',
    issuer: 'Technochem National Level Technical Event, DYPCET',
    icon: 'bi-patch-check-fill',
    highlight: 'National Event',
  },
  {
    title: 'Course Completion Certificate — Frontend Development',
    issuer: 'Certified Frontend Track',
    icon: 'bi-file-earmark-code-fill',
    highlight: 'Certification',
  },
];
