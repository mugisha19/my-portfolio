import React from "react";
import Section, { card, Tags } from "../ui/Section";
import { caseStudies, otherProjects } from "../../data/profile";

const link = "font-medium text-blue-700 dark:text-blue-300 underline underline-offset-4";

function CaseStudy({ p }) {
  const [main, ...rest] = p.images;
  return (
    <article className={`${card} p-6 md:p-10`} aria-labelledby={`${p.id}-title`}>
      <p className="text-sm text-gray-600 dark:text-slate-400 mb-1">{p.kind}</p>
      <h3 id={`${p.id}-title`} className="text-2xl font-bold mb-3">{p.title}</h3>
      <p className="text-lg text-gray-700 dark:text-slate-300 max-w-3xl mb-6">{p.summary}</p>

      {main && (
        <figure className="mb-6">
          <img src={main.src} alt={main.alt} loading="lazy" className="w-full rounded-xl border border-gray-200 dark:border-slate-700" />
          <figcaption className="mt-2 text-sm text-gray-600 dark:text-slate-400">{main.caption}</figcaption>
        </figure>
      )}

      <div className="grid md:grid-cols-2 gap-8 leading-relaxed">
        <div className="space-y-5">
          <div>
            <h4 className="font-semibold mb-1">My role</h4>
            <p className="text-gray-700 dark:text-slate-300">{p.role}</p>
          </div>
          <div>
            <h4 className="font-semibold mb-1">The problem</h4>
            <p className="text-gray-700 dark:text-slate-300">{p.challenge}</p>
          </div>
          <div>
            <h4 className="font-semibold mb-1">Outcome</h4>
            <p className="text-gray-700 dark:text-slate-300">{p.result}</p>
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Interface decisions</h4>
          <ul className="list-disc pl-5 space-y-2 text-gray-700 dark:text-slate-300">
            {p.decisions.map((d) => <li key={d}>{d}</li>)}
          </ul>
        </div>
      </div>

      {rest.length > 0 && (
        <div className="grid md:grid-cols-2 gap-6 mt-8">
          {rest.map((im) => (
            <figure key={im.src}>
              <img src={im.src} alt={im.alt} loading="lazy" className="w-full rounded-xl border border-gray-200 dark:border-slate-700" />
              <figcaption className="mt-2 text-sm text-gray-600 dark:text-slate-400">{im.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}

      <div className="mt-8 space-y-4">
        {p.stack.length > 0 && <Tags items={p.stack} />}
        {p.note && <p className="text-sm text-gray-600 dark:text-slate-400">{p.note}</p>}
        {p.liveUrl && (
          <a className={link} href={p.liveUrl} target="_blank" rel="noopener noreferrer">
            Visit {p.liveUrl.replace("https://", "")}
          </a>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <Section id="projects" tint title="Selected work" intro="Three systems: the problem behind each one, and how the interface answers it.">
      <div className="space-y-10">
        {caseStudies.map((p) => <CaseStudy key={p.id} p={p} />)}
      </div>
      <h3 className="text-2xl font-bold mt-16 mb-6">Other projects</h3>
      <div className="grid md:grid-cols-2 gap-6">
        {otherProjects.map((p) => (
          <article key={p.title} className={`${card} p-6 space-y-4`}>
            <h4 className="text-lg font-semibold">{p.title}</h4>
            <p className="text-gray-700 dark:text-slate-300">{p.text}</p>
            <Tags items={p.stack} />
            {p.codeUrl && (
              <a className={`${link} inline-block`} href={p.codeUrl} target="_blank" rel="noopener noreferrer">
                View the code
              </a>
            )}
          </article>
        ))}
      </div>
    </Section>
  );
}
