function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mb-8 flex flex-col gap-3">
      {eyebrow ? <span className="eyebrow w-fit">{eyebrow}</span> : null}
      <h2 className="title-lg">{title}</h2>
      {description ? <p className="copy-muted max-w-2xl">{description}</p> : null}
    </div>
  );
}

export default SectionHeading;
