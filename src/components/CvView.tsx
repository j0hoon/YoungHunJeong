import { MapPin, Printer } from 'lucide-react'
import {
  CV_AWARDS,
  CV_EDUCATION,
  CV_INTERESTS,
  CV_SKILLS,
  CV_WORK,
  type Lang,
  PROFILE,
  PUBLICATIONS,
  UI_TEXT,
} from '../data/portfolio'

interface CvViewProps {
  lang: Lang
  onOpenPreprint: (paperId: string) => void
}

export function CvView({ lang, onOpenPreprint }: CvViewProps) {
  const s = UI_TEXT.cv.sections
  const b = UI_TEXT.cv.basicsLabels

  const tocItems = [
    { id: 'cv-basics', label: s.basics[lang] },
    { id: 'cv-work', label: s.work[lang] },
    { id: 'cv-education', label: s.education[lang] },
    { id: 'cv-publications', label: s.publications[lang] },
    { id: 'cv-awards', label: s.awards[lang] },
    { id: 'cv-skills', label: s.skills[lang] },
    { id: 'cv-interests', label: s.interests[lang] },
  ]

  return (
    <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-[190px_1fr]">
      {/* Sticky Left TOC (al-folio / moonseokha.github.io/cv style) */}
      <aside className="no-print border-b border-gray-200 pb-4 dark:border-gray-800 md:sticky md:top-20 md:border-r md:border-b-0 md:pr-4 md:pb-0">
        <div className="mb-2.5 text-[0.72rem] font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">
          {UI_TEXT.cv.tocTitle[lang]}
        </div>
        <ul className="flex flex-wrap gap-1 md:flex-col">
          {tocItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="block rounded-md px-2.5 py-1.5 text-sm text-gray-600 transition-colors hover:bg-blue-50 hover:text-blue-600 dark:text-gray-300 dark:hover:bg-blue-500/15 dark:hover:text-blue-400"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </aside>

      {/* Main CV Cards */}
      <div>
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3 border-b border-gray-200 pb-4 dark:border-gray-800">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
              {UI_TEXT.cv.title[lang]}
            </h1>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              {UI_TEXT.cv.subtitle[lang]}
            </p>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="no-print inline-flex items-center gap-1.5 rounded-md border border-blue-200 bg-blue-50 px-3 py-1.5 font-mono text-xs font-medium text-blue-600 hover:bg-blue-100 dark:border-blue-500/30 dark:bg-blue-500/15 dark:text-blue-400 dark:hover:bg-blue-500/25 cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5" />
            {UI_TEXT.buttons.printPdf[lang]}
          </button>
        </div>

        {/* Basics */}
        <section
          id="cv-basics"
          className="mb-5 scroll-mt-20 rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-[#161a22]"
        >
          <h2 className="mb-4 border-b border-gray-200 pb-2.5 text-lg font-semibold text-gray-900 dark:border-gray-800 dark:text-gray-100">
            {s.basics[lang]}
          </h2>
          <table className="w-full border-collapse text-sm">
            <tbody>
              <tr className="align-top">
                <td className="w-32 py-1.5 font-semibold text-gray-500 dark:text-gray-400">
                  {b.name[lang]}
                </td>
                <td className="py-1.5 text-gray-800 dark:text-gray-200">
                  {lang === 'en' ? 'Younghun Jeong (정영훈)' : '정영훈 (Younghun Jeong)'}
                </td>
              </tr>
              <tr className="align-top">
                <td className="py-1.5 font-semibold text-gray-500 dark:text-gray-400">
                  {b.position[lang]}
                </td>
                <td className="py-1.5 text-gray-800 dark:text-gray-200">{PROFILE.position[lang]}</td>
              </tr>
              <tr className="align-top">
                <td className="py-1.5 font-semibold text-gray-500 dark:text-gray-400">
                  {b.email[lang]}
                </td>
                <td className="py-1.5">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-blue-600 hover:underline dark:text-blue-400"
                  >
                    {PROFILE.email}
                  </a>
                </td>
              </tr>
              <tr className="align-top">
                <td className="py-1.5 font-semibold text-gray-500 dark:text-gray-400">
                  {b.github[lang]}
                </td>
                <td className="py-1.5">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-600 hover:underline dark:text-blue-400"
                  >
                    github.com/j0hoon
                  </a>
                </td>
              </tr>
              <tr className="align-top">
                <td className="py-1.5 font-semibold text-gray-500 dark:text-gray-400">
                  {b.scholar[lang]}
                </td>
                <td className="py-1.5">
                  <a
                    href={PROFILE.scholar}
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-600 hover:underline dark:text-blue-400"
                  >
                    scholar.google.com/citations?user=I_vg45UAAAAJ
                  </a>
                </td>
              </tr>
              <tr className="align-top">
                <td className="py-1.5 font-semibold text-gray-500 dark:text-gray-400">
                  {b.linkedin[lang]}
                </td>
                <td className="py-1.5">
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-600 hover:underline dark:text-blue-400"
                  >
                    linkedin.com/in/younghun-jeong-61463b373
                  </a>
                </td>
              </tr>
              <tr className="align-top">
                <td className="py-1.5 font-semibold text-gray-500 dark:text-gray-400">
                  {b.location[lang]}
                </td>
                <td className="py-1.5 text-gray-800 dark:text-gray-200">{PROFILE.location[lang]}</td>
              </tr>
              <tr className="align-top">
                <td className="py-1.5 font-semibold text-gray-500 dark:text-gray-400">
                  {b.languages[lang]}
                </td>
                <td className="py-1.5 text-gray-800 dark:text-gray-200">{PROFILE.languages[lang]}</td>
              </tr>
            </tbody>
          </table>
        </section>

        {/* Work Experience */}
        <section
          id="cv-work"
          className="mb-5 scroll-mt-20 rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-[#161a22]"
        >
          <h2 className="mb-4 border-b border-gray-200 pb-2.5 text-lg font-semibold text-gray-900 dark:border-gray-800 dark:text-gray-100">
            {s.work[lang]}
          </h2>
          <div className="space-y-5">
            {CV_WORK.map((entry, idx) => (
              <div
                key={idx}
                className="grid grid-cols-1 gap-3 sm:grid-cols-[140px_1fr]"
              >
                <span className="h-fit rounded-md bg-blue-600 px-2.5 py-1 text-center font-mono text-xs font-semibold text-white dark:bg-blue-500">
                  {entry.period[lang]}
                </span>
                <div>
                  <div className="font-semibold text-gray-900 dark:text-gray-100">
                    {entry.title[lang]}
                  </div>
                  <div className="mb-2 text-sm text-gray-500 dark:text-gray-400">
                    {entry.org[lang]}
                  </div>
                  {entry.bullets && (
                    <ul className="list-disc space-y-1.5 pl-4 text-sm text-gray-700 dark:text-gray-300">
                      {entry.bullets.map((bullet, i) => (
                        <li key={i}>{bullet[lang]}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section
          id="cv-education"
          className="mb-5 scroll-mt-20 rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-[#161a22]"
        >
          <h2 className="mb-4 border-b border-gray-200 pb-2.5 text-lg font-semibold text-gray-900 dark:border-gray-800 dark:text-gray-100">
            {s.education[lang]}
          </h2>
          <div className="divide-y divide-dashed divide-gray-200 dark:divide-gray-800">
            {CV_EDUCATION.map((entry, idx) => (
              <div
                key={idx}
                className="grid grid-cols-1 gap-3 py-4 first:pt-0 last:pb-0 sm:grid-cols-[145px_1fr]"
              >
                <div className="flex flex-col items-start gap-1.5">
                  <span className="inline-block w-full rounded-md bg-blue-600 px-2.5 py-1 text-center font-mono text-xs font-semibold text-white dark:bg-blue-500">
                    {entry.period[lang]}
                  </span>
                  {entry.location && (
                    <span className="inline-flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                      <MapPin className="h-3 w-3 shrink-0 text-blue-600 dark:text-blue-400" />
                      {entry.location[lang]}
                    </span>
                  )}
                </div>
                <div>
                  <div className="font-semibold text-blue-600 dark:text-blue-400">
                    {entry.title[lang]}
                  </div>
                  <div className="mt-0.5 text-sm font-medium text-gray-800 dark:text-gray-200">
                    {entry.org[lang]}
                  </div>
                  {entry.majorLines && (
                    <div className="mt-1 space-y-0.5 text-sm italic text-gray-600 dark:text-gray-400">
                      {entry.majorLines.map((line, i) => (
                        <div key={i}>{line[lang]}</div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Publications */}
        <section
          id="cv-publications"
          className="mb-5 scroll-mt-20 rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-[#161a22]"
        >
          <h2 className="mb-4 border-b border-gray-200 pb-2.5 text-lg font-semibold text-gray-900 dark:border-gray-800 dark:text-gray-100">
            {s.publications[lang]}
          </h2>
          <div className="divide-y divide-dashed divide-gray-200 dark:divide-gray-800">
            {PUBLICATIONS.filter((p) => p.doi).map((pub) => (
              <div
                key={pub.id}
                className="grid grid-cols-1 gap-3 py-4 first:pt-0 last:pb-0 sm:grid-cols-[140px_1fr]"
              >
                <span className="h-fit rounded-md bg-blue-600 px-2.5 py-1 text-center font-mono text-xs font-semibold text-white dark:bg-blue-500">
                  {pub.badge[lang]}
                </span>
                <div>
                  <div className="font-semibold leading-snug text-gray-900 dark:text-gray-100">
                    {pub.title}
                  </div>
                  <div className="mt-1 mb-2 text-sm text-gray-500 dark:text-gray-400">
                    {pub.authors.map((a, idx) => (
                      <span key={a.name}>
                        {idx > 0 && ', '}
                        {a.isMe ? (
                          <strong className="font-semibold text-gray-900 dark:text-gray-100">
                            {a.name}
                          </strong>
                        ) : (
                          a.name
                        )}
                      </span>
                    ))}{' '}
                    · <span className="italic">{pub.venue[lang]}</span>
                  </div>
                  <div className="no-print flex flex-wrap gap-2">
                    {pub.preprint && (
                      <button
                        type="button"
                        onClick={() => onOpenPreprint(pub.id)}
                        className="rounded border border-blue-200 bg-blue-50 px-2.5 py-1 font-mono text-xs font-medium text-blue-600 hover:bg-blue-100 dark:border-blue-500/30 dark:bg-blue-500/15 dark:text-blue-400 cursor-pointer"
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
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Awards */}
        <section
          id="cv-awards"
          className="mb-5 scroll-mt-20 rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-[#161a22]"
        >
          <h2 className="mb-4 border-b border-gray-200 pb-2.5 text-lg font-semibold text-gray-900 dark:border-gray-800 dark:text-gray-100">
            {s.awards[lang]}
          </h2>
          <div className="divide-y divide-dashed divide-gray-200 dark:divide-gray-800">
            {CV_AWARDS.map((award, idx) => (
              <div
                key={idx}
                className="grid grid-cols-1 gap-3 py-3.5 first:pt-0 last:pb-0 sm:grid-cols-[140px_1fr]"
              >
                <span className="h-fit rounded-md bg-blue-600 px-2.5 py-1 text-center font-mono text-xs font-semibold text-white dark:bg-blue-500">
                  {award.period[lang]}
                </span>
                <div>
                  <div className="font-semibold text-gray-900 dark:text-gray-100">
                    {award.title[lang]}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">{award.org[lang]}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section
          id="cv-skills"
          className="mb-5 scroll-mt-20 rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-[#161a22]"
        >
          <h2 className="mb-4 border-b border-gray-200 pb-2.5 text-lg font-semibold text-gray-900 dark:border-gray-800 dark:text-gray-100">
            {s.skills[lang]}
          </h2>
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {CV_SKILLS.map((group) => (
              <div
                key={group.category.en}
                className="rounded-lg border border-gray-200 bg-gray-50 p-3.5 dark:border-gray-800 dark:bg-gray-900/50"
              >
                <h3 className="mb-2 text-xs font-semibold tracking-wider text-blue-600 uppercase dark:text-blue-400">
                  {group.category[lang]}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded bg-white px-2 py-0.5 font-mono text-xs text-gray-700 ring-1 ring-gray-200 dark:bg-gray-800 dark:text-gray-200 dark:ring-gray-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Interests */}
        <section
          id="cv-interests"
          className="scroll-mt-20 rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-[#161a22]"
        >
          <h2 className="mb-4 border-b border-gray-200 pb-2.5 text-lg font-semibold text-gray-900 dark:border-gray-800 dark:text-gray-100">
            {s.interests[lang]}
          </h2>
          <div className="flex flex-wrap gap-2">
            {CV_INTERESTS.map((interest) => (
              <span
                key={interest.en}
                className="rounded-md bg-gray-100 px-3 py-1 text-sm text-gray-700 dark:bg-gray-800 dark:text-gray-200"
              >
                {interest[lang]}
              </span>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
