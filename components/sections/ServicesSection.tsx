import { services } from "@/lib/constants";
import ServiceCard from "@/components/ui/ServiceCard";

export default function ServicesSection() {
  return (
    <section id="services" className="relative py-24 overflow-hidden">
      {/* Background orb */}
      <div className="orb w-[600px] h-[600px] bg-accent-glow top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="eyebrow mb-4">What We Do</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Services Built for Impact
          </h2>
          <p className="text-text-muted max-w-xl mx-auto">
            We blend strategy, design, and technology to deliver solutions that
            drive real results for ambitious brands.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
