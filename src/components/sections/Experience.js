import React from "react";
import Section from "../ui/Section";
import { jobs } from "../../data/profile";

export default function Experience() {
  return (
    <Section id="experiences" title="Experience">
      <ol className="border-l-2 border-blue-600 dark:border-blue-500 ml-1 mt-8 space-y-10">
        {jobs.map((j) => (
          <li key={j.company} className="pl-6">
            <p className="text-sm text-gray-600 dark:text-slate-400">{j.dates}</p>
            <h3 className="text-xl font-semibold">{j.title}</h3>
            <p className="text-blue-700 dark:text-blue-300 font-medium mb-2">{j.company}</p>
            <ul className="list-disc pl-5 space-y-1 text-gray-700 dark:text-slate-300 max-w-3xl">
              {j.points.map((x) => <li key={x}>{x}</li>)}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
