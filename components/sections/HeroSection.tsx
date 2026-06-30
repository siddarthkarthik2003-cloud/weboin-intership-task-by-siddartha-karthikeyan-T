export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Animated gradient background */}
      <div
        className="absolute inset-0 -z-10 animate-gradient"
        style={{
          background:
            "linear-gradient(135deg, var(--bg) 0%, #1a0e2e 25%, var(--bg) 50%, #150d26 75%, var(--bg) 100%)",
          backgroundSize: "400% 400%",
        }}
      />

      {/* Atmospheric orbs */}
      <div className="orb w-[500px] h-[500px] bg-accent-glow -top-40 -left-40" />
      <div className="orb w-[400px] h-[400px] bg-accent -bottom-32 -right-32" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <h1 className="font-display text-5xl md:text-7xl lg:text-[80px] font-extrabold tracking-tight leading-tight mb-6 animate-fade-up-delay-1">
          Luminary Studio
        </h1>

        <p className="text-lg md:text-[22px] text-text-muted leading-relaxed max-w-2xl mx-auto mb-10 animate-fade-up-delay-2">
          We craft digital experiences that make brands unforgettable.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up-delay-3">
          <a
            href="#work"
            id="cta-view-work"
            className="px-8 py-3.5 rounded-full bg-accent text-white font-display font-bold text-sm tracking-wide hover:bg-accent-glow hover:shadow-[0_0_32px_rgba(167,139,250,0.4)] transition-all duration-300"
          >
            View Our Work
          </a>
          <a
            href="#contact"
            id="cta-get-in-touch"
            className="px-8 py-3.5 rounded-full border border-accent text-accent-glow font-display font-bold text-sm tracking-wide hover:bg-accent hover:text-white transition-all duration-300"
          >
            Get In Touch
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce-slow">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-text-muted"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </div>
    </section>
  );
}
