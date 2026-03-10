import React from "react";

const impacts = [
  {
    year: "2021",
    description: "탈북 청소년 대상 진로 교육 프로그램 시작",
    count: "12명",
  },
  {
    year: "2022",
    description: "심리 회복 지원 및 멘토링 프로그램 확장",
    count: "34명",
  },
  {
    year: "2023",
    description: "자립 기반 직업 훈련 과정 운영",
    count: "58명",
  },
  {
    year: "2024",
    description: "지역사회 네트워크 연계 및 사후 관리 체계 구축",
    count: "90명+",
  },
];

export function ImpactSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 섹션 헤더 */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            더나일의 발자취
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            한 걸음씩 쌓아온 변화의 기록입니다.
          </p>
        </div>

        {/* 타임라인 */}
        <div className="relative">
          {/* 수직선 */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-blue-200 hidden md:block" />

          <div className="space-y-12">
            {impacts.map((item, index) => (
              <div
                key={item.year}
                className={`relative flex flex-col md:flex-row items-center gap-6 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* 텍스트 카드 */}
                <div className="w-full md:w-5/12">
                  <div className="bg-gray-50 rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300">
                    <span className="inline-block text-blue-600 font-bold text-xl mb-2">
                      {item.year}
                    </span>
                    <p className="text-gray-700 text-base leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* 중앙 아이콘 */}
                <div className="z-10 flex-shrink-0 w-14 h-14 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-bold shadow-lg">
                  {item.count}
                </div>

                {/* 빈 공간 (레이아웃 균형) */}
                <div className="w-full md:w-5/12 hidden md:block" />
              </div>
            ))}
          </div>
        </div>

        {/* 누적 수혜자 요약 */}
        <div className="mt-20 text-center bg-blue-50 rounded-2xl py-10 px-6">
          <p className="text-gray-600 text-base mb-2">지금까지 함께한 청소년</p>
          <p className="text-5xl font-extrabold text-blue-700">194명+</p>
          <p className="mt-3 text-gray-500 text-sm">
            그리고 지금 이 순간에도 계속되고 있습니다.
          </p>
        </div>
      </div>
    </section>
  );
}

export default ImpactSection;