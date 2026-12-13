import { useState } from 'react'
import { ArrowLeft, Check, Copy, ExternalLink, Printer } from 'lucide-react'
import { type Lang, type Publication, UI_TEXT } from '../data/portfolio'

interface PreprintViewProps {
  paper: Publication
  lang: Lang
  onBack: () => void
}

export function PreprintView({ paper, lang, onBack }: PreprintViewProps) {
  const [copied, setCopied] = useState(false)
  const base = import.meta.env.BASE_URL
  const preprint = paper.preprint

  if (!preprint) return null

  const handleCopy = () => {
    if (!paper.bibtex) return
    navigator.clipboard.writeText(paper.bibtex).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    })
  }

  return (
    <article className="mx-auto max-w-[840px]">
      <button
        type="button"
        onClick={onBack}
        className="no-print mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:underline dark:text-blue-400 cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" />
        {UI_TEXT.buttons.backHome[lang].replace('← ', '')}
      </button>

      <div className="mb-3">
        <span className="inline-block rounded-full border border-blue-200 bg-blue-50 px-3 py-0.5 font-mono text-xs font-semibold text-blue-600 dark:border-blue-500/30 dark:bg-blue-500/15 dark:text-blue-400">
          {preprint.badge[lang]}
        </span>
      </div>

      <h1 className="mb-3 text-2xl font-bold leading-snug tracking-tight text-gray-900 dark:text-gray-100 sm:text-3xl">
        {paper.title}
      </h1>

      <p className="mb-1.5 text-base text-gray-700 dark:text-gray-300">
        {paper.authors.map((a, idx) => (
          <span key={a.name}>
            {idx > 0 && ', '}
            {a.isMe ? (
              <strong className="font-semibold text-gray-900 underline underline-offset-4 dark:text-white">
                {a.name}
              </strong>
            ) : (
              a.name
            )}
          </span>
        ))}
      </p>

      <p className="mb-5 text-sm italic text-gray-500 dark:text-gray-400">{paper.venue[lang]}</p>

      <div className="no-print mb-8 flex flex-wrap gap-2.5">
        {paper.doi && (
          <a
            href={paper.doi}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 font-mono text-xs font-medium text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            {UI_TEXT.buttons.publishedPaper[lang]}
          </a>
        )}
        {paper.bibtex && (
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-gray-50 px-3.5 py-2 font-mono text-xs font-medium text-gray-700 hover:border-blue-500 hover:text-blue-600 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 dark:hover:border-blue-400 dark:hover:text-blue-400 cursor-pointer"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? UI_TEXT.buttons.copied[lang] : UI_TEXT.buttons.bibtex[lang]}
          </button>
        )}
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-gray-50 px-3.5 py-2 font-mono text-xs font-medium text-gray-700 hover:border-blue-500 hover:text-blue-600 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 dark:hover:border-blue-400 dark:hover:text-blue-400 cursor-pointer"
        >
          <Printer className="h-3.5 w-3.5" />
          {UI_TEXT.buttons.printPdf[lang]}
        </button>
      </div>

      {/* Abstract */}
      <section className="mb-9">
        <h2 className="mb-3 border-b border-gray-200 pb-2 text-lg font-semibold text-gray-900 dark:border-gray-800 dark:text-gray-100">
          {UI_TEXT.preprintLabels.abstract[lang]}
        </h2>
        <div className="space-y-3.5 text-[0.96rem] leading-relaxed text-gray-700 dark:text-gray-300">
          {preprint.abstract.map((para, i) => (
            <p key={i}>{para[lang]}</p>
          ))}
        </div>
      </section>

      {/* Figures */}
      <section className="mb-9">
        <h2 className="mb-4 border-b border-gray-200 pb-2 text-lg font-semibold text-gray-900 dark:border-gray-800 dark:text-gray-100">
          {UI_TEXT.preprintLabels.figures[lang]}
        </h2>
        <div className="space-y-6">
          {preprint.figures.map((fig) => (
            <figure
              key={fig.src}
              className="rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-gray-800 dark:bg-gray-900/60"
            >
              {fig.secondarySrc ? (
                <div className="grid grid-cols-1 items-center gap-4 rounded-lg bg-white p-4 sm:grid-cols-[2fr_3fr]">
                  <img
                    src={`${base}${fig.src}`}
                    alt={fig.alt}
                    className="mx-auto max-h-[260px] w-auto max-w-full object-contain"
                  />
                  <img
                    src={`${base}${fig.secondarySrc}`}
                    alt={fig.secondaryAlt ?? fig.alt}
                    className="mx-auto max-h-[380px] w-auto max-w-full object-contain"
                  />
                </div>
              ) : (
                <div className="flex justify-center rounded-lg bg-white p-3">
                  <img
                    src={`${base}${fig.src}`}
                    alt={fig.alt}
                    className="max-h-[420px] w-auto max-w-full object-contain"
                  />
                </div>
              )}
              <figcaption className="mt-3 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                {fig.caption[lang]}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Key Contributions */}
      <section className="mb-9">
        <h2 className="mb-3 border-b border-gray-200 pb-2 text-lg font-semibold text-gray-900 dark:border-gray-800 dark:text-gray-100">
          {UI_TEXT.preprintLabels.contributions[lang]}
        </h2>
        <ul className="list-disc space-y-2.5 pl-5 text-[0.95rem] leading-relaxed text-gray-700 dark:text-gray-300">
          {preprint.contributions.map((c, idx) => (
            <li key={idx}>
              <strong className="font-semibold text-gray-900 dark:text-gray-100">
                {c.title[lang]}:
              </strong>{' '}
              {c.body[lang]}
            </li>
          ))}
        </ul>
      </section>

      {/* BibTeX */}
      {paper.bibtex && (
        <section>
          <h2 className="mb-3 border-b border-gray-200 pb-2 text-lg font-semibold text-gray-900 dark:border-gray-800 dark:text-gray-100">
            {UI_TEXT.preprintLabels.bibtex[lang]}
          </h2>
          <pre className="overflow-x-auto rounded-xl bg-slate-900 p-4 font-mono text-xs leading-relaxed text-slate-200">
            {paper.bibtex}
          </pre>
        </section>
      )}
    </article>
  )
}
