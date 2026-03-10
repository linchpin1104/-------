"use client";

import { useEffect, useRef, useState } from "react";
import { STATS } from "@/lib/constants";

function useCountUp(target: number, duration: number = 2000, start: boolean = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);

  return count;
}

function StatCard({
  stat,
  index,
  animate,
}: {
  stat: (typeof STATS)[number];
  index: number;
  animate: boolean;
}) {
  const numericValue = parseInt(stat.value.replace(/[^0-9]/g, ""), 10);
  const hasPlus = stat.value.includes("+");
  const count = useCountUp(numericValue, 2000, animate);

  return (
    <div
      className={`text-center transition-all duration-700 ${
        animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      <p className="text-4xl md:text-5xl font-black text-navy-800 mb-2">
        {animate ? count.toLocaleString() : "0"}
        {hasPlus && "+"}
        <span className="text-2xl md:text-3xl text-gold-500 ml-1">{stat.suffix}</span>
      </p>
      <p className="text-sm md:text-base text-gray-500 font-medium">{stat.label}</p>
    </div>
  );
}

export function StatsSection() {
  const [animate, setAnimate] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimate(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-16 md:py-20 bg-white border-b border-gray-100"
      aria-label="주요 성과 통계"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {STATS.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} animate={animate} />
          ))}
        </div>
      </div>
    </section>
  );
}