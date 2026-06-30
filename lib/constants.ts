export interface Service {
  title: string;
  description: string;
  icon: "design" | "code" | "brand" | "marketing";
}

export interface Project {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  href: string;
}

export interface ContactItem {
  icon: "location" | "email" | "phone";
  label: string;
  value: string;
}

export const services: Service[] = [
  {
    title: "UI/UX Design",
    icon: "design",
    description:
      "We design intuitive interfaces that balance beauty with function, putting users first at every step.",
  },
  {
    title: "Web Development",
    icon: "code",
    description:
      "From Next.js apps to headless CMS platforms, we build fast, scalable, and maintainable web products.",
  },
  {
    title: "Brand Identity",
    icon: "brand",
    description:
      "We create visual identities that are distinctive, cohesive, and built to last across every touchpoint.",
  },
  {
    title: "Digital Marketing",
    icon: "marketing",
    description:
      "Data-driven campaigns that grow your audience and convert visitors into loyal customers.",
  },
];

export const portfolio: Project[] = [
  {
    id: "aether",
    title: "Aether Rebrand",
    category: "Brand Identity",
    imageUrl: "/images/aether.png",
    href: "#",
  },
  {
    id: "pulse",
    title: "Pulse Finance App",
    category: "UI/UX Design",
    imageUrl: "/images/pulse.png",
    href: "#",
  },
  {
    id: "orbit",
    title: "Orbit E-Commerce",
    category: "Web Development",
    imageUrl: "/images/orbit.png",
    href: "#",
  },
  {
    id: "nova",
    title: "Nova Restaurant",
    category: "Brand Identity",
    imageUrl: "/images/nova.png",
    href: "#",
  },
  {
    id: "flux",
    title: "Flux SaaS Dashboard",
    category: "Web Development",
    imageUrl: "/images/flux.png",
    href: "#",
  },
  {
    id: "drift",
    title: "Drift Travel App",
    category: "UI/UX Design",
    imageUrl: "/images/drift.png",
    href: "#",
  },
];

export const contactInfo: ContactItem[] = [
  {
    icon: "location",
    label: "Location",
    value: "Chennai, India",
  },
  {
    icon: "email",
    label: "Email",
    value: "hello@luminarystudio.com",
  },
  {
    icon: "phone",
    label: "Phone",
    value: "+91 6666666666",
  },
];
