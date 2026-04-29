import { Instagram, Linkedin, Twitter, Mail, MessageSquare, ExternalLink, Globe, Github, Camera, Video, PenTool, Layout, Box, Award, Code, Database, Search } from 'lucide-react';

export const PERSONAL_INFO = {
  name: "Ashok Kumar",
  role: "Graphic Designer",
  photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800",
  bio: "Building my own Design Journey | Adobe Illustrator, Photoshop, Figma, and Affinity specialist. Transitioning into intermediate level with a focus on AI automation.",
  location: "Rajasthan, India",
  email: "ashokkumar4dg@gmail.com",
  whatsapp: "+918696289847",
  linkedin: "https://www.linkedin.com/in/ashokkumar4dg/",
  instagram: "https://www.instagram.com/ashokkumar4dg/",
  behance: "https://www.behance.net/ashokkumar4dg",
  twitter: "#",
  education: [
    {
      degree: "Bachelor of Computer Application (BCA)",
      institution: "Jai Narain Vyas University (JNVU), Jodhpur",
      period: "2022 - 2024",
      details: "IT Administration & Management"
    }
  ],
  experience: [
    {
      company: "Freelance",
      role: "Graphic Designer",
      period: "2025 - Present",
      description: "Visual identity, posters, and social media graphics."
    },
    {
      company: "SouqArena",
      role: "Project Intern",
      period: "2024 - 2025",
      description: "E-commerce banners and web assets."
    }
  ],
  languages: [
    { name: "Hindi", level: 80 },
    { name: "English", level: 35 }
  ],
  hobbies: [
    "Videography", "Photography", "Sketching", "Management", 
    "Public Speaking", "AI Automation", "YouTube Management", "Social Media Management"
  ]
};

export const SKILLS = [
  { name: "Adobe Photoshop", level: 90 },
  { name: "Adobe Illustrator", level: 85 },
  { name: "Adobe InDesign", level: 80 },
  { name: "Figma", level: 75 },
  { name: "Affinity Designer", level: 80 },
  { name: "AI Tools", level: 70 }
];

export const CATEGORIES = [
  "All", "Logo", "Branding", "Poster Design", "Thumbnail", "AI Website", "Web App", "UI UX"
];

export const PROJECTS = [
  {
    id: 1,
    title: "Varna - Skincare Branding",
    description: "Visual identity and logo design for a premium skincare brand.",
    type: "Branding",
    tags: ["Logo", "Packaging"],
    image: "https://mir-s3-cdn-cf.behance.net/project_modules/1400/242087251/Skincare-Brand-Design.jpg"
  },
  {
    id: 2,
    title: "E-commerce Hero Banner",
    description: "High-conversion banner set for SouqArena.",
    type: "UI UX",
    tags: ["Web", "Banners"],
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 3,
    title: "Gaming Thumbnail Pack",
    description: "High-CTR YouTube thumbnails.",
    type: "Thumbnail",
    tags: ["YouTube", "Gaming"],
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=600"
  }
];

export const REVIEWS = [
  {
    name: "Arjun Verma",
    role: "Proprietor, Jodhpur Coaching",
    text: "Ashok has a unique talent for blending modern design with professional aesthetics. Very impressed.",
    rating: 5
  },
  {
    name: "Michael Chen",
    role: "Creative Director",
    text: "Excellent eye for detail and tool proficiency. Highly recommended.",
    rating: 5
  },
  {
    name: "Priya Sharma",
    role: "Marketing Manager",
    text: "Fast delivery and creative solutions. The AI integration saved us so much time.",
    rating: 4
  },
  {
    name: "David Smith",
    role: "E-commerce Owner",
    text: "The banners were exactly what I needed. Professional and sleek.",
    rating: 5
  }
];

export const SOCIAL_POSTS = [
  {
    id: 1,
    platform: "Instagram",
    content: "New branding project for Varna Skincare released!",
    date: "2 days ago",
    likes: 124
  },
  {
    id: 2,
    platform: "Twitter",
    content: "Exploring the future of AI in typography. #Design #AI",
    date: "5 days ago",
    likes: 89
  },
  {
    id: 3,
    platform: "LinkedIn",
    content: "Completed 8 months as a freelance graphic designer. Grateful for the journey!",
    date: "1 week ago",
    likes: 245
  }
];
