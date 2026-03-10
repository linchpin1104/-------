"use client";

import { useEffect, useRef, useState } from "react";
import { BookOpen, Home, Globe, Tag } from "lucide-react";
import { PROGRAMS } from "@/lib/constants";

const ICON_MAP = { BookOpen, Home, Globe } as const;

const COLOR_MAP = {
  blue: {
    badge: "bg-blue-100 text-blue-700",
    icon: "bg-blue-50 text-blue-700",
    tag: "bg-blue-50 text-blue-600",
    border: "hover:border-blue-200",
  },
  green: {
    badge: "bg-emerald-100 text-emerald-700",
    icon: "bg-emerald-50 text-emerald-700",
    tag: "bg-emerald-50 text-emerald-600",
    border: "hover:border-emerald-200",
  },
  purple: {
    badge: "bg-purple-100 text-purple-700",
    icon: "bg-purple-50 text-purple-700",
    tag: "bg-purple-50 text-purple-600",
    border: "hover:border-purple-200",
  },
} as const;

export function ProgramsSection() {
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
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="programs"
      className="py-20 md:py-28 bg-white"
      aria-label="주요 사업"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 헤더 */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-gold-500 mb-3">
            Programs
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-navy-900 mb-4">
            주요 사업
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto leading-relaxed">
            더나일은 교육, 복지, 지역사회 역량 강화의 세 축으로 지속 가능한
            변화를 만들어갑니다.
          </p>
        </div>

        {/* 프로그램 카드 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PROGRAMS.map((program, i) => {
            const Icon = ICON_MAP[program.icon as keyof typeof ICON_MAP];
            const colors = COLOR_MAP[program.color];

            return (
              <article
                key={program.title}
                className={`rounded-2xl p-8 border border-gray-100 ${colors.border} hover:shadow-xl transition-all duration-500 hover:-translate-y-2 ${
                  visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${i * 150 + 200}ms` }}
              >
                {/* 카테고리 배지 */}
                <span
                  className={`inline-block text-xs font-semibold px-3 py-1 rounded-full mb-5 ${colors.badge}`}
                >
                  {program.category}
                </span>

                {/* 아이콘 */}
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${colors.icon}`}
                >
                  <Icon size={24} aria-hidden="true" />
                </div>

                {/* 제목 */}
                <h3 className="text-lg font-bold text-navy-900 mb-3">
                  {program.title}
                </h3>

                {/* 설명 */}
                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                  {program.description}
                </p>

                {/* 태그 */}
                <div className="flex flex-wrap gap-2" role="list" aria-label="관련 키워드">
                  {program.tags.map((tag) => (
                    <span
                      key={tag}
                      role="listitem"
                      className={`flex items-center gap-1 text-xs font-medium px-3 py-1 rounded-full ${colors.tag}`}
                    >
                      <Tag size={10} aria-hidden="true" />
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}