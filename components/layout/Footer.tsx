import Link from "next/link";
import { Phone, Mail, MapPin, ExternalLink } from "lucide-react";
import { SITE_INFO, NAV_LINKS } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="bg-navy-950 text-white" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 상단 */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* 법인 정보 */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-full bg-gold-500 flex items-center justify-center">
                <span className="text-white font-black text-sm">N</span>
              </div>
              <div>
                <p className="font-bold text-white leading-tight">{SITE_INFO.name}</p>
                <p className="text-xs text-white/50">{SITE_INFO.nameEn}</p>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6 max-w-sm">
              더 나은 내일을 위해 지역사회와 함께 지속 가능한 변화를 만들어가는
              비영리 공익법인입니다.
            </p>
            {/* 연락처 */}
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-sm text-white/60">
                <Phone size={14} className="text-gold-500 flex-shrink-0" />
                <span>{SITE_INFO.phone}</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-white/60">
                <Mail size={14} className="text-gold-500 flex-shrink-0" />
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="hover:text-white transition-colors"
                >
                  {SITE_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-white/60">
                <MapPin size={14} className="text-gold-500 flex-shrink-0 mt-0.5" />
                <span>{SITE_INFO.address}</span>
              </li>
            </ul>
          </div>

          {/* 바로가기 */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">
              바로가기
            </h3>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 법인 정보 */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">
              법인 정보
            </h3>
            <ul className="space-y-2 text-sm text-white/60">
              <li>설립연도: {SITE_INFO.established}년</li>
              <li>고유번호: {SITE_INFO.registrationNumber}</li>
              <li>대표자: {SITE_INFO.representativeName}</li>
            </ul>
            <div className="mt-6 space-y-2">
              <Link
                href="/privacy"
                className="flex items-center gap-1 text-xs text-white/40 hover:text-white/70 transition-colors"
              >
                개인정보처리방침
                <ExternalLink size={10} />
              </Link>
              <Link
                href="/terms"
                className="flex items-center gap-1 text-xs text-white/40 hover:text-white/70 transition-colors"
              >
                이용약관
                <ExternalLink size={10} />
              </Link>
            </div>
          </div>
        </div>

        {/* 하단 */}
        <div className="border-t border-white/10 py-6 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-xs text-white/30">
            © {SITE_INFO.established} {SITE_INFO.name}. All rights reserved.
          </p>
          <p className="text-xs text-white/30">
            본 법인은 행정안전부 허가 비영리 사단법인입니다.
          </p>
        </div>
      </div>
    </footer>
  );
}