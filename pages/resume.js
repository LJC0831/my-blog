import Head from 'next/head'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import resumeData, {
  calculateTotalExperience,
  calculateCareerDuration,
} from '../data/resumeData'
import ThemeToggle from '../components/ThemeToggle'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGithub } from '@fortawesome/free-brands-svg-icons'
import {
  faArrowLeft,
  faPrint,
  faEnvelope,
  faGlobe,
  faMapMarkerAlt,
  faPhone,
  faExternalLinkAlt,
} from '@fortawesome/free-solid-svg-icons'

export default function ResumePage() {
  const [viewMode, setViewMode] = useState('resume') // 'resume' | 'cover' | 'all'
  const [tempPhone, setTempPhone] = useState('')
  const [now, setNow] = useState(() => new Date('2026-12-01T00:00:00+09:00'))

  useEffect(() => {
    setNow(new Date())
  }, [])

  const {
    profile,
    skills,
    careers,
    sideProjects,
    education,
    certifications,
    activities,
    selfIntroduction,
  } = resumeData

  const totalExperience = calculateTotalExperience(careers, now)

  const showResume = viewMode === 'resume' || viewMode === 'all'
  const showCover = viewMode === 'cover' || viewMode === 'all'

  const docTitle =
    viewMode === 'cover'
      ? `${profile.name}_자기소개서`
      : viewMode === 'resume'
        ? `${profile.name}_이력서`
        : `${profile.name}_이력서_자기소개서`

  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      const prevTitle = document.title
      document.title = docTitle
      window.print()
      setTimeout(() => {
        document.title = prevTitle
      }, 300)
    }
  }

  return (
    <>
      <Head>
        <title>{docTitle}</title>
        <meta name="robots" content="noindex, nofollow" />
        <meta name="googlebot" content="noindex, nofollow" />
      </Head>

      <div className="min-h-screen bg-[#f1f5f9] px-4 py-6 transition-colors dark:bg-gray-950 sm:px-6 lg:py-10 print:bg-white print:p-0">
        {/* Top Utility Bar (인쇄 시 자동 숨김) */}
        <div className="mx-auto mb-4 max-w-[820px] space-y-3 print:hidden">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-3.5 py-2 text-xs font-bold text-gray-600 shadow-sm ring-1 ring-gray-200/80 transition-colors hover:text-blue-600 dark:bg-gray-900 dark:text-gray-300 dark:ring-gray-800 dark:hover:text-blue-400"
            >
              <FontAwesomeIcon icon={faArrowLeft} className="h-3 w-3" />
              블로그 홈으로
            </Link>

            <div className="flex items-center gap-3">
              <ThemeToggle />
              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white shadow-sm transition-all hover:bg-blue-700 active:scale-95"
              >
                <FontAwesomeIcon icon={faPrint} className="h-3.5 w-3.5" />
                {viewMode === 'cover'
                  ? '자기소개서 PDF 저장'
                  : viewMode === 'resume'
                    ? '이력서 PDF 저장'
                    : '전체 PDF 저장'}
              </button>
            </div>
          </div>

          {/* 문서 모드 전환 + 임시 연락처 입력 (코드에 저장되지 않음) */}
          <div className="flex flex-col gap-3 rounded-2xl bg-white p-3.5 shadow-sm ring-1 ring-gray-200/80 dark:bg-gray-900 dark:ring-gray-800 sm:flex-row sm:items-center sm:justify-between">
            <div className="inline-flex rounded-xl bg-gray-100 p-1 dark:bg-gray-800">
              {[
                { key: 'resume', label: '이력서 전용' },
                { key: 'cover', label: '자기소개서 전용' },
                { key: 'all', label: '전체 보기' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setViewMode(tab.key)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                    viewMode === tab.key
                      ? 'bg-white text-blue-600 shadow-sm dark:bg-gray-900 dark:text-blue-400'
                      : 'text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <label
                htmlFor="temp-phone"
                className="whitespace-nowrap text-[11px] font-bold text-gray-500 dark:text-gray-400"
              >
                PDF용 연락처(임시):
              </label>
              <input
                id="temp-phone"
                type="text"
                value={tempPhone}
                onChange={(e) => setTempPhone(e.target.value)}
                placeholder="010-0000-0000 (저장 안 됨)"
                className="w-48 rounded-lg border border-gray-200 bg-gray-50 px-2.5 py-1.5 text-xs text-gray-800 outline-none focus:border-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
              />
            </div>
          </div>
        </div>

        {/* Main A4 Resume Sheet */}
        <main className="resume-sheet mx-auto max-w-[820px] rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-200/70 dark:bg-gray-900 dark:ring-gray-800 sm:p-10 lg:p-12 print:max-w-none print:rounded-none print:bg-white print:p-0 print:shadow-none print:ring-0">
          {/* 1. Header (공통) */}
          <header className="border-b border-gray-200 pb-7 dark:border-gray-800 print:border-gray-300 print:pb-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-bold tracking-wide text-blue-600 dark:text-blue-400 print:text-blue-700">
                  {viewMode === 'cover' ? '자기소개서' : profile.headline}
                </p>
                <div className="mt-1.5 flex flex-wrap items-baseline gap-2.5">
                  <h1 className="text-3xl font-black tracking-tight text-gray-900 dark:text-white print:text-black">
                    {profile.name}
                  </h1>
                  <span className="text-sm font-semibold text-gray-500 dark:text-gray-400 print:text-gray-600">
                    {profile.role}
                  </span>
                </div>
              </div>

              <div className="inline-flex items-center self-start rounded-xl bg-blue-50 px-3.5 py-1.5 text-xs font-extrabold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 sm:self-auto print:border print:border-blue-200 print:bg-blue-50 print:text-blue-800">
                경력 {totalExperience}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-gray-600 dark:text-gray-300 print:text-gray-700">
              {tempPhone.trim() && (
                <span className="inline-flex items-center gap-1.5">
                  <FontAwesomeIcon icon={faPhone} className="h-3 w-3 text-gray-400" />
                  {tempPhone.trim()}
                </span>
              )}
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 hover:text-blue-600 dark:hover:text-blue-400"
              >
                <FontAwesomeIcon icon={faEnvelope} className="h-3.5 w-3.5 text-gray-400" />
                {profile.email}
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-blue-600 dark:hover:text-blue-400"
              >
                <FontAwesomeIcon icon={faGithub} className="h-3.5 w-3.5 text-gray-400" />
                github.com/LJC0831
              </a>
              <a
                href={profile.blog}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-blue-600 dark:hover:text-blue-400"
              >
                <FontAwesomeIcon icon={faGlobe} className="h-3.5 w-3.5 text-gray-400" />
                develop-blog.pe.kr
              </a>
              <span className="inline-flex items-center gap-1.5">
                <FontAwesomeIcon icon={faMapMarkerAlt} className="h-3.5 w-3.5 text-gray-400" />
                희망 근무지: {profile.preferredLocation} ({profile.employmentType})
              </span>
            </div>
          </header>

          <div className="mt-8 space-y-10 print:mt-6 print:space-y-7">
            {showResume && (
              <>
                {/* 2. Skills */}
                <section className="print:break-inside-avoid">
                  <h2 className="mb-4 flex items-center gap-2 text-base font-black tracking-tight text-gray-900 dark:text-white print:mb-3 print:text-black">
                    <span className="h-4 w-1 rounded-full bg-blue-600"></span>
                    보유 기술
                  </h2>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {skills.map((group) => (
                      <div
                        key={group.category}
                        className="rounded-2xl border border-gray-100 bg-gray-50/70 p-4 dark:border-gray-800 dark:bg-gray-800/35 print:rounded-lg print:border-gray-200 print:bg-gray-50 print:p-3"
                      >
                        <h3 className="mb-2 text-xs font-extrabold text-gray-700 dark:text-gray-200 print:text-gray-900">
                          {group.category}
                        </h3>
                        <div className="flex flex-wrap gap-1.5">
                          {group.items.map((item) => (
                            <span
                              key={item}
                              className="rounded-md border border-gray-200/80 bg-white px-2 py-0.5 text-[11.5px] font-semibold text-gray-700 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200 print:border-gray-300 print:bg-white print:text-gray-800"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* 3. Work Experience */}
                <section>
                  <div className="mb-4 flex items-center justify-between print:mb-3">
                    <h2 className="flex items-center gap-2 text-base font-black tracking-tight text-gray-900 dark:text-white print:text-black">
                      <span className="h-4 w-1 rounded-full bg-blue-600"></span>
                      경력 사항
                    </h2>
                    <span className="text-xs font-bold text-blue-600 dark:text-blue-400 print:text-blue-700">
                      {totalExperience}
                    </span>
                  </div>

                  <div className="divide-y divide-gray-100 dark:divide-gray-800 print:divide-gray-200">
                    {careers.map((career, idx) => (
                      <div
                        key={`${career.company}-${career.period}-${idx}`}
                        className="grid grid-cols-1 gap-2 py-5 first:pt-1 last:pb-0 sm:grid-cols-[165px_1fr] sm:gap-6 print:grid-cols-[150px_1fr] print:break-inside-avoid print:py-3.5"
                      >
                        <div className="space-y-0.5">
                          <p className="text-xs font-bold text-gray-800 dark:text-gray-200 print:text-gray-900">
                            {career.period}
                          </p>
                          <p className="text-[11px] font-semibold text-blue-600 dark:text-blue-400 print:text-blue-700">
                            {calculateCareerDuration(career, now)}
                          </p>
                        </div>

                        <div className="space-y-2">
                          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                            <h3 className="text-[15.5px] font-extrabold text-gray-900 dark:text-white print:text-[14px] print:text-black">
                              {career.company}
                            </h3>
                            <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 print:text-gray-600">
                              {career.position} · {career.role}
                            </span>
                          </div>

                          <div className="flex flex-wrap gap-1">
                            {career.stack.map((tech) => (
                              <span
                                key={tech}
                                className="rounded bg-gray-100 px-2 py-0.5 text-[11px] font-semibold text-gray-600 dark:bg-gray-800 dark:text-gray-300 print:border print:border-gray-200 print:bg-gray-50 print:text-gray-700"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>

                          <ul className="space-y-1 pt-0.5 text-[14px] leading-[1.7] text-gray-700 dark:text-gray-300 print:text-[12.5px] print:leading-[1.6] print:text-gray-800">
                            {career.tasks.map((task) => (
                              <li key={task} className="flex items-start gap-2 break-keep">
                                <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gray-400 dark:bg-gray-500 print:bg-gray-500"></span>
                                <span>{task}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* 4. Side Projects */}
                <section>
                  <h2 className="mb-4 flex items-center gap-2 text-base font-black tracking-tight text-gray-900 dark:text-white print:mb-3 print:text-black">
                    <span className="h-4 w-1 rounded-full bg-blue-600"></span>
                    개인 프로젝트 (웹 · 앱)
                  </h2>

                  <div className="space-y-4 print:space-y-3">
                    {sideProjects.map((project) => (
                      <div
                        key={project.name}
                        className="rounded-2xl border border-gray-100 bg-gray-50/60 p-5 dark:border-gray-800 dark:bg-gray-800/30 print:break-inside-avoid print:rounded-lg print:border-gray-200 print:bg-gray-50 print:p-3.5"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="text-[15px] font-extrabold text-gray-900 dark:text-white print:text-[13.5px] print:text-black">
                            {project.name}
                          </h3>
                          <span className="text-xs font-semibold text-gray-400 print:text-gray-600">
                            {project.period}
                          </span>
                        </div>

                        <div className="mt-2 flex flex-wrap gap-1">
                          {project.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded bg-white px-2 py-0.5 text-[11px] font-semibold text-blue-600 ring-1 ring-gray-200/80 dark:bg-gray-900 dark:text-blue-400 dark:ring-gray-700 print:border print:border-gray-200 print:bg-white print:text-blue-700 print:ring-0"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <ul className="mt-3 space-y-1.5 text-[13.5px] leading-[1.7] text-gray-700 dark:text-gray-300 print:text-[12.5px] print:leading-[1.6] print:text-gray-800">
                          {project.points.map((pt) => (
                            <li key={pt} className="flex items-start gap-2 break-keep">
                              <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-blue-500"></span>
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>

                        {(project.url || project.github) && (
                          <div className="mt-3 flex flex-wrap gap-4 text-xs font-bold text-blue-600 dark:text-blue-400 print:text-blue-700">
                            {project.url && (
                              <a
                                href={project.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 hover:underline"
                              >
                                {project.url}
                                <FontAwesomeIcon icon={faExternalLinkAlt} className="h-2.5 w-2.5 print:hidden" />
                              </a>
                            )}
                            {project.github && (
                              <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 hover:underline"
                              >
                                {project.github}
                                <FontAwesomeIcon icon={faExternalLinkAlt} className="h-2.5 w-2.5 print:hidden" />
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </section>

                {/* 5. Education & Certifications */}
                <section className="grid grid-cols-1 gap-8 sm:grid-cols-2 print:break-inside-avoid print:gap-6">
                  <div>
                    <h2 className="mb-3.5 flex items-center gap-2 text-base font-black tracking-tight text-gray-900 dark:text-white print:text-black">
                      <span className="h-4 w-1 rounded-full bg-blue-600"></span>
                      학력 · 해외경험
                    </h2>
                    <div className="space-y-3 text-sm">
                      {education.map((edu) => (
                        <div key={edu.school}>
                          <div className="flex items-baseline justify-between gap-2">
                            <p className="font-extrabold text-gray-900 dark:text-white print:text-black">
                              {edu.school}
                            </p>
                            <span className="text-xs font-medium text-gray-400 print:text-gray-600">
                              {edu.period}
                            </span>
                          </div>
                          <p className="text-xs text-gray-600 dark:text-gray-300 print:text-gray-700">
                            {edu.major}
                            {edu.detail ? ` · ${edu.detail}` : ''}
                          </p>
                        </div>
                      ))}

                      <div className="border-t border-gray-100 pt-3 dark:border-gray-800 print:border-gray-200">
                        {activities.map((act) => (
                          <div key={act.period} className="flex items-baseline justify-between gap-2 py-0.5 text-xs">
                            <span className="font-semibold text-gray-700 dark:text-gray-300 print:text-gray-800">
                              {act.title}
                            </span>
                            <span className="text-gray-400 print:text-gray-600">{act.period}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <h2 className="mb-3.5 flex items-center gap-2 text-base font-black tracking-tight text-gray-900 dark:text-white print:text-black">
                      <span className="h-4 w-1 rounded-full bg-blue-600"></span>
                      자격증 · 어학
                    </h2>
                    <div className="space-y-3 text-sm">
                      {certifications.map((cert) => (
                        <div key={cert.name}>
                          <div className="flex items-baseline justify-between gap-2">
                            <p className="font-extrabold text-gray-900 dark:text-white print:text-black">
                              {cert.name}
                            </p>
                            <span className="text-xs font-medium text-gray-400 print:text-gray-600">
                              {cert.date}
                            </span>
                          </div>
                          <p className="text-xs text-gray-500 dark:text-gray-400 print:text-gray-600">
                            {cert.issuer}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              </>
            )}

            {/* 6. Self Introduction (자기소개서 전용 또는 전체 보기) */}
            {showCover && (
              <section
                className={`${
                  viewMode === 'all'
                    ? 'border-t border-gray-100 pt-8 dark:border-gray-800 print:border-gray-200 print:pt-5'
                    : ''
                }`}
              >
                <h2 className="mb-5 flex items-center gap-2 text-base font-black tracking-tight text-gray-900 dark:text-white print:mb-4 print:text-black">
                  <span className="h-4 w-1 rounded-full bg-blue-600"></span>
                  자기소개서
                </h2>

                <div className="space-y-6 print:space-y-5">
                  {selfIntroduction.map((block) => (
                    <div key={block.title} className="space-y-2.5 print:break-inside-avoid">
                      <h3 className="text-[15px] font-extrabold text-gray-900 dark:text-white print:text-[14px] print:text-black">
                        {block.title}
                      </h3>
                      {block.paragraphs.map((p, idx) => (
                        <p
                          key={idx}
                          className="break-keep text-[14.5px] leading-[1.85] tracking-[-0.015em] text-gray-700 dark:text-gray-300 print:text-[13px] print:leading-[1.75] print:text-gray-800"
                        >
                          {p}
                        </p>
                      ))}
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </main>
      </div>
    </>
  )
}
