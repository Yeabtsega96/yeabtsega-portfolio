// src/data/projects.ts

import { Project } from "@/types/projects";

export const projects: Project[] = [
  {
    id: "1",
    slug: "habeshabet-restaurant",

    title: "HabeshaBet Restaurant",
    shortDescription:
      "A modern restaurant website designed to showcase Ethiopian cuisine, increase customer engagement, and provide a seamless online dining experience.",

    fullDescription:
      "HabeshaBet Restaurant is a responsive business website created for a traditional Ethiopian restaurant. The project focuses on delivering a premium digital experience through elegant UI design, optimized performance, and intuitive navigation. Visitors can explore signature dishes, learn about the restaurant's story, and easily contact the business. The website was built with performance, accessibility, and responsive design as top priorities.",

    thumbnail:
      "/images/projects/habeshabet-restaurant/Habeshabet-heroSection.png",

    images: [
      "/images/projects/habeshabet-restaurant/Habeshabet-heroSection.png",
      "/images/projects/habeshabet-restaurant/habeshabet-aboutsection.png",
      "/images/projects/habeshabet-restaurant/habeshbet-popularDishesSection.png",
      "/images/projects/habeshabet-restaurant/habeshabet-contactInfoAndFormCard.png",
    ],
    video: "/videos/projects/habeshbet.mp4",

    category: "Business",

    technologies: [
      "React",
      "Vite",
      "JavaScript",
      "CSS3",
      "React Router",
      "EmailJS",
    ],

    features: [
      "Responsive Design",
      "Interactive Menu Showcase",
      "Modern Hero Section",
      "Smooth Scrolling",
      "Contact Form",
      "SEO-Friendly Structure",
      "Performance Optimized",
    ],

    problem:
      "The restaurant needed a professional online presence that reflects its brand identity while making it easier for customers to discover the menu, location, and contact information.",

    solution:
      "Designed and developed a modern, mobile-first website with engaging visuals, optimized images, intuitive navigation, and clear calls to action that enhance user experience and strengthen the restaurant's online presence.",

    challenges: [
      "Creating an engaging layout without overwhelming users.",
      "Optimizing high-resolution food photography for faster loading.",
      "Maintaining consistent responsiveness across all screen sizes.",
    ],

    githubUrl: "https://github.com/Yeabtsega96/habehabetrestaurant",
    liveUrl: "https://habehabetrestaurant.vercel.app",

    featured: true,

    year: 2026,
    color: "accent1",
  },

  {
    id: "2",
    slug: "selam-furniture",

    title: "Selam Furniture",
    shortDescription:
      "A modern furniture showroom website that highlights premium products through a clean shopping experience and elegant visual presentation.",

    fullDescription:
      "Selam Furniture is a business website developed for a furniture company to showcase its product collections and strengthen its digital presence. The project emphasizes modern UI design, responsive layouts, organized product browsing, and visually rich galleries. Every section is carefully designed to improve product discovery while maintaining fast performance and an intuitive user experience.",

    thumbnail:
      "/images/projects/selam-furniture/selamfurniture-homeHero.png",

    images: [
      "/images/projects/selam-furniture/selamfurniture-homeHero.png",
      "/images/projects/selam-furniture/selamfurniture-productsCollectionsSection.png",
      "/images/projects/selam-furniture/selamfurniture-gallerySection.png",
      "/images/projects/selam-furniture/selamfurniture-productsPage.png",
      "/images/projects/selam-furniture/selamfurniture-aboutSection.png",
      "/images/projects/selam-furniture/selamfurniture-contactInfoAndFormCard.png",
    ],

    category: "E-commerce",
    video: "/videos/projects/selamfurniture.mp4",

    technologies: [
      "React",
      "Vite",
      "JavaScript",
      "CSS3",
      "React Router",
    ],

    features: [
      "Product Collections",
      "Product Gallery",
      "Responsive Product Pages",
      "Category Filtering",
      "Modern UI Design",
      "Contact Form",
      "Mobile-First Layout",
    ],

    problem:
      "The business needed an elegant online platform to showcase furniture collections and help potential customers easily browse products before visiting the showroom.",

    solution:
      "Built a responsive product showcase website featuring organized collections, high-quality product galleries, intuitive navigation, and a clean interface focused on user engagement.",

    challenges: [
      "Designing responsive product grids for multiple screen sizes.",
      "Optimizing large product images without sacrificing quality.",
      "Creating reusable UI components for different product categories.",
    ],

    githubUrl: "https://github.com/Yeabtsega96/selam-furniture-ethio",
    liveUrl: "https://selamfuniture.vercel.app/",

    featured: true,

    year: 2026,
    color: "accent2"
  },

  {
    id: "3",
    slug: "abolcreative-webagency",

    title: "Abol Creative",
    shortDescription:
      "A modern agency website built to showcase professional web development services and attract potential business clients.",

    fullDescription:
      "Abol Creative is a professional web agency website created to establish a strong online presence and communicate the agency's services with clarity and confidence. The project combines modern layouts, strategic content hierarchy, and responsive design to create an engaging experience that builds trust and encourages client inquiries.",

    thumbnail: "/images/projects/abolcreative-webagency/abolcreative-hero.png",

    images: [
      "/images/projects/abolcreative-webagency/abolcreative-hero.png",
      "/images/projects/abolcreative-webagency/abolcreative-servicesSection.png",
      "/images/projects/abolcreative-webagency/abolcreative-pricingPage.png",
      "/images/projects/abolcreative-webagency/abolcreative-projectsPage.png",
      "/images/projects/abolcreative-webagency/abolcreative-contact.png",
    ],

    category: "Landing Page",
    video: "/videos/projects/abolcreative.mp4",

    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
    ],

    features: [
      "Modern Landing Page",
      "Responsive Design",
      "Service Showcase",
      "Portfolio Section",
      "Contact CTA",
      "Smooth Animations",
      "SEO Optimization",
    ],

    problem:
      "The agency required a modern portfolio website that clearly communicates its services, showcases previous work, and builds credibility with potential clients.",

    solution:
      "Developed a clean, responsive, and conversion-focused website with strong visual hierarchy, engaging project showcases, and clear calls to action to increase client inquiries.",

    challenges: [
      "Balancing visual creativity with fast loading performance.",
      "Designing reusable sections for future scalability.",
      "Creating a layout focused on conversion rather than decoration.",
    ],

    githubUrl: "https://github.com/Yeabtsega96/abolcreative-website",
    liveUrl: "https://abrocreative-website.vercel.app/",

    featured: true,

    year: 2026,
    color: "accent3"
  },
];