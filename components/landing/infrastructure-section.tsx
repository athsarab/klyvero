"use client";

import { useEffect, useState, useRef } from "react";

const locations = [
  { city: "Discover", region: "Understand your business", latency: "01" },
  { city: "Plan", region: "Shape the right solution", latency: "02" },
  { city: "Design", region: "Make the experience clear", latency: "03" },
  { city: "Build", region: "Develop and refine", latency: "04" },
  { city: "Launch", region: "Prepare for everyday use", latency: "05" },
  { city: "Support", region: "Plan what comes next", latency: "06" },
];

export function InfrastructureSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeLocation, setActiveLocation] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveLocation((prev) => (prev + 1) % locations.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section ref={sectionRef} className="relative py-24 lg:py-32 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: Content */}
          <div
            className={`transition-all duration-700 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            }`}
          >
            <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
              <span className="w-8 h-px bg-foreground/30" />
              Our approach
            </span>
            <h2 className="text-4xl lg:text-6xl font-display tracking-tight mb-8">
              Built around
              <br />
              your business.
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed mb-12">
              We start by understanding your team and customers, then work through a clear path from the first conversation to launch.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8">
              <div>
                <div className="text-4xl lg:text-5xl font-display mb-2">Clear</div>
                <div className="text-sm text-muted-foreground">project communication</div>
              </div>
              <div>
                <div className="text-4xl lg:text-5xl font-display mb-2">Useful</div>
                <div className="text-sm text-muted-foreground">everyday workflows</div>
              </div>
              <div>
                <div className="text-4xl lg:text-5xl font-display mb-2">Built</div>
                <div className="text-sm text-muted-foreground">for your next step</div>
              </div>
            </div>
          </div>

          {/* Right: Location list */}
          <div
            className={`transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            }`}
          >
            <div className="border border-foreground/10">
              {/* Header */}
              <div className="px-6 py-4 border-b border-foreground/10 flex items-center justify-between">
                <span className="text-sm font-mono text-muted-foreground">A project, step by step</span>
                <span className="text-xs font-mono text-muted-foreground">KLYVERO PROCESS</span>
              </div>

              {/* Locations */}
              <div>
                {locations.map((location, index) => (
                  <div
                    key={location.city}
                    className={`px-6 py-5 border-b border-foreground/5 last:border-b-0 flex items-center justify-between transition-all duration-300 ${
                      activeLocation === index ? "bg-foreground/[0.02]" : ""
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span 
                        className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                          activeLocation === index ? "bg-foreground" : "bg-foreground/20"
                        }`}
                      />
                      <div>
                        <div className="font-medium">{location.city}</div>
                        <div className="text-sm text-muted-foreground">{location.region}</div>
                      </div>
                    </div>
                    <span className="font-mono text-sm text-muted-foreground">{location.latency}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
