// ============================================================
// 더나일 사이트 콘텐츠 상수
// 실제 정보 확인 후 이 파일만 수정하면 전체 반영됩니다.
// ============================================================

export const SITE_INFO = {
  name: "사단법인 더나일",
  nameEn: "The Nile",
  established: "2018",
  phone: "02-000-0000",
  email: "contact@thenile.or.kr",
  address: "서울특별시 OO구 OO로 000, 00호",
  registrationNumber: "000-82-00000",
  representativeName: "홍길동",
} as const;

export const HERO_CONTENT = {
  badge: "비영리 공익법인",
  headline: "더 나은 내일을 위한",
  headlineAccent: "따뜻한 동행",
  subheadline:
    "사단법인 더나일은 소외된 이웃과 함께 지속 가능한 변화를 만들어갑니다.\n교육, 복지, 지역사회 역량 강화를 통해 모두가 존엄하게 살아갈 수 있는 사회를 꿈꿉니다.",
  ctaPrimary: { label: "함께하기", href: "#cta" },
  ctaSecondary: { label: "사업 소개", href: "#programs" },
} as const;

export const STATS = [
  { value: "2,400+", label: "누적 수혜 인원", suffix: "명" },
  { value: "6", label: "운영 연수", suffix: "년" },
  { value: "38", label: "협력 기관", suffix: "개" },
  { value: "92", label: "사업 만족도", suffix: "%" },
] as const;

export const VALUES = [
  {
    icon: "Heart",
    title: "인간 존엄",
    description:
      "모든 사람은 존엄하게 살아갈 권리가 있습니다. 더나일은 그 권리를 지키는 일에 함께합니다.",
  },
  {
    icon: "Users",
    title: "연대와 협력",
    description:
      "혼자서는 바꿀 수 없는 것들을 함께 바꿉니다. 더나일은 지역사회의 연결을 만듭니다.",
  },
  {
    icon: "Sprout",
    title: "지속 가능성",
    description:
      "일시적 지원이 아닌, 스스로 성장하는 힘을 기릅니다. 지속 가능한 변화를 추구합니다.",
  },
] as const;

export const PROGRAMS = [
  {
    icon: "BookOpen",
    category: "교육 지원",
    title: "미래세대 교육 프로그램",
    description:
      "경제적 어려움으로 교육 기회를 놓치는 아이들이 없도록, 학습 지원부터 진로 설계까지 함께합니다.",
    tags: ["학습 멘토링", "장학금 지원", "진로 상담"],
    color: "blue",
  },
  {
    icon: "Home",
    category: "복지 서비스",
    title: "취약계층 생활 지원",
    description:
      "위기 가정과 홀로 사는 어르신을 위한 생필품 지원, 주거 환경 개선, 심리 상담 서비스를 운영합니다.",
    tags: ["긴급 생계 지원", "주거 환경 개선", "심리 상담"],
    color: "green",
  },
  {
    icon: "Globe",
    category: "지역 역량 강화",
    title: "커뮤니티 역량 개발",
    description:
      "지역 주민이 스스로 문제를 발견하고 해결할 수 있도록, 주민 조직화와 역량 강화 교육을 지원합니다.",
    tags: ["주민 조직화", "역량 강화 교육", "네트워크 구축"],
    color: "purple",
  },
] as const;

export const IMPACT_STORIES = [
  {
    quote:
      "더나일의 멘토링 덕분에 대학교 진학의 꿈을 이룰 수 있었습니다. 혼자였다면 포기했을 텐데, 진심으로 응원해 주셔서 감사합니다.",
    name: "김OO",
    role: "교육 프로그램 참여자",
    year: "2023",
  },
  {
    quote:
      "혼자 살면서 아무도 신경 써주지 않는다고 느꼈는데, 더나일 선생님들이 매주 찾아와 주셨습니다. 다시 삶의 의지를 되찾았습니다.",
    name: "이OO",
    role: "복지 서비스 이용자",
    year: "2023",
  },
  {
    quote:
      "우리 마을 문제를 우리가 직접 해결할 수 있다는 것을 배웠습니다. 주민 모임이 이제는 마을의 자랑이 됐습니다.",
    name: "박OO",
    role: "지역 역량 강화 참여자",
    year: "2024",
  },
] as const;

export const PARTNERS = [
  "보건복지부",
  "서울특별시",
  "OO구청",
  "사회복지공동모금회",
  "초록우산 어린이재단",
  "한국사회복지협의회",
  "OO재단",
  "지역사회보장협의체",
] as const;

export const NAV_LINKS = [
  { label: "더나일 소개", href: "#about" },
  { label: "주요 사업", href: "#programs" },
  { label: "활동 현황", href: "#impact" },
  { label: "함께하기", href: "#cta" },
] as const;