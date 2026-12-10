// Plain screenshots of each live site (the *.png social images already contain the title)
import articles from "../assets/images/screenshots/articles-blog-screenshot.png";
import whatsapp from "../assets/images/screenshots/whatsapp-clone-screenshot.jpg";
import carpentry from "../assets/images/screenshots/archi-carpenter-screenshot.jpg";
import rennello from "../assets/images/screenshots/rennello-screenshot.jpg";
import zmovie from "../assets/images/screenshots/zmovie-screenshot.jpg";
import landing from "../assets/images/screenshots/menu-landing-screenshot.jpg";
import narenj from "../assets/images/screenshots/narenj-menu-screenshot.jpg";
import education from "../assets/images/screenshots/education-landing-screenshot.jpg";

const projectsList = [
  {
    id: "narenj-menu",
    title: "Narenj",
    subtitle: "QR Digital Menu with WhatsApp Ordering",
    teamSize: null,
    src: narenj,
    live: "https://sa3ed-031.github.io/narenj-menu/",
    code: null,
    tech: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind",
      "Motion",
      "GitHub Actions",
    ],
    description:
      "QR digital menu for a café concept: customers scan the table's QR code, browse the menu and send their order straight to the café's WhatsApp. Built on my own reusable menu template that I use for client menus.",
    highlights: [
      "Cart with dine-in, pickup and delivery orders, sent as a formatted WhatsApp message with table number and notes",
      "One template, many cafés: menu data, theme colors, fonts and brand assets come from typed config files",
      "Swipe-to-close cart sheet, auto-centering category tabs and reduced-motion support",
      "Full Arabic RTL identity with local fonts, optimized WebP photos and Open Graph preview",
    ],
    featured: true,
  },
  {
    id: "education-landing",
    title: "Al-Noor Institute",
    subtitle: "Figma to React Landing Page",
    teamSize: null,
    src: education,
    live: "https://sa3ed-031.github.io/education-landing-react/",
    code: "https://github.com/Sa3ed-031/education-landing-react",
    tech: ["React", "Tailwind", "Vite", "AOS", "GitHub Actions"],
    description:
      "Responsive landing page for a fictional training institute, built section by section from a Figma design, then filled with complete, realistic content.",
    highlights: [
      "Close to the Figma design in spacing, typography and layout, from mobile to large desktop",
      "Transparent navbar that switches its text color to stay readable over dark and light sections",
      "Smooth anchor links that stop below the fixed navbar, with AOS scroll animations",
      "Open Graph tags and a custom preview image for sharing on WhatsApp, Telegram and LinkedIn",
    ],
    featured: true,
  },
  {
    id: "landing-template",
    title: "Landing Template",
    subtitle: "Next.js Landing Page Template",
    teamSize: null,
    src: landing,
    live: "https://sa3ed-031.github.io/menu-landing/",
    code: "https://github.com/Sa3ed-031/landing-template",
    tech: ["Next.js", "TypeScript", "Tailwind", "Motion", "GitHub Actions"],
    description:
      "Reusable landing page template where a new page takes three config files: theme, fonts and content. The live demo is a QR digital menu service page built with it.",
    highlights: [
      "Components hold no text, colors or fonts: everything comes from typed config files",
      "Reorder or hide any section from the content file, with automatic alternating backgrounds",
      "Full RTL & LTR support, static export and zero-config deploy with GitHub Actions",
    ],
    featured: true,
  },
  {
    id: "rennello",
    title: "Rennello",
    subtitle: "Service Workshop Platform",
    teamSize: 6,
    src: rennello,
    live: null,
    code: null,
    tech: [
      "React",
      "Redux",
      "Context API",
      "React Router",
      "Axios",
      "API",
      "Tailwind",
      "MUI",
      "Motion",
    ],
    description:
      "4th-year team project connecting customers with local service workshops, with role-based access for customers, owners and admins.",
    highlights: [
      "Built the homepage and the full registration & login flow",
      "Built the customer-side flow and request-details pages with status tracking (pending, approved, active, complete)",
      'Built the "My Workshop" page for owners, consuming the teammates\' Laravel REST API',
    ],
    featured: true,
  },
  {
    id: "zmovie",
    title: "ZMovie",
    subtitle: "Movie & TV Discovery Platform",
    teamSize: null,
    src: zmovie,
    live: null,
    code: "https://github.com/Sa3ed-031/zmovie",
    tech: [
      "React",
      "React Router",
      "Context API",
      "Axios",
      "API",
      "Tailwind",
      "MUI",
    ],
    description:
      "Movie and TV discovery platform powered by the TMDB API, with search, filters, trailers and a personal watchlist.",
    highlights: [
      "7 pages with search, genre/year/rating filters and pagination",
      "Centralized API layer and a custom useFetch hook",
      "Trailers, cast and similar titles",
    ],
    featured: true,
  },
  {
    id: "archi-carpenter",
    title: "Archi Carpenter",
    subtitle: "Business Website Concept",
    teamSize: null,
    src: carpentry,
    live: "https://sa3ed-archi-carpenter.netlify.app",
    code: "https://github.com/Sa3ed-031/Archi-Carpenter",
    tech: ["React", "React Router", "CSS", "MUI", "GSAP", "Context API"],
    description:
      "Responsive multi-page website concept for a carpentry business.",
    highlights: [
      "5 routed pages plus a custom 404 page",
      "GSAP animations, a Leaflet map and a contact form",
      "SEO and Open Graph tags",
    ],
    featured: false,
  },
  {
    id: "tech-insight",
    title: "Tech Insight",
    subtitle: "Tech Articles Blog",
    teamSize: null,
    src: articles,
    live: "https://sa3ed-tech-insights-articles.netlify.app",
    code: "https://github.com/Sa3ed-031/tech-insight-articles",
    tech: ["React", "React Router", "Context API", "CSS", "CSS Modules", "API"],
    description:
      "Responsive tech blog powered by the DEV Community API, with list and grid views, bookmarks, filters, pagination, light/dark mode, and About & Contact pages.",
    highlights: [
      "Live articles and full article pages from the DEV Community API, credited to their authors",
      "List and grid views, filters, pagination and bookmarks with a live counter",
      "Light/dark mode with CSS variables, and per-component CSS Modules",
      "About, Contact and 404 pages, with an accessible, validated contact form that opens a ready-to-send email",
    ],
    featured: false,
  },
  {
    id: "whatsapp-clone",
    title: "WhatsApp Clone",
    subtitle: "Chat App UI Clone",
    teamSize: null,
    src: whatsapp,
    live: "https://sa3ed-chatsapp.netlify.app",
    code: "https://github.com/Sa3ed-031/whatsapp-clone",
    tech: ["React", "CSS", "MUI", "Context API", "Local Storage"],
    description:
      "WhatsApp-style chat app with private chats, groups and broadcast messaging, running fully in the browser.",
    highlights: [
      "10+ screens on a client-side data model",
      "Group creation with broadcasting",
      "SHA-256 password hashing",
    ],
    featured: false,
  },
];

export default projectsList;
