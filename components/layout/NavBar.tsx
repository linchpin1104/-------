"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, SITE_INFO } from "@/lib/constants";

export function NavBar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-md"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="메인 네비게이션">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* 로고 */}
          <Link
            href="/"
            className="flex items-center gap-2 group"
            aria-label="사단법인 더나일 홈으로 이동"
          >
            <div className="w-8 h-8 rounded-full bg-navy-800 flex items-center justify-center group-hover:bg-gold-500 transition-colors duration-300">
              <span className="text-white font-black text-xs leading-none">N</span>
            </div>
            <div className="flex flex-col">
              <span
                className={`font-bold text-sm leading-tight transition-colors duration-300 ${
                  isScrolled ? "text-navy-900" : "text-white"
                }`}
              >
                {SITE_INFO.name}
              </span>
              <span
                className={`text-xs leading-tight transition-colors duration-300 ${
                  isScrolled ? "text-gray-500" : "text-white/70"
                }`}
              >
                {SITE_INFO.nameEn}
              </span>
            </div>
          </Link>

          {/* 데스크톱 메뉴 */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors duration-200 hover:text-gold-500 ${
                  isScrolled ? "text-gray-700" : "text-white/90"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="#cta"
              className="px-5 py-2 bg-gold-500 hover:bg-gold-600 text-white text-sm font-semibold rounded-full transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
            >
              후원하기
            </Link>
          </div>

          {/* 모바일 메뉴 버튼 */}
          <button
            className={`md:hidden p-2 rounded-lg transition-colors ${
              isScrolled ? "text-navy-900" : "text-white"
            }`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "메뉴 닫기" : "메뉴 열기"}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* 모바일 메뉴 */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 py-4 shadow-xl rounded-b-2xl">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block px-6 py-3 text-sm font-medium text-gray-700 hover:text-navy-800 hover:bg-gray-50 transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="px-6 pt-3">
              <Link
                href="#cta"
                className="block text-center py-3 bg-gold-500 hover:bg-gold-600 text-white text-sm font-semibold rounded-full transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                후원하기
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}