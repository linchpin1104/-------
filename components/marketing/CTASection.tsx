import React from "react";
import Link from "next/link";

export function CTASection() {
  return (
    <section className="py-20 bg-blue-700">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* 헤드라인 */}
        <h2 className="text-3xl font-bold text-white sm:text-4xl leading-tight">
          더나일과 함께
          <br className="hidden sm:block" />
          더 나은 내일을 만들어주세요
        </h2>
        <p className="mt-6 text-lg text-blue-100 max-w-2xl mx-auto leading-relaxed">
          탈북 청소년이 대한민국 사회 구성원으로 당당히 설 수 있도록,
          여러분의 따뜻한 관심과 후원이 필요합니다.
        </p>

        {/* CTA 버튼 그룹 */}
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/donate"
            className="inline-block bg-white text-blue-700 font-semibold text-base px-8 py-4 rounded-xl shadow-md hover:bg-blue-50 transition-colors duration-200 w-full sm:w-auto"
          >
            후원하기
          </Link>
          <Link
            href="/volunteer"
            className="inline-block bg-transparent text-white font-semibold text-base px-8 py-4 rounded-xl border-2 border-white hover:bg-blue-600 transition-colors duration-200 w-full sm:w-auto"
          >
            자원봉사 신청
          </Link>
        </div>

        {/* 신뢰 문구 */}
        <p className="mt-8 text-sm text-blue-200">
          사단법인 더나일은 비영리 공익법인으로 후원금은 100% 사업에 사용됩니다.
        </p>
      </div>
    </section>
  );
}

export default CTASection;