const Section = ({ id, title, children, className = "" }) => {
  return (
    <section id={id} className={`py-16 sm:py-20 ${className}`}>
      {title && (
        <h2 className="mb-8 text-lg font-semibold uppercase tracking-widest text-accent">
          {title}
        </h2>
      )}
      {children}
    </section>
  );
};

export default Section;
