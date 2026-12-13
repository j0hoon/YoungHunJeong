import { useEffect, useState } from 'react'
import { Check, Copy, Moon, Sun } from 'lucide-react'
import {
  type Lang,
  NEWS_ITEMS,
  PROFILE,
  PROJECTS,
  PUBLICATIONS,
  UI_TEXT,
} from './data/portfolio'
import { CvView } from './components/CvView'
import { PreprintView } from './components/PreprintView'

type ViewState =
  | { type: 'home' }
  | { type: 'cv' }
  | { type: 'preprint'; paperId: string }

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    const saved = localStorage.getItem('portfolio-lang')
    return saved === 'kr' || saved === 'en' ? saved : 'en'
  })

  const [dark, setDark] = useState<boolean>(() => {
    const saved = localStorage.getItem('portfolio-theme')
    if (saved) return saved === 'dark'
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  const [view, setView] = useState<ViewState>({ type: 'home' })
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const base = import.meta.env.BASE_URL

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('portfolio-theme', dark ? 'dark' : 'light')
  }, [dark])

  useEffect(() => {
    document.documentElement.lang = lang === 'kr' ? 'ko' : 'en'
    document.title =
      lang === 'kr'
        ? '정영훈 (Younghun Jeong) — 자율주행 플래닝 엔지니어'
        : 'Younghun Jeong — Autonomous Driving Planning Engineer'
    localStorage.setItem('portfolio-lang', lang)
  }, [lang])

  const goHomeSection = (sectionId?: string) => {
    setView({ type: 'home' })
    if (sectionId) {
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
      }, 40)
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const openCv = () => {
    setView({ type: 'cv' })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const openPreprint = (paperId: string) => {
    setView({ type: 'preprint', paperId })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const copyBibtex = (id: string, bibtex?: string) => {
    if (!bibtex) return
    navigator.clipboard.writeText(bibtex).then(() => {
      setCopiedId(id)
      setTimeout(() => setCopiedId(null), 1600)
    })
  }

  const activePreprint =
    view.type === 'preprint'
      ? PUBLICATIONS.find((p) => p.id === view.paperId)
      : undefined

  return (
    <div className="min-h-screen bg-white text-gray-900 transition-colors dark:bg-[#111318] dark:text-gray-100">
      {/* Top Navigation */}
      <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur-md dark:border-gray-800 dark:bg-[#111318]/90">
        <div className="mx-auto flex h-15 max-w-[930px] items-center justify-between gap-4 px-5 sm:px-6">
          <button
            type="button"
            onClick={() => goHomeSection()}
            className="text-base font-semibold tracking-tight text-gray-900 dark:text-gray-100 cursor-pointer"
          >
            {lang === 'en' ? (
              <>
                Younghun <span className="font-normal text-gray-500 dark:text-gray-400">Jeong</span>
              </>
            ) : (
              <>
                정영훈 <span className="font-normal text-gray-500 dark:text-gray-400">Younghun Jeong</span>
              </>
            )}
          </button>

          <div className="flex items-center gap-4 sm:gap-5">
            <nav className="flex items-center gap-3.5 sm:gap-5 text-sm">
              <button
                type="button"
                onClick={() => goHomeSection()}
                className={`cursor-pointer transition-colors ${
                  view.type === 'home'
                    ? 'font-semibold text-blue-600 dark:text-blue-400'
                    : 'text-gray-600 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400'
                }`}
              >
                {UI_TEXT.nav.about[lang]}
              </button>
              <button
                type="button"
                onClick={() => goHomeSection('publications')}
                className="hidden sm:inline cursor-pointer text-gray-600 transition-colors hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400"
              >
                {UI_TEXT.nav.publications[lang]}
              </button>
              <button
                type="button"
                onClick={() => goHomeSection('projects')}
                className="hidden sm:inline cursor-pointer text-gray-600 transition-colors hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400"
              >
                {UI_TEXT.nav.projects[lang]}
              </button>
              <button
                type="button"
                onClick={openCv}
                className={`cursor-pointer transition-colors ${
                  view.type === 'cv'
                    ? 'font-semibold text-blue-600 dark:text-blue-400'
                    : 'text-gray-600 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400'
                }`}
              >
                {UI_TEXT.nav.cv[lang]}
              </button>
            </nav>

            {/* Segmented EN / KR Language Switcher */}
            <div className="flex items-center gap-1.5">
              <div
                className="inline-flex rounded-md border border-gray-200 bg-gray-50 p-0.5 text-xs font-medium dark:border-gray-700 dark:bg-gray-800/80"
                role="group"
                aria-label="Language switcher"
              >
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  className={`rounded px-2 py-0.5 transition-colors cursor-pointer ${
                    lang === 'en'
                      ? 'bg-white text-blue-600 shadow-xs dark:bg-gray-700 dark:text-blue-400'
                      : 'text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200'
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => setLang('kr')}
                  className={`rounded px-2 py-0.5 transition-colors cursor-pointer ${
                    lang === 'kr'
                      ? 'bg-white text-blue-600 shadow-xs dark:bg-gray-700 dark:text-blue-400'
                      : 'text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200'
                  }`}
                >
                  KR
                </button>
              </div>

              <button
                type="button"
                onClick={() => setDark((d) => !d)}
                aria-label="Toggle color theme"
                className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-gray-200 text-gray-600 transition-colors hover:border-blue-500 hover:text-blue-600 dark:border-gray-700 dark:text-gray-300 dark:hover:border-blue-400 dark:hover:text-blue-400 cursor-pointer"
              >
                {dark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-[930px] px-5 pt-11 pb-20 sm:px-6">
        {view.type === 'preprint' && activePreprint ? (
          <PreprintView
            paper={activePreprint}
            lang={lang}
            onBack={() => goHomeSection('publications')}
          />
        ) : view.type === 'cv' ? (
          <CvView lang={lang} onOpenPreprint={openPreprint} />
        ) : (
          <>
            {/* ABOUT (moonseokha.github.io style) */}
            <div className="mb-6">
              <h1 className="mb-1.5 text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-100 sm:text-4xl">
                {lang === 'en' ? (
                  <>
                    Younghun <span className="font-light">Jeong</span>
                  </>
                ) : (
                  <>
                    정영훈 <span className="text-2xl font-light text-gray-500 dark:text-gray-400">Younghun Jeong</span>
                  </>
                )}
              </h1>
              <p className="text-sm text-gray-500 dark:text-gray-400 sm:text-base">
                {lang === 'en' ? (
                  <>
                    Autonomous Driving Planning Engineer @{' '}
                    <a
                      href={PROFILE.a2zUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-600 hover:underline dark:text-blue-400"
                    >
                      Autonomous a2z
                    </a>
                  </>
                ) : (
                  <>
                    자율주행 플래닝 엔지니어 @{' '}
                    <a
                      href={PROFILE.a2zUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-600 hover:underline dark:text-blue-400"
                    >
                      Autonomous a2z (오토노머스에이투지)
                    </a>
                  </>
                )}
              </p>
            </div>

            <section className="grid grid-cols-1 items-start gap-9 border-b border-gray-200 pb-11 dark:border-gray-800 md:grid-cols-[1fr_225px]">
              <div className="space-y-4 text-[0.97rem] leading-relaxed text-gray-700 dark:text-gray-300">
                {lang === 'en' ? (
                  <>
                    <p>
                      Hi! 😀 I’m an autonomous driving planning engineer in the Autonomous Driving
                      Advanced Development Team at{' '}
                      <a
                        href={PROFILE.a2zUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue-600 hover:underline dark:text-blue-400"
                      >
                        Autonomous a2z
                      </a>
                      , developing behavior decision-making and longitudinal planning modules for
                      real-vehicle autonomous driving. I received my M.S. in AI Mobility Engineering
                      (Department of Data, Networks, and AI) from{' '}
                      <a
                        href={PROFILE.ajouUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue-600 hover:underline dark:text-blue-400"
                      >
                        Ajou University
                      </a>{' '}
                      (Advised by Prof. Bongsob Song), and my B.S. in Mechanical Engineering from
                      Ajou University.
                    </p>
                    <p>
                      My work lies in the field of{' '}
                      <strong className="font-semibold text-gray-900 dark:text-gray-100">
                        Autonomous Driving Planning &amp; Prediction
                      </strong>{' '}
                      🚗, connecting data-driven understanding of surrounding agents with reliable
                      real-vehicle motion planning. During my graduate studies, I worked on deep
                      learning-based multi-agent collision and trajectory prediction using
                      Transformer networks and Active-Curriculum Learning to bridge the gap between
                      virtual simulation and real-world driving. Currently, my career focuses on
                      real-vehicle planning—integrating Kalman Filter / IMM state estimation with
                      HD-map constraints, Frenet-frame cut-in decision-making, jerk-constrained
                      longitudinal speed planning, and automated scenario/log-replay validation.
                    </p>
                    <p>
                      Currently, I am interested in reliable real-vehicle motion planning,
                      prediction-aware decision-making, and closed-loop validation across simulation
                      and real-road environments.
                    </p>
                  </>
                ) : (
                  <>
                    <p>
                      안녕하세요! 😀 현재{' '}
                      <a
                        href={PROFILE.a2zUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue-600 hover:underline dark:text-blue-400"
                      >
                        오토노머스에이투지(Autonomous a2z)
                      </a>{' '}
                      자율주행선행개발팀에서 실차 자율주행을 위한 판단 및 종방향 플래닝 모듈을
                      개발하고 있는 플래닝 엔지니어 정영훈입니다.{' '}
                      <a
                        href={PROFILE.ajouUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue-600 hover:underline dark:text-blue-400"
                      >
                        아주대학교
                      </a>{' '}
                      AI모빌리티공학(D.N.A.+ 융합대학원, 지도교수 송봉섭)에서 석사 학위를, 아주대학교
                      기계공학과에서 학사 학위를 취득했습니다.
                    </p>
                    <p>
                      제 주력 분야는{' '}
                      <strong className="font-semibold text-gray-900 dark:text-gray-100">
                        자율주행 플래닝과 예측(Planning &amp; Prediction)
                      </strong>{' '}
                      🚗으로, 주변 차량 거동에 대한 이해를 신뢰성 높은 실차 주행 계획으로 연결하는
                      일을 하고 있습니다. 석사 과정에서는 트랜스포머 기반 다중 차량 충돌·궤적 예측과
                      능동-커리큘럼 학습(ACL)을 통해 시뮬레이션과 실도로 간 도메인 격차를 줄이는
                      연구를 수행했습니다. 현재는 플래닝 개발자로서 칼만필터·정밀도로지도 융합 상태
                      추정, Frenet 기반 끼어들기 판단, Jerk 제약 종방향 속도 계획, 그리고
                      시나리오·실차 로그 기반 자동 검증 체계를 구축하고 있습니다.
                    </p>
                    <p>
                      현재는 신뢰성 높은 실차 모션 플래닝, 예측 인지형 주행 판단, 그리고
                      시뮬레이션과 실도로를 잇는 폐루프(Closed-loop) 검증에 깊은 관심을 두고
                      있습니다.
                    </p>
                  </>
                )}
              </div>

              {/* Right Profile Photo + Links */}
              <div className="mx-auto flex w-full max-w-[225px] flex-col items-center">
                <div className="mb-4 aspect-square w-48 overflow-hidden rounded-full border-2 border-gray-200 bg-gray-50 shadow-sm dark:border-gray-700 dark:bg-gray-900 sm:w-52">
                  <img
                    src={`${base}assets/profile.jpg`}
                    alt="Younghun Jeong"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="flex items-center justify-center gap-4 text-gray-700 dark:text-gray-200">
                  {/* Email */}
                  <a
                    href={`mailto:${PROFILE.email}`}
                    title={UI_TEXT.buttons.email[lang]}
                    aria-label={UI_TEXT.buttons.email[lang]}
                    className="transition-colors hover:text-blue-600 dark:hover:text-blue-400"
                  >
                    <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
                    </svg>
                  </a>

                  {/* Google Scholar */}
                  <a
                    href={PROFILE.scholar}
                    target="_blank"
                    rel="noreferrer"
                    title="Google Scholar"
                    aria-label="Google Scholar"
                    className="transition-colors hover:text-blue-600 dark:hover:text-blue-400"
                  >
                    <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 24a7 7 0 1 1 0-14 7 7 0 0 1 0 14zm0-24L0 9.5l4.838 3.94A8 8 0 0 1 12 9a8 8 0 0 1 7.162 4.44L24 9.5z" />
                    </svg>
                  </a>

                  {/* GitHub */}
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    title="GitHub"
                    aria-label="GitHub"
                    className="transition-colors hover:text-blue-600 dark:hover:text-blue-400"
                  >
                    <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                    </svg>
                  </a>

                  {/* LinkedIn */}
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    title="LinkedIn"
                    aria-label="LinkedIn"
                    className="transition-colors hover:text-blue-600 dark:hover:text-blue-400"
                  >
                    <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                    </svg>
                  </a>

                  {/* CV */}
                  <button
                    type="button"
                    onClick={openCv}
                    title={UI_TEXT.buttons.cv[lang]}
                    aria-label={UI_TEXT.buttons.cv[lang]}
                    className="font-mono text-sm font-bold tracking-tight transition-colors hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer"
                  >
                    CV
                  </button>
                </div>
              </div>
            </section>

            {/* NEWS */}
            <section id="news" className="border-b border-gray-200 py-10 dark:border-gray-800">
              <h2 className="mb-5 text-2xl font-semibold tracking-tight text-gray-900 dark:text-gray-100">
                {UI_TEXT.sections.news[lang]}
              </h2>
              <table className="w-full border-collapse text-sm sm:text-[0.94rem]">
                <tbody>
                  {NEWS_ITEMS.map((item, idx) => (
                    <tr key={idx} className="align-top">
                      <td className="w-24 py-1.5 pr-4 font-mono text-xs text-gray-500 whitespace-nowrap sm:w-28 dark:text-gray-400">
                        {item.date[lang]}
                      </td>
                      <td className="py-1.5 text-gray-700 dark:text-gray-300">{item.text[lang]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>

            {/* SELECTED PUBLICATIONS */}
            <section
              id="publications"
              className="scroll-mt-16 border-b border-gray-200 py-10 dark:border-gray-800"
            >
              <h2 className="mb-6 text-2xl font-semibold tracking-tight text-gray-900 dark:text-gray-100">
                {UI_TEXT.sections.publications[lang]}
              </h2>
              <div className="space-y-7">
                {PUBLICATIONS.map((pub) => (
                  <article
                    key={pub.id}
                    className="grid grid-cols-1 items-start gap-5 sm:grid-cols-[220px_1fr]"
                  >
                    <div className="flex aspect-[16/10] items-center justify-center overflow-hidden rounded-lg border border-gray-200 bg-white p-2 dark:border-gray-700">
                      <img
                        src={`${base}${pub.thumb}`}
                        alt={pub.thumbAlt}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                    <div>
                      <span className="mb-1.5 inline-block rounded bg-blue-600 px-2 py-0.5 font-mono text-[0.72rem] font-semibold text-white dark:bg-blue-500">
                        {pub.badge[lang]}
                      </span>
                      <h3 className="mb-1 text-base font-semibold leading-snug text-gray-900 dark:text-gray-100">
                        {pub.title}
                      </h3>
                      <p className="mb-0.5 text-sm text-gray-700 dark:text-gray-300">
                        {pub.authors.map((a, idx) => (
                          <span key={a.name}>
                            {idx > 0 && ', '}
                            {a.isMe ? (
                              <strong className="font-semibold text-gray-900 underline underline-offset-3 dark:text-white">
                                {a.name}
                              </strong>
                            ) : (
                              a.name
                            )}
                          </span>
                        ))}
                      </p>
                      <p className="mb-2 text-xs italic text-gray-500 dark:text-gray-400">
                        {pub.venue[lang]}
                      </p>
                      <p className="mb-3 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                        {pub.summary[lang]}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {pub.preprint && (
                          <button
                            type="button"
                            onClick={() => openPreprint(pub.id)}
                            className="rounded border border-blue-200 bg-blue-50 px-2.5 py-1 font-mono text-xs font-medium text-blue-600 hover:bg-blue-100 dark:border-blue-500/30 dark:bg-blue-500/15 dark:text-blue-400 dark:hover:bg-blue-500/25 cursor-pointer"
                          >
                            {UI_TEXT.buttons.preprint[lang]}
                          </button>
                        )}
                        {pub.doi && (
                          <a
                            href={pub.doi}
                            target="_blank"
                            rel="noreferrer"
                            className="rounded border border-gray-300 px-2.5 py-1 font-mono text-xs font-medium text-gray-600 hover:border-blue-500 hover:text-blue-600 dark:border-gray-700 dark:text-gray-300 dark:hover:border-blue-400 dark:hover:text-blue-400"
                          >
                            {UI_TEXT.buttons.doi[lang]}
                          </a>
                        )}
                        {pub.bibtex && (
                          <button
                            type="button"
                            onClick={() => copyBibtex(pub.id, pub.bibtex)}
                            className="inline-flex items-center gap-1 rounded border border-gray-300 px-2.5 py-1 font-mono text-xs font-medium text-gray-600 hover:border-blue-500 hover:text-blue-600 dark:border-gray-700 dark:text-gray-300 dark:hover:border-blue-400 dark:hover:text-blue-400 cursor-pointer"
                          >
                            {copiedId === pub.id ? (
                              <Check className="h-3 w-3" />
                            ) : (
                              <Copy className="h-3 w-3" />
                            )}
                            {copiedId === pub.id
                              ? UI_TEXT.buttons.copied[lang]
                              : UI_TEXT.buttons.bibtex[lang]}
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* SELECTED PROJECTS */}
            <section id="projects" className="scroll-mt-16 pt-10">
              <h2 className="mb-6 text-2xl font-semibold tracking-tight text-gray-900 dark:text-gray-100">
                {UI_TEXT.sections.projects[lang]}
              </h2>
              <div className="space-y-7">
                {PROJECTS.map((proj) => (
                  <article
                    key={proj.id}
                    className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-[#161a22]"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2 px-6 pt-5">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                        {proj.title[lang]}
                      </h3>
                      <span className="font-mono text-xs text-gray-500 dark:text-gray-400">
                        {proj.period[lang]}
                      </span>
                    </div>
                    <p className="px-6 pt-0.5 pb-4 text-sm text-gray-500 dark:text-gray-400">
                      {proj.org[lang]}
                    </p>

                    <div className="grid grid-cols-1 gap-3 px-6 pb-4 sm:grid-cols-2">
                      {proj.figures.map((fig) => (
                        <figure
                          key={fig.src}
                          className="flex flex-col justify-between rounded-lg border border-gray-200 bg-white p-2.5 dark:border-gray-700"
                        >
                          <img
                            src={`${base}${fig.src}`}
                            alt={fig.caption[lang]}
                            className="h-44 w-full object-contain"
                          />
                          <figcaption className="mt-2 text-center text-xs text-gray-500">
                            {fig.caption[lang]}
                          </figcaption>
                        </figure>
                      ))}
                    </div>

                    <div className="px-6 pb-6">
                      <p className="mb-3.5 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                        {proj.description[lang]}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {proj.tech.map((t) => (
                          <span
                            key={t}
                            className="rounded bg-gray-100 px-2 py-0.5 font-mono text-xs text-gray-700 dark:bg-gray-800 dark:text-gray-300"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                      {proj.preprintIds && (
                        <div className="mt-3.5 flex flex-wrap gap-2">
                          {proj.preprintIds.map((p) => (
                            <button
                              key={p.id}
                              type="button"
                              onClick={() => openPreprint(p.id)}
                              className="rounded border border-blue-200 bg-blue-50 px-2.5 py-1 font-mono text-xs font-medium text-blue-600 hover:bg-blue-100 dark:border-blue-500/30 dark:bg-blue-500/15 dark:text-blue-400 cursor-pointer"
                            >
                              {p.label[lang]}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </>
        )}
      </main>

      <footer className="border-t border-gray-200 py-6 text-center text-xs text-gray-500 dark:border-gray-800 dark:text-gray-400">
        {UI_TEXT.footer[lang]}
      </footer>
    </div>
  )
}
