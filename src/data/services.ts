import type { LucideIcon } from "lucide-react";

import {
  Building2,
  ShoppingCart,
  PanelsTopLeft,
  AppWindow,
  UserRound,
  Code2,
  LayoutDashboard,
  Gauge,
} from "lucide-react";

interface Service {
  id: number;
  icon: LucideIcon;
  title: string;
  shortDescription: string;
  longDescription: string;
  features: string[];
}

export const services: Service[] = [
  {
    id: 1,
    icon: Building2,
    title: "Business Website",
    shortDescription:
      "Professional websites that build trust and help businesses grow online.",
    longDescription:
      "Modern, responsive websites that showcase your business, services, and brand while making it easy for customers to connect with you.",
    features: [
      "Modern UI design",
      "Responsive design",
      "SEO-friendly structure",
      "Contact forms",
      "Fast performance",
      "Easy maintenance",
    ],
  },

  {
    id: 2,
    icon: ShoppingCart,
    title: "E-commerce",
    shortDescription:
      "Modern online stores designed to showcase products and turn visitors into customers.",
    longDescription:
      "User-friendly online stores that make it easy to showcase products, manage shopping experiences, and grow your online business.",
    features: [
      "Product catalog",
      "Product detail pages",
      "Shopping cart",
      "Product filtering",
      "Search functionality",
      "Responsive design",
    ],
  },

  {
    id: 3,
    icon: PanelsTopLeft,
    title: "Landing Page",
    shortDescription:
      "Focused landing pages designed to capture attention and drive conversions.",
    longDescription:
      "High-converting landing pages designed around your goals, with clear messaging, strong visuals, and effective calls to action.",
    features: [
      "Conversion-focused design",
      "Strong CTAs",
      "Responsive layout",
      "Lead forms",
      "Fast performance",
      "SEO-friendly structure",
    ],
  },

  {
    id: 4,
    icon: AppWindow,
    title: "Web Application",
    shortDescription:
      "Interactive web applications built around your specific business or user needs.",
    longDescription:
      "Interactive and scalable web applications that solve real business problems through modern interfaces, data, and integrations.",
    features: [
      "Interactive UI",
      "Authentication",
      "Database integration",
      "API integration",
      "Data management",
      "Scalable architecture",
    ],
  },

  {
    id: 5,
    icon: UserRound,
    title: "Portfolio",
    shortDescription:
      "Personal portfolios that showcase your work, skills, experience, and professional identity.",
    longDescription:
      "Professional portfolio websites that showcase your work, skills, and experience while building a strong personal online presence.",
    features: [
      "Personal branding",
      "Project showcase",
      "Experience section",
      "Skills section",
      "Responsive design",
      "Social integration",
    ],
  },

  {
    id: 6,
    icon: Code2,
    title: "Custom Solution",
    shortDescription:
      "Tailored web solutions built to solve specific problems and requirements.",
    longDescription:
      "Custom web solutions designed around your unique requirements, workflow, and business goals.",
    features: [
      "Requirement analysis",
      "Custom UI/UX",
      "Custom functionality",
      "API integrations",
      "Database solutions",
      "Scalable architecture",
    ],
  },

  {
    id: 7,
    icon: LayoutDashboard,
    title: "Dashboard Development",
    shortDescription:
      "Powerful dashboards that turn complex data into clear and actionable insights.",
    longDescription:
      "Clean and responsive dashboards that help businesses manage data, monitor performance, and make better decisions.",
    features: [
      "Dashboard UI",
      "Data visualization",
      "Charts and statistics",
      "Data tables",
      "Search and filtering",
      "API integration",
    ],
  },

  {
    id: 8,
    icon: Gauge,
    title: "Website Optimization",
    shortDescription:
      "Improve your website's speed, usability, accessibility, and overall performance.",
    longDescription:
      "Performance-focused improvements that make your existing website faster, more accessible, user-friendly, and search-engine friendly.",
    features: [
      "Performance analysis",
      "Page speed optimization",
      "Image optimization",
      "Code optimization",
      "Accessibility improvements",
      "SEO improvements",
    ],
  },
];