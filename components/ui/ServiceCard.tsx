import type { Service } from "@/lib/constants";

const icons: Record<Service["icon"], React.ReactNode> = {
  design: (
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <rect x="7" y="7" width="10" height="10" rx="1" />
    </svg>
  ),
  code: (
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  ),
  brand: (
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2l2.4 7.4H22l-6 4.6 2.3 7L12 16.4 5.7 21l2.3-7L2 9.4h7.6z" />
    </svg>
  ),
  marketing: (
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="20" x2="18" y2="10" />
      <line x1="12" y1="20" x2="12" y2="4" />
      <line x1="6" y1="20" x2="6" y2="14" />
    </svg>
  ),
};

interface ServiceCardProps {
  service: Service;
}

export default function ServiceCard({ service }: ServiceCardProps) {
  return (
    <div className="group relative bg-surface border border-border rounded-2xl p-6 transition-all duration-300 hover:border-accent hover:shadow-[0_0_32px_rgba(167,139,250,0.15)] hover:-translate-y-1">
      {/* Icon badge */}
      <div className="w-11 h-11 rounded-[10px] bg-accent/15 flex items-center justify-center text-accent-glow mb-5">
        {icons[service.icon]}
      </div>

      <h3 className="font-display text-lg font-bold mb-3">
        {service.title}
      </h3>

      <p className="text-[15px] text-text-muted leading-[1.7]">
        {service.description}
      </p>
    </div>
  );
}
