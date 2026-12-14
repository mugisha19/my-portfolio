import React from "react";
import Section, { Tags } from "../ui/Section";
import { skillGroups } from "../../data/profile";

export default function Skills() {
  return (
    <Section id="skills" tint title="Skills">
      <dl className="mt-8 divide-y divide-gray-300 dark:divide-slate-700">
        {skillGroups.map((g) => (
          <div key={g.title} className="py-5 grid md:grid-cols-4 gap-3">
            <dt className="font-semibold">{g.title}</dt>
            <dd className="md:col-span-3"><Tags items={g.items} /></dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
