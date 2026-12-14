import React from "react";
import Section, { card } from "../ui/Section";
import { cvFile } from "../../data/profile";

const habits = [
  ["Talk to the people who will use it", "I ask users and clients what they need and explain choices in plain terms."],
  ["Design what can be built", "I sketch in Figma and work out the details in React and Angular."],
  ["Watch, then improve", "I watch people use a screen and change what gets in their way."],
  ["Make it work for everyone", "I build to WCAG 2.1 AA, in more than one language, for phones and large screens."],
];

export default function About() {
  return (
    <Section id="about" title="About me">
      <div className="grid lg:grid-cols-2 gap-10">
        <div className="space-y-4 text-lg leading-relaxed text-gray-700 dark:text-slate-300">
          <p>
            I design and build web systems for public institutions and
            businesses in Rwanda. Most of them are portals, dashboards and
            approval workflows: places where a clear screen saves people real
            time.
          </p>
          <p>
            I work across the interface and the code behind it, and I have also
            supported and trained the staff who use these systems. I hold a BSc
            (Honours) in Software Engineering with Distinction from the
            Adventist University of Central Africa.
          </p>
          <a
            href={cvFile}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-2 px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-base font-medium"
          >
            Open my CV (PDF)
          </a>
        </div>
        <ul className="space-y-4">
          {habits.map(([h, t]) => (
            <li key={h} className={`${card} p-5`}>
              <h3 className="font-semibold mb-1">{h}</h3>
              <p className="text-gray-600 dark:text-slate-300">{t}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
