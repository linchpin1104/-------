"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ChevronDown, ArrowRight } from "lucide-react";
import { HERO_CONTENT } from "@/lib/constants";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("opacity-100", "translate-y-0");
            entry.target.classList.remove("opacity-0", "translate-y-8");
          }
        });
      },
      { threshold: 0.1 }
    );

    const animatedEls = sectionRef.current?.querySelectorAll(".animate-on-enter");
    animatedEls?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen min-h-[640px] flex items-center justify-center overflow-hidden"
      aria-label="히어로 섹션"
    >
      {/* 배경 그라디언트 */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy-950 via-navy-800 to-navy-600" />

      {/* 배경 패턴 */}
      <div className="absolute inset-0 opacity-10">
        <svg
          className="w-full h-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path
                d="M 10 0 L 0 0 0 10"
                fill="none"
                stroke="white"
                strokeWidth="0.3"
              />
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#grid)" />
        </svg>
      </div>

      {/* 골드 원형 장식 */}
      <div
        className="absolute top-1/4 right-1/4 w-72 h-72 bg-gold-500/10 rounded-full blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-navy-600/30 rounded-full blur-3xl"
        aria-hidden="true"
      />

      {/* 콘텐츠 */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* 배지 */}
        <div
          className="animate-on-enter opacity-0 translate-y-8 transition-all duration-700 delay-100 inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8"
        >
          <span className="w-2 h-2 bg-gold-400 rounded-full animate-pulse" aria-hidden="true" />
          <span className="text-white/90 text-sm font-medium">
            {HERO_CONTENT.badge}
          </span>
        </div>

        {/* 메인 헤드라인 */}
        <h1
          className="animate-on-enter opacity-0 translate-y-8 transition-all duration-700 delay-200 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6"
        >
          {HERO_CONTENT.headline}
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-amber-300">
            {HERO_CONTENT.headlineAccent}
          </span>
        </h1>

        {/* 서브 헤드라인 */}
        <p
          className="animate-on-enter opacity-0 translate-y-8 transition-all duration-700 delay-300 text-white/70 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-10 whitespace-pre-line"
        >
          {HERO_CONTENT.subheadline}
        </p>

        {/* CTA 버튼 그룹 */}
        <div
          className="animate-on-enter opacity-0 translate-y-8 transition-all duration-700 delay-[400ms] flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href={HERO_CONTENT.ctaPrimary.href}
            className="group flex items-center gap-2 px-8 py-4 bg-gold-500 hover:bg-gold-400 text-white font-bold text-base rounded-full transition-all duration-200 hover:shadow-xl hover:shadow-gold-500/30 hover:-translate-y-1 w-full sm:w-auto justify-center"
          >
            {HERO_CONTENT.ctaPrimary.label}
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </Link>
          <Link
            href={HERO_CONTENT.ctaSecondary.href}
            className="flex items-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white font-semibold text-base rounded-full transition-all duration-200 hover:-translate-y-1 w-full sm:w-auto justify-center"
          >
            {HERO_CONTENT.ctaSecondary.label}
          </Link>
        </div>
      </div>

      {/* 스크롤 안내 */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40">
        <span className="text-xs">스크롤하여 더보기</span>
        <ChevronDown size={20} className="animate-bounce" aria-hidden="true" />
      </div>
    </section>
  );
}