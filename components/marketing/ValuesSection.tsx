"use client";

import { useEffect, useRef, useState } from "react";
import { Heart, Users, Sprout } from "lucide-react";
import { VALUES } from "@/lib/constants";

const ICON_MAP = {
  Heart,
  Users,
  Sprout,
} as const;

export function ValuesSection() {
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
      id="about"
      className="py-20 md:py-28 bg-gray-50"
      aria-label="핵심 가치"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 섹션 헤더 */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-gold-500 mb-3">
            Our Values
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-navy-900 mb-4">
            더나일이 일하는 방식
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto leading-relaxed">
            세 가지 핵심 가치가 더나일의 모든 사업과 활동의 기준입니다.
          </p>
        </div>

        {/* 가치 카드 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {VALUES.map((value, i) => {
            const Icon = ICON_MAP[value.icon as keyof typeof ICON_MAP];
            return (
              <div
                key={value.title}
                className={`group bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 ${
                  visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${i * 150 + 200}ms` }}
              >
                {/* 아이콘 */}
                <div className="w-14 h-14 rounded-2xl bg-navy-50 group-hover:bg-navy-800 flex items-center justify-center mb-6 transition-colors duration-300">
                  <Icon
                    size={28}
                    className="text-navy-800 group-hover:text-white transition-colors duration-300"
                    aria-hidden="true"
                  />
                </div>
                {/* 제목 */}
                <h3 className="text-xl font-bold text-navy-900 mb-3">
                  {value.title}
                </h3>
                {/* 설명 */}
                <p className="text-gray-500 leading-relaxed text-sm">
                  {value.description}
                </p>
                {/* 장식 라인 */}
                <div className="mt-6 w-10 h-1 bg-gold-400 rounded-full group-hover:w-full transition-all duration-500" aria-hidden="true" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}