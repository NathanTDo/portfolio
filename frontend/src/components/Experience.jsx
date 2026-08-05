import { experience } from "../data";
import Section from "./Section";

const Experience = () => {
  return (
    <Section id="experience" title="Experience">
      <div className="space-y-8">
        {experience.map((job, i) => (
          <div
            key={i}
            className="border-l-2 border-border-subtle pl-6 sm:pl-8"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <h3 className="text-lg font-semibold text-white">
                {job.title}
                {job.company && (
                  <span className="text-accent"> · {job.company}</span>
                )}
              </h3>
              <span className="text-sm text-muted">{job.period}</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-gray-300">
              {job.description}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Experience;
