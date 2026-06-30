import { portfolio } from "@/lib/constants";
import Image from "next/image";

export default function PortfolioSection() {
  return (
    <section id="work" className="relative h-[300vh] bg-[#0b0f19]">
      <style>{`
        #work {
          view-timeline-name: --work-timeline;
        }
        @keyframes arc {
          0% { transform: translate3d(-260px,140px,0) scale(0.6) rotate(-20deg); opacity: 0; }
          50% { transform: translate3d(0,0,0) scale(1) rotate(0deg); opacity: 1; z-index: 50; }
          100% { transform: translate3d(260px,140px,0) scale(0.6) rotate(20deg); opacity: 0; }
        }
        .card-arc { 
          animation: arc linear both; 
          animation-timeline: --work-timeline; 
        }
      `}</style>

      {/* The Sticky Viewport Container */}
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden">

        {/* Section header */}
        <div className="text-center mb-12 relative z-50">
          <p className="eyebrow mb-4">Our Work</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white">
            Projects That Speak for Themselves
          </h2>
        </div>

        <div className="relative w-full max-w-4xl h-[400px] flex items-center justify-center">
          {portfolio.map((project, i) => (
            <div
              key={project.id}
              className="card-arc absolute w-60 h-80 rounded-2xl shadow-2xl flex flex-col justify-between overflow-hidden"
              style={{
                /* 
                  Since the section is 300vh and viewport is 100vh:
                  - 25% of timeline: section top hits viewport top (sticky starts)
                  - 75% of timeline: section bottom hits viewport bottom (sticky ends)
                  We distribute the cards in this 25%-75% window.
                */
                animationRange: `${25 + i * 6}% ${45 + i * 6}%`
              }}
            >
              <Image
                src={project.imageUrl}
                alt={project.title}
                fill
                className="object-cover z-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/40 z-10" />

              <div className="relative z-20 p-6 flex flex-col justify-between h-full">
                <div>
                  <p className="text-xs uppercase tracking-widest opacity-80 mb-2 text-white">
                    {project.category}
                  </p>
                  <h3 className="font-display text-xl font-bold text-white">
                    {project.title}
                  </h3>
                </div>
                <span className="text-4xl font-black opacity-40 self-end text-white">
                  0{i + 1}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
