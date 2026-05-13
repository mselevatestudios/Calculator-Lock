import { companyTitle } from './site'

export const services = [
  {
    title: 'UI/UX Design',
    icon: '01',
    description: 'Research-led product design focused on usability, consistency, conversion, and polished interfaces.',
    details: [
      'User journey mapping, wireframes, prototypes, and usability-first screen flows.',
      'Design systems, component libraries, and interface patterns built for scale and consistency.',
      'Conversion-focused landing pages, dashboards, admin panels, and mobile-first experiences.',
    ],
    techStack: ['Figma', 'FigJam', 'Design Systems', 'Prototyping', 'UX Audit', 'Interaction Design'],
  },
  {
    title: 'Frontend Development',
    icon: '02',
    description: 'Fast, modern, and responsive interfaces built for performance, usability, and maintainable growth.',
    details: [
      'Business websites, SaaS dashboards, admin platforms, portals, and custom web applications.',
      'Responsive UI implementation with reusable components, state handling, and scalable frontend architecture.',
      'Performance, SEO, accessibility, and Core Web Vitals improvements for production-ready releases.',
    ],
    techStack: ['React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Vite', 'REST APIs'],
  },
  {
    title: 'Backend Development',
    icon: '03',
    description: 'Secure backend systems, APIs, business logic, and database architecture for reliable digital products.',
    details: [
      'Custom API development, authentication flows, admin logic, and third-party service integrations.',
      'Structured backend architecture for dashboards, mobile apps, CRMs, and content-driven platforms.',
      'Database modeling, performance tuning, and scalable service organization for long-term maintainability.',
    ],
    techStack: ['Node.js', 'Express', 'REST API', 'MongoDB', 'MySQL', 'PostgreSQL', 'Firebase', 'JWT Auth'],
  },
  {
    title: 'Flutter & Android Apps',
    icon: '04',
    description: 'Cross-platform and Android-native experiences designed for strong usability and dependable performance.',
    details: [
      'Mobile apps for business workflows, customer engagement, e-commerce, booking, and service platforms.',
      'Shared logic, API integration, authentication, notifications, and release-ready mobile architecture.',
      'App UI refinement, store-launch preparation, and mobile performance optimization across devices.',
    ],
    techStack: ['Flutter', 'Dart', 'Android Studio', 'Firebase', 'Push Notifications', 'Google APIs'],
  },
  {
    title: 'DevOps & Deployment',
    icon: '05',
    description: 'Infrastructure, deployment pipelines, and operational workflows that support stable product delivery.',
    details: [
      'CI/CD setup, hosting configuration, deployment automation, environment management, and monitoring basics.',
      'Production workflows that reduce release friction and keep applications easier to maintain.',
      'Cloud-ready delivery foundations for web apps, mobile backends, and internal platforms.',
    ],
    techStack: ['GitHub Actions', 'Docker', 'Linux', 'Nginx', 'Vercel', 'Netlify', 'AWS Basics', 'CI/CD'],
  },
  {
    title: 'Digital Marketing & Growth',
    icon: '06',
    description: 'Growth support focused on visibility, reach, engagement, and measurable digital performance.',
    details: [
      'Landing page optimization, campaign support, SEO improvements, and analytics-backed growth decisions.',
      'Content and conversion strategy aligned with product positioning and user behavior.',
      'Marketing execution that supports launches, acquisition goals, and brand consistency.',
    ],
    techStack: ['SEO', 'Google Analytics', 'Search Console', 'Meta Ads', 'Content Strategy', 'Performance Reports'],
  },
]

export const testimonials = [
  {
    name: 'Aditi Rao',
    role: 'VP Product, FinPilot',
    quote: `${companyTitle} transformed our platform into a product our customers love. Delivery was sharp and reliable.`,
  },
  {
    name: 'Rahul Mehta',
    role: 'Founder, Crestline AI',
    quote: 'Their team combined deep engineering with thoughtful UX. We shipped faster and saw immediate growth.',
  },
]

export const portfolioProjects = [
  {
    slug: 'finpilot-dashboard',
    title: 'FinPilot Dashboard',
    category: 'Fintech SaaS',
    description: 'A data-heavy platform that reduced reporting time by 64% with interactive analytics.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
  },
  {
    slug: 'medflow-portal',
    title: 'MedFlow Portal',
    category: 'Healthtech',
    description: 'Patient engagement portal with role-based workflows and secure records access.',
    image: 'https://images.unsplash.com/photo-1511174511562-5f7f18b874f8?auto=format&fit=crop&w=1200&q=80',
  },
  {
    slug: 'retailiq-suite',
    title: 'RetailIQ Suite',
    category: 'Retail Analytics',
    description: 'Inventory intelligence suite that improved stock accuracy and forecasting confidence.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80',
  },
]

export const blogPosts = [
  {
    slug: 'designing-for-conversion',
    title: 'Designing SaaS interfaces for conversion',
    date: 'May 2, 2026',
    excerpt: 'How product teams can balance visual polish with clear user journeys that drive action.',
    image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=80',
    content:
      'Great SaaS experiences are built on clarity. Start with job-to-be-done mapping, simplify decision points, and validate through iterative usability testing.',
  },
  {
    slug: 'frontend-performance-wins',
    title: '7 frontend performance wins your users feel',
    date: 'April 18, 2026',
    excerpt: 'Actionable tactics for improving Core Web Vitals in modern React applications.',
    image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=80',
    content:
      'Performance strategy starts with budget-driven architecture. Prioritize image optimization, route-level code splitting, and aggressive caching for static assets.',
  },
  {
    slug: 'product-roadmap-collaboration',
    title: 'Product roadmap collaboration that works',
    date: 'March 30, 2026',
    excerpt: 'A practical framework for aligning design, engineering, and business outcomes.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80',
    content:
      'Cross-functional planning works best when outcomes are explicit. Define impact metrics early and iterate in short feedback loops with stakeholders.',
  },
]

export const team = [
  {
    name: 'Nina Kapoor',
    role: 'CEO & Strategy Lead',
    bio: 'Leads digital transformation strategy for growth-stage companies.',
    photo: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=500&q=80',
  },
  {
    name: 'Arjun Malhotra',
    role: 'Head of Engineering',
    bio: 'Builds resilient, high-performance systems with modern web technologies.',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=80',
  },
  {
    name: 'Sara Iqbal',
    role: 'Design Director',
    bio: 'Creates intuitive product experiences that blend aesthetics and usability.',
    photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=500&q=80',
  },
]
