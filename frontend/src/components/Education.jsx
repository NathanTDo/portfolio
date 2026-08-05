import { education } from "../data";
import Section from "./Section";

const Education = () => {
  return (
    <Section id="education" title="Education">
      <div className="space-y-8">
        {education.map((entry, i) => (
          <div
            key={i}
            className="border-l-2 border-border-subtle pl-6 sm:pl-8"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <h3 className="text-lg font-semibold text-white">
                {entry.degree}
                {entry.school && (
                  <span className="text-accent"> · {entry.school}</span>
                )}
              </h3>
              <span className="text-sm text-muted">{entry.period}</span>
            </div>
            {entry.description && (
              <p className="mt-2 text-sm leading-relaxed text-gray-300">
                {entry.description}
              </p>
            )}
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Education;
