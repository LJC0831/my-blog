const resumeData = {
  profile: {
    name: '이재춘',
    englishName: 'LJC',
    headline: '개발할 준비가 된 개발자',
    role: '웹 · 앱 개발자 (HR 시스템 운영 · 풀스택)',
    email: 'leejc831@naver.com',
    github: 'https://github.com/LJC0831',
    blog: 'https://www.develop-blog.pe.kr',
    preferredLocation: '서울 · 경기',
    employmentType: '정규직 · 프리랜서',
  },

  skills: [
    {
      category: 'Backend & DB',
      items: ['Java', 'JSP', 'Spring Boot', 'XML', 'OracleDB', 'MySQL', 'MariaDB', 'SQL 튜닝', 'Node.js', 'Python', 'REST API'],
    },
    {
      category: 'Frontend & UI',
      items: ['JavaScript', 'Next.js', 'React', 'Vue.js', 'WebSquare', 'jQuery', 'Ajax'],
    },
    {
      category: 'Mobile & Realtime',
      items: ['Flutter', 'React Native', 'Socket.IO', 'Firebase (FCM)'],
    },
    {
      category: 'Infra & Tools',
      items: ['Git', 'Linux', 'Vercel', 'Google Cloud Storage', 'AI 코딩 · MCP 자동화'],
    },
  ],

  careers: [
    {
      company: '(주)휴먼컨설팅그룹',
      period: '2024.01 ~ 재직 중',
      periods: [{ start: '2024-01', end: null }],
      isCurrent: true,
      position: 'CS 과장 · 매니저',
      role: '웹개발자',
      stack: ['Java', 'JSP', 'OracleDB', 'HR 솔루션'],
      tasks: [
        '고객사 대상 HR 솔루션 시스템 운영 및 기술 지원',
        '사용자 문의 및 장애 대응, 요구사항 분석 및 개선사항 반영',
        '시스템 운영 매뉴얼 작성 및 사용자 교육 지원',
        '유지보수 팀원 이슈사항 관리',
      ],
    },
    {
      company: '(주)제이투이',
      period: '2023.02 ~ 2023.12',
      periods: [{ start: '2023-02', end: '2023-12' }],
      position: '시스템운영 대리',
      role: '시스템운영',
      stack: ['Java', 'JSP', 'OracleDB', 'REST API', 'Batch'],
      tasks: [
        '인사·노무 관리 시스템 유지보수 및 기능 고도화',
        'HR 솔루션 신규 고객사 구축 프로젝트 참여 및 운영 안정화 지원',
        '외부 연계 API 개발 및 배치 프로그램 운영, 데이터 정합성 검증',
      ],
    },
    {
      company: '주식회사 조인트리',
      period: '2022.03 ~ 2023.01',
      periods: [{ start: '2022-03', end: '2023-01' }],
      position: 'ICT서비스개발 대리',
      role: '웹개발자',
      stack: ['Java', 'JSP', 'OracleDB', '통합이지바로'],
      tasks: [
        '인사총무, 연구과제, 지식재산권 등 업무 기능 개발 및 시스템 운영',
        '기존 웹시스템 버전업 컨버팅 수행',
        '통합이지바로 외부 시스템 연계 개발',
      ],
    },
    {
      company: '(주)아이티앤',
      period: '2020.05 ~ 2022.03',
      periods: [{ start: '2020-05', end: '2022-03' }],
      position: '시스템개발부 대리',
      role: '웹개발자',
      stack: ['JSP', 'Java', 'XML', 'OracleDB'],
      tasks: [
        '인사노무 근태시스템 운영 및 유지보수',
      ],
    },
    {
      company: '주식회사 포네트',
      period: '2020.01 ~ 2020.05',
      periods: [{ start: '2020-01', end: '2020-05' }],
      position: '시스템개발부 대리',
      role: '웹개발자',
      stack: ['JSP', 'Java', 'XML', 'OracleDB'],
      tasks: [
        '인사노무 근태시스템 운영 및 유지보수',
      ],
    },
    {
      company: '(주)아이티앤',
      period: '2016.11 ~ 2019.10',
      periods: [
        { start: '2016-11', end: '2018-08' },
        { start: '2019-06', end: '2019-10' },
      ],
      position: '시스템개발부 사원 ~ 주임/계장',
      role: '웹개발자',
      stack: ['JSP', 'Java', 'XML', 'OracleDB'],
      tasks: [
        '인사노무시스템 보완개발 — 직무 관리, 사회보험신고 기능 개발 (2019.06 ~ 2019.10)',
        '인사노무시스템 운영 및 유지보수 — 복리후생, 교육/경력 업무 담당 (2016.11 ~ 2018.08)',
      ],
    },
  ],

  sideProjects: [
    {
      name: 'LJC.LOG — 개인 기술 블로그 & AI 자동 포스팅',
      period: '2023.10 ~ 운영 중',
      url: 'https://www.develop-blog.pe.kr',
      github: 'https://github.com/LJC0831/my-blog',
      stack: ['Next.js 14', 'Tailwind CSS', 'Node.js', 'MariaDB', 'GCS', 'Vercel', 'MCP'],
      points: [
        'React로 시작해 검색 노출(SEO)을 위해 Next.js(SSR)로 전환하고, 자체 Node.js + MariaDB 백엔드와 Google Cloud Storage를 연동해 운영',
        'Vercel Edge CDN 캐싱(Cache-Control) 및 이미지 직서빙으로 트래픽 최적화, JWT 인증·SQL 바인딩·로그인 Rate Limit 보안 점검 후 Public 공개',
        '전역 MCP 플러그인을 직접 구축해 다른 프로젝트의 개발 내용을 블로그에 자동 정리·발행하는 환경 구성',
      ],
    },
    {
      name: 'ChatApp — Flutter 실시간 채팅 모바일 앱',
      period: '개인 프로젝트 (Android & iOS)',
      url: '',
      github: '',
      stack: ['Flutter', 'Dart', 'Socket.IO', 'Firebase (FCM)', 'Kakao SDK', 'Secure Storage', 'AdMob'],
      points: [
        'Socket.IO 기반 실시간 채팅 구현 및 현재 보고 있는 채팅방 중복 푸시 알림 방지 처리',
        'Firebase(FCM) 백그라운드/포그라운드 푸시와 로컬 알림 채널(Android/iOS) 통합',
        '카카오 로그인 SDK·보안 토큰 저장소 연동, 글로벌 예외 핸들러 기반 원격 에러 로깅 및 AdMob 적용',
      ],
    },
  ],

  education: [
    {
      school: '영남이공대학',
      major: '컴퓨터계열 (졸업)',
      period: '2011.03 ~ 2016.02',
      detail: '학점 3.77 / 4.5',
    },
    {
      school: '도원고등학교',
      major: '이과계열 (졸업)',
      period: '2011',
      detail: '',
    },
  ],

  certifications: [
    { name: '정보처리산업기사', issuer: '한국산업인력공단', date: '2017.07' },
    { name: '新 JLPT N2급 (일본어 일상회화 가능)', issuer: '일본국제교육협회', date: '2016.01' },
    { name: '(국가공인) 정보기술자격(ITQ)', issuer: '한국생산성본부', date: '2011.08' },
  ],

  activities: [
    { title: '일본 어학연수 및 문화체험', period: '2016.01 ~ 2016.02 (2개월)' },
    { title: '일본 어학연수 및 문화체험', period: '2015.02 ~ 2015.03 (2개월)' },
  ],

  selfIntroduction: [
    {
      title: '1. 원인을 끝까지 파고드는 습관',
      paragraphs: [
        '2016년부터 지금까지 주로 인사·노무(HR) 시스템을 운영하고 유지보수해 왔습니다. 급여나 근태, 사회보험처럼 작은 오류 하나가 전 직원에게 바로 영향을 주는 도메인이다 보니, 장애가 났을 때 겉만 급하게 덮기보다 왜 이런 일이 생겼는지 원인을 끝까지 추적해 고치는 습관이 자연스럽게 몸에 배었습니다.',
        '꼼꼼하게 확인하는 성격 덕분에 동료나 고객사로부터 "맡긴 일은 믿을 수 있다"는 이야기를 자주 들었습니다. 다만 사소한 디테일까지 챙기려다 작업 속도가 조금 늦어질 때도 있어서, 요즘은 시작 전에 우선순위를 먼저 세우고 중간 상황을 팀과 자주 공유하며 일정과 완성도 사이의 균형을 맞추려 노력하고 있습니다.',
      ],
    },
    {
      title: '2. 9년 넘게 쌓아 온 HR 시스템 운영과 개선 경험',
      paragraphs: [
        '여러 고객사의 인사·근태·총무 시스템을 거치면서 Java, JSP, XML, Oracle 기반 환경에 익숙해졌습니다. 남이 짠 오래된 코드를 빠르게 읽어 전체 흐름을 파악하는 일, 데이터가 쌓여 느려진 조회 화면의 Oracle 쿼리를 튜닝해 속도를 잡는 일, 그리고 현업의 요구사항을 정리해 기존 시스템에 탈 없이 녹여 내는 일이 제가 가장 자신 있는 영역입니다.',
        '단순 유지보수에만 머무르지 않고 신규 고객사 구축부터 웹 시스템 버전업 컨버팅, 통합이지바로 같은 외부 시스템과의 REST API 연계, 대량 데이터 배치 운영까지 폭넓게 겪었습니다. 최근에는 고객사 기술 지원과 운영 매뉴얼 작성, 사용자 교육은 물론 팀원들의 유지보수 이슈까지 함께 챙기며 운영 전반을 보는 시야를 넓히고 있습니다.',
      ],
    },
    {
      title: '3. 퇴근 후 직접 부딪히며 만든 웹과 앱',
      paragraphs: [
        '회사에서는 인사 솔루션 특성상 검증된 기존 기술 위주로 일하다 보니, 최신 프론트엔드나 모바일 기술을 실무에서 써볼 기회가 적었습니다. 아쉬운 마음에 퇴근 후 시간을 쪼개 React, Next.js, Vue.js, Flutter, Node.js를 공부하며 개인 웹과 앱을 직접 만들어 배포해 왔습니다.',
        '공부한 내용과 트러블슈팅 과정을 기록하려고 만든 개인 블로그(LJC.LOG)는 처음에 React로 만들었다가 검색 노출 문제를 겪고 Next.js로 갈아탔고, Node.js와 MariaDB, Google Cloud Storage까지 직접 붙여 운영하고 있습니다.',
      ],
    },
    {
      title: '4. AI 도구 활용',
      paragraphs: [
        '요즘은 AI 코딩 도구를 단순 검색용이 아니라 실제 개발 파트너처럼 활용하고 있습니다. 머릿속 아이디어를 여러 앱으로 빠르게 구현해 보기도 하고, 작업한 내용을 블로그에 자동으로 정리해 올리는 파이프라인도 직접 만들어 쓰는 중입니다. 새로운 기술이나 도구가 나오면 구경만 하기보다 제 작업 흐름에 실제로 도움이 되는지 바로 적용해 보는 편입니다.',
        '앞으로도 기존 시스템을 안정적으로 지켜 내는 기본기는 단단히 가져가면서, 필요한 기술은 빠르게 익혀 실무에 녹여 내는 개발자로 일하고 싶습니다. 동료들과 편하게 소통하며, 제가 맡은 서비스가 오래 탈 없이 돌아가도록 묵묵히 제 몫을 다하겠습니다.',
      ],
    },
  ],
}

export function getCurrentKstYearMonth(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Seoul',
    year: 'numeric',
    month: '2-digit',
  }).formatToParts(now)
  const year = Number(parts.find((p) => p.type === 'year')?.value)
  const month = Number(parts.find((p) => p.type === 'month')?.value)
  return { year, month }
}

function toMonthIndex(ym, fallback) {
  if (!ym) return fallback.year * 12 + (fallback.month - 1)
  const [y, m] = ym.split('-').map(Number)
  return y * 12 + (m - 1)
}

export function formatMonths(totalMonths) {
  const years = Math.floor(totalMonths / 12)
  const months = totalMonths % 12
  if (years > 0 && months > 0) return `${years}년 ${months}개월`
  if (years > 0) return `${years}년`
  return `${months}개월`
}

export function calculateUniqueMonths(periods = [], now = new Date()) {
  const kstNow = getCurrentKstYearMonth(now)
  const monthSet = new Set()
  for (const { start, end } of periods) {
    const s = toMonthIndex(start, kstNow)
    const e = toMonthIndex(end, kstNow)
    for (let i = s; i <= e; i += 1) {
      monthSet.add(i)
    }
  }
  return monthSet.size
}

export function calculateCareerDuration(career, now = new Date()) {
  const months = calculateUniqueMonths(career?.periods || [], now)
  const label = formatMonths(months)
  return career?.isCurrent ? `재직 중 · ${label}` : label
}

export function calculateTotalExperience(careers = [], now = new Date()) {
  const allPeriods = careers.flatMap((career) => career.periods || [])
  const months = calculateUniqueMonths(allPeriods, now)
  return `총 ${formatMonths(months)}`
}

export default resumeData

