"use client";

import { useEffect, useRef, useState } from "react";
import { PARTNERS } from "@/lib/constants";

export function PartnersSection() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-16 md:py-20 bg-gray-50 border-t border-gray-100"
      aria-label="협력 기관"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 헤더 */}
        <div
          className={`text-center mb-12 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-gold-500 mb-3">
            Partners
          </span>
          <h2 className="text-2xl md:text-3xl font-black text-navy-900 mb-3">
            함께하는 협력 기관
          </h2>
          <p className="text-gray-500 text-sm">
            더나일은 신뢰받는 기관들과 함께 더 큰 변화를 만들어갑니다.
          </p>
        </div>

        {/* 파트너 그리드 */}
        <div
          className={`transition-all duration-700 delay-200 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {PARTNERS.map((partner, i) => (
              <div
                key={partner}
                className="flex items-center justify-center bg-white rounded-xl px-4 py-5 border border-gray-100 hover:border-navy-200 hover:shadow-md transition-all duration-300"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <span className="text-sm font-semibold text-gray-600 text-center leading-tight">
                  {partner}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}