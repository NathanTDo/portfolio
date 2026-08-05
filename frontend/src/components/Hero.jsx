import { profile } from "../data";
import headshot from "../assets/headshot.png";

const Hero = () => {
  const { name, role, availability, about, links } = profile;

  return (
    <section id="about" className="pt-20 pb-16 sm:pt-28 sm:pb-20">
      <div className="mb-6 h-36 w-36 overflow-hidden rounded-full border-2 border-border-subtle shadow-lg sm:h-44 sm:w-44">
        <img
          src={headshot}
          alt={`${name} headshot`}
          className="h-full w-full scale-[1.7] object-cover object-[50%_28%]"
        />
      </div>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        {availability.map((item) => (
          <span
            key={item}
            className="rounded-full border border-border-subtle bg-surface px-3 py-1 text-xs font-medium text-muted"
          >
            {item}
          </span>
        ))}
      </div>

      <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-6xl">
        {name}
      </h1>
      <p className="mt-3 text-xl text-accent sm:text-2xl">{role}</p>

      <div className="mt-8 max-w-2xl space-y-4 text-base leading-relaxed text-gray-300 sm:text-lg">
        {about.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap gap-4">
        {links.github && (
          <a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-ink transition-opacity hover:opacity-90"
          >
            GitHub
          </a>
        )}
        {links.resume && (
          <a
            href={links.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-border-subtle bg-surface px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-accent"
          >
            Resume
          </a>
        )}
        {links.email && (
          <a
            href={`mailto:${links.email}`}
            className="rounded-lg border border-border-subtle bg-surface px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-accent"
          >
            Email me
          </a>
        )}
      </div>
    </section>
  );
};

export default Hero;
