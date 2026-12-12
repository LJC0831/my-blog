import Head from 'next/head'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import 'react-quill/dist/quill.snow.css'
import dynamic from 'next/dynamic'
import { toast } from 'react-toastify'
import { Search01, save01, upload01, fileStatUpdate } from './api/Intro_api'
import { Search02 as SearchFeaturedPosts } from './api/BoardList_api'
import Layout from '../components/Layout'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGithub } from '@fortawesome/free-brands-svg-icons'
import {
  faEnvelope,
  faArrowRight,
  faCode,
  faMobileAlt,
  faServer,
  faRobot,
  faBriefcase,
  faExternalLinkAlt,
  faPen,
} from '@fortawesome/free-solid-svg-icons'

const ReactQuill = dynamic(() => import('react-quill'), { ssr: false })

const SKILL_GROUPS = [
  {
    title: '현업 · 백엔드 / DB',
    icon: faServer,
    skills: ['Java', 'JSP', 'XML', 'Oracle', 'Node.js', 'Express', 'MariaDB', 'REST API', 'JWT'],
  },
  {
    title: '웹 프론트엔드',
    icon: faCode,
    skills: ['Next.js', 'React', 'Vue.js', 'Tailwind CSS', 'SSR / SEO'],
  },
  {
    title: '모바일 앱',
    icon: faMobileAlt,
    skills: ['Flutter', 'Dart', 'React Native', 'Socket.IO', 'Firebase (FCM)', 'Kakao SDK', 'AdMob'],
  },
  {
    title: '배포 · 자동화',
    icon: faRobot,
    skills: ['Vercel', 'Google Cloud Storage', 'Sharp', 'AI 코딩', 'MCP 자동화'],
  },
]

const PROJECTS = [
  {
    badge: '웹 · 풀스택',
    status: '운영 중 · GitHub 공개',
    title: 'LJC.LOG (개인 기술 블로그)',
    summary:
      '개발하면서 겪은 오류나 공부한 내용을 정리하려고 직접 만든 블로그입니다. 프론트엔드, 백엔드, DB, 배포까지 혼자 운영하고 있습니다.',
    stack: ['Next.js 14', 'Tailwind CSS', 'Node.js', 'MariaDB', 'GCS', 'Vercel', 'MCP'],
    highlights: [
      '처음엔 React로 만들었다가 검색 노출(SEO) 때문에 Next.js로 옮겼습니다.',
      'Node.js + MariaDB로 백엔드를 만들고, 이미지는 sharp로 압축해 Google Cloud Storage에 저장합니다.',
      'Vercel 트래픽 사용량이 커져서 CDN 캐싱(Cache-Control)을 붙이고 이미지를 스토리지에서 바로 불러오도록 줄였습니다.',
      '저장소를 공개하기 전에 JWT 인증, SQL 바인딩, 로그인 횟수 제한, 로그 마스킹까지 점검해 보안을 손봤습니다.',
      '다른 프로젝트에서 작업한 내용을 바로 블로그에 정리해 올릴 수 있도록 MCP 기반 자동 포스팅을 붙였습니다.',
    ],
    links: [
      { label: 'GitHub', href: 'https://github.com/LJC0831/my-blog', external: true },
      { label: 'AI 개발노트 보기', href: '/board/BoardList?board_type=tech', external: false },
    ],
  },
  {
    badge: '모바일 앱 · Android & iOS',
    status: '개인 프로젝트 · Flutter',
    title: 'ChatApp (실시간 채팅 앱)',
    summary:
      'Flutter를 공부하면서 채팅과 알림 기능을 끝까지 구현해 보고 싶어 만든 크로스플랫폼 앱입니다.',
    stack: ['Flutter', 'Dart', 'Socket.IO', 'Firebase (FCM)', 'Kakao SDK', 'Secure Storage', 'AdMob'],
    highlights: [
      'Socket.IO로 실시간 채팅을 구현하고, 이미 보고 있는 채팅방에서는 푸시 알림이 중복으로 뜨지 않게 처리했습니다.',
      'Firebase(FCM)와 로컬 알림을 묶어 Android·iOS 백그라운드/포그라운드 알림을 처리했습니다.',
      '카카오 로그인을 연동하고, 토큰은 flutter_secure_storage에 저장했습니다.',
      '앱에서 예상치 못한 오류가 나면 서버로 에러 로그가 남도록 전역 예외 핸들러를 붙여 두었습니다.',
      '이미지 캐싱, Shimmer 로딩 화면, Google AdMob 광고까지 실제 배포를 염두에 두고 구성했습니다.',
    ],
    links: [],
  },
]

const EXPERIENCE = [
  {
    period: '2016 ~ 현재',
    role: '인사(HR) 시스템 운영 및 유지보수',
    tags: ['Java', 'JSP', 'XML', 'Oracle'],
    points: [
      '인사 시스템 운영, 기능 수정 및 장애 처리 업무 담당',
      '오래된 레거시 코드 파악과 Oracle 쿼리 수정, 데이터 정합성 관리 경험',
    ],
  },
  {
    period: '퇴근 후 개인 프로젝트',
    role: '개인 웹·앱 개발 및 운영',
    tags: ['React', 'Next.js', 'Vue.js', 'Flutter', 'Node.js', 'AI 코딩'],
    points: [
      '회사에서 접하기 어려운 프론트엔드·모바일 앱 기술을 직접 써보며 기획부터 배포까지 경험',
      '요즘은 AI 코딩 도구로 여러 앱을 만들어 보고, 블로그 글 작성·발행 흐름도 자동화해 쓰고 있습니다.',
    ],
  },
]

export default function Home({ initialIntro, featuredPosts }) {
  const [isEditing, setIsEditing] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [introText, setIntroText] = useState(initialIntro?.content || '')
  const [isLoginYn, setIsLogin] = useState(false)
  const [subject, setSubject] = useState(initialIntro?.subject || 'Developer Note & History')

  const modules = {
    toolbar: [
      [{ header: [1, 2, 3, false] }],
      ['bold', 'italic', 'underline', 'strike'],
      ['blockquote'],
      [{ list: 'ordered' }, { list: 'bullet' }],
      [{ align: [] }],
      ['link', 'clean'],
    ],
  }

  const handleEditButtonClick = async () => {
    if (!isEditing) {
      setIsEditing(true)
      return
    }

    setIsSaving(true)
    try {
      await fileStatUpdate()
      const html = await upload01(introText, 'intro', '')
      await save01(subject, html || introText)
      setIntroText(html || introText)
      setIsEditing(false)
      toast.success('소개글이 저장되었습니다.')
    } catch (error) {
      toast.error('저장 중 오류가 발생했습니다.')
    } finally {
      setIsSaving(false)
    }
  }

  useEffect(() => {
    const token = localStorage.getItem('blog_token')
    setIsLogin(!!token)

    if (!initialIntro?.content) {
      Search01()
        .then((data) => {
          if (data && data[0]) {
            setSubject(data[0].subject || 'Developer Note & History')
            setIntroText(data[0].content || '')
          }
        })
        .catch(() => {})
    }
  }, [initialIntro])

  const pageTitle = '이재춘 (LJC) | 웹·앱 개발자 포트폴리오'
  const pageDescription =
    '2016년부터 Java·JSP·Oracle 기반 인사 시스템을 운영하고 있으며, 퇴근 후 React·Next.js·Vue.js·Flutter·Node.js로 개인 웹과 앱을 만들어 배포하는 개발자 이재춘의 블로그입니다.'

  return (
    <Layout>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.develop-blog.pe.kr" />
        <link rel="canonical" href="https://www.develop-blog.pe.kr" />
      </Head>

      <div className="space-y-14 py-2">
        {/* 1. Hero Section */}
        <section className="space-y-6 border-b border-gray-100 pb-10 dark:border-gray-800">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3.5 py-1.5 text-xs font-bold text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
            <span className="h-2 w-2 rounded-full bg-blue-500"></span>
            웹 · 앱 개발자 · 2016 ~
          </div>

          <div className="space-y-4">
            <h1 className="text-3xl font-black tracking-tight text-gray-900 dark:text-white sm:text-4xl leading-snug">
              안녕하세요, 웹과 앱을 만드는
              <br />
              <span className="text-blue-600 dark:text-blue-400">개발자 이재춘</span>입니다.
            </h1>
            <p className="text-[15.5px] leading-[1.85] tracking-[-0.015em] text-gray-600 dark:text-gray-300 break-keep">
              2016년부터 Java, JSP, Oracle 기반의 인사(HR) 시스템을 운영하고 유지보수해 왔습니다.
              회사에서는 레거시 소스를 주로 다루다 보니 새로운 기술을 직접 써보고 싶어, 퇴근 후 React·Next.js·Vue.js·Flutter로 개인 웹과 앱을 만들어 배포하고 있습니다.
              요즘은 AI 코딩 도구로 여러 앱을 만들어 보면서, 이 블로그에 작업 내용을 자동으로 정리해 올리는 작업도 함께 진행 중입니다.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="https://github.com/LJC0831"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-gray-900 px-4 py-2.5 text-xs font-bold text-white transition-all hover:bg-gray-700 dark:bg-blue-600 dark:hover:bg-blue-500"
            >
              <FontAwesomeIcon icon={faGithub} className="h-4 w-4" />
              GitHub
            </a>
            <a
              href="mailto:leejc831@naver.com"
              className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-xs font-bold text-gray-700 transition-all hover:border-blue-500 hover:text-blue-600 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200 dark:hover:border-blue-400 dark:hover:text-blue-400"
            >
              <FontAwesomeIcon icon={faEnvelope} className="h-3.5 w-3.5" />
              leejc831@naver.com
            </a>
            <Link
              href="/board/BoardList?board_type=tech"
              className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-xs font-bold text-gray-700 transition-all hover:border-blue-500 hover:text-blue-600 dark:border-gray-800 dark:bg-gray-800/70 dark:text-gray-200 dark:hover:border-blue-400 dark:hover:text-blue-400"
            >
              AI 개발노트
              <FontAwesomeIcon icon={faArrowRight} className="h-3 w-3" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-3 pt-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-gray-100 bg-gray-50/80 p-4 dark:border-gray-800 dark:bg-gray-800/40">
              <p className="text-[11px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">경력</p>
              <p className="mt-1 text-lg font-black text-gray-900 dark:text-white">2016 ~ 현재</p>
              <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">인사(HR) 시스템 운영 · 유지보수</p>
            </div>
            <div className="rounded-2xl border border-gray-100 bg-gray-50/80 p-4 dark:border-gray-800 dark:bg-gray-800/40">
              <p className="text-[11px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">개인 프로젝트</p>
              <p className="mt-1 text-lg font-black text-gray-900 dark:text-white">웹 · 모바일 앱</p>
              <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">React · Next.js · Vue · Flutter</p>
            </div>
            <div className="rounded-2xl border border-gray-100 bg-gray-50/80 p-4 dark:border-gray-800 dark:bg-gray-800/40">
              <p className="text-[11px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">요즘 관심사</p>
              <p className="mt-1 text-lg font-black text-gray-900 dark:text-white">AI 활용 개발</p>
              <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">AI 코딩 앱 제작 · 블로그 자동화</p>
            </div>
          </div>
        </section>

        {/* 2. Core Skills */}
        <section className="space-y-5">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">Tech Stack</span>
            <h2 className="mt-1 text-xl font-black tracking-tight text-gray-900 dark:text-white">사용 기술</h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.title}
                className="rounded-2xl border border-gray-100 bg-gray-50/60 p-5 dark:border-gray-800 dark:bg-gray-800/30"
              >
                <div className="mb-3 flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-950/70 dark:text-blue-400">
                    <FontAwesomeIcon icon={group.icon} className="h-3.5 w-3.5" />
                  </span>
                  <h3 className="text-sm font-extrabold text-gray-900 dark:text-white">{group.title}</h3>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-gray-200/80 bg-white px-2.5 py-1 text-xs font-semibold text-gray-700 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Experience */}
        <section className="space-y-5">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">Experience</span>
            <h2 className="mt-1 text-xl font-black tracking-tight text-gray-900 dark:text-white">경력 및 활동</h2>
          </div>

          <div className="space-y-4">
            {EXPERIENCE.map((item) => (
              <div
                key={item.role}
                className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900/60"
              >
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-2">
                    <FontAwesomeIcon icon={faBriefcase} className="h-3.5 w-3.5 text-blue-500" />
                    <h3 className="text-base font-extrabold text-gray-900 dark:text-white">{item.role}</h3>
                  </div>
                  <span className="text-xs font-bold text-gray-400">{item.period}</span>
                </div>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-bold text-blue-600 dark:bg-blue-950/60 dark:text-blue-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                  {item.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-blue-500"></span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Featured Projects */}
        <section className="space-y-5">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">Projects</span>
            <h2 className="mt-1 text-xl font-black tracking-tight text-gray-900 dark:text-white">개인 프로젝트</h2>
          </div>

          <div className="space-y-5">
            {PROJECTS.map((project) => (
              <article
                key={project.title}
                className="rounded-2xl border border-gray-100 bg-gray-50/50 p-6 transition-colors hover:border-blue-200 dark:border-gray-800 dark:bg-gray-800/30 dark:hover:border-blue-900"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-lg bg-blue-600/10 px-2.5 py-1 text-[11px] font-extrabold text-blue-600 dark:bg-blue-500/20 dark:text-blue-400">
                    {project.badge}
                  </span>
                  <span className="text-xs font-bold text-gray-400">{project.status}</span>
                </div>

                <h3 className="mt-3 text-lg font-black tracking-tight text-gray-900 dark:text-white">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-300 break-keep">
                  {project.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-gray-200 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-gray-600 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <ul className="mt-4 space-y-1.5 border-t border-gray-200/70 pt-4 text-sm leading-relaxed text-gray-700 dark:border-gray-800 dark:text-gray-300">
                  {project.highlights.map((hl) => (
                    <li key={hl} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-blue-500"></span>
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>

                {project.links.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-2.5">
                    {project.links.map((link) =>
                      link.external ? (
                        <a
                          key={link.label}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs font-bold text-gray-700 shadow-sm ring-1 ring-gray-200 transition-all hover:text-blue-600 hover:ring-blue-400 dark:bg-gray-900 dark:text-gray-200 dark:ring-gray-700 dark:hover:text-blue-400"
                        >
                          {link.label}
                          <FontAwesomeIcon icon={faExternalLinkAlt} className="h-2.5 w-2.5" />
                        </a>
                      ) : (
                        <Link
                          key={link.label}
                          href={link.href}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-bold text-white transition-all hover:bg-blue-700"
                        >
                          {link.label}
                          <FontAwesomeIcon icon={faArrowRight} className="h-2.5 w-2.5" />
                        </Link>
                      )
                    )}
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* 5. Featured Tech Articles */}
        {featuredPosts && featuredPosts.length > 0 && (
          <section className="space-y-5">
            <div className="flex items-end justify-between">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">Posts</span>
                <h2 className="mt-1 text-xl font-black tracking-tight text-gray-900 dark:text-white">최근 정리한 글</h2>
              </div>
              <Link
                href="/board/BoardList?board_type=tech"
                className="text-xs font-bold text-blue-600 hover:underline dark:text-blue-400"
              >
                전체 보기 →
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {featuredPosts.map((post) => (
                <Link key={post.id} href={`/posts/${post.id}`} className="group block">
                  <div className="h-full rounded-2xl border border-gray-100 bg-white p-4 transition-all hover:border-blue-400 hover:shadow-sm dark:border-gray-800 dark:bg-gray-900/60 dark:hover:border-blue-500">
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="rounded-md bg-blue-50 px-2 py-0.5 text-[10px] font-extrabold text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
                        {post.board_nm || 'Tech'}
                      </span>
                      <span className="text-[11px] font-semibold text-gray-400">{post.ins_ymdhms}</span>
                    </div>
                    <h3 className="line-clamp-2 text-sm font-extrabold leading-snug text-gray-900 transition-colors group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                      {post.title}
                    </h3>
                    {post.privew_content && (
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-gray-500 dark:text-gray-400">
                        {post.privew_content}
                      </p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* 6. Editable Intro & History Note (DB 연동 유지) */}
        <section className="border-t border-gray-100 pt-10 dark:border-gray-800">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">History</span>
              <h2 className="mt-1 text-xl font-black tracking-tight text-gray-900 dark:text-white">
                {subject || '블로그 운영 기록'}
              </h2>
            </div>

            {isLoginYn && (
              <button
                onClick={handleEditButtonClick}
                disabled={isSaving}
                className="inline-flex items-center gap-1.5 rounded-xl bg-gray-100 px-3.5 py-2 text-xs font-bold text-gray-700 transition-all hover:bg-blue-600 hover:text-white disabled:opacity-50 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-blue-600 dark:hover:text-white"
              >
                <FontAwesomeIcon icon={faPen} className="h-3 w-3" />
                {isSaving ? '저장 중...' : isEditing ? '저장하기' : '인트로 편집'}
              </button>
            )}
          </div>

          {isEditing ? (
            <div className="space-y-4">
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-bold outline-none focus:border-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                placeholder="섹션 제목을 입력하세요"
              />
              <ReactQuill
                value={introText}
                onChange={setIntroText}
                modules={modules}
                theme="snow"
              />
            </div>
          ) : (
            <div
              className="blog-content"
              dangerouslySetInnerHTML={{ __html: introText }}
            />
          )}
        </section>
      </div>
    </Layout>
  )
}

export async function getServerSideProps({ res }) {
  res.setHeader('Cache-Control', 'public, s-maxage=600, stale-while-revalidate=3600')

  try {
    const [introRes, featuredRes] = await Promise.all([
      Search01(),
      SearchFeaturedPosts(''),
    ])

    const intro = introRes?.[0] || null
    const initialIntro = intro
      ? {
          subject: intro.subject ?? '블로그 운영 히스토리',
          content: intro.content ?? '',
        }
      : null

    const featuredPosts = Array.isArray(featuredRes)
      ? featuredRes.slice(0, 4).map((post) => ({
          id: post.id ?? null,
          title: post.title ?? '',
          board_nm: post.board_nm ?? null,
          privew_content: post.privew_content ?? '',
          ins_ymdhms: post.ins_ymdhms ?? '',
          views_count: post.views_count ?? 0,
        }))
      : []

    return {
      props: {
        initialIntro,
        featuredPosts,
      },
    }
  } catch (error) {
    return {
      props: {
        initialIntro: null,
        featuredPosts: [],
      },
    }
  }
}
