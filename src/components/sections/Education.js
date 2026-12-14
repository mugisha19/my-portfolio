import React from "react";
import Section from "../ui/Section";
import { certificates } from "../../data/profile";

const muted = "text-gray-600 dark:text-slate-300";

export default function Education() {
  return (
    <Section id="education" title="Education and certificates">
      <div className="grid md:grid-cols-2 gap-12 mt-8">
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-semibold">BSc (Honours) Software Engineering, Distinction</h3>
            <p className={muted}>Adventist University of Central Africa (AUCA), Kigali</p>
            <p className={muted}>Sep 2023 – Nov 2026</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold">High School Diploma in Software Development</h3>
            <p className={muted}>Saint Joseph (ESSJT), Rwanda</p>
            <p className={muted}>2018 – 2021</p>
          </div>
        </div>
        <ul className="space-y-4">
          {certificates.map((c) => (
            <li key={c.name}>
              <h3 className="font-semibold">{c.name}</h3>
              <p className={muted}>{c.by}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
