import {
  sectionLeadClass,
  sectionTitleClass,
} from "@/lib/sectionIntro";

type SectionHeadingProps = {
  title: string;
  titleId?: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  title,
  titleId,
  description,
  align = "left",
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "";

  return (
    <header className={`max-w-xl space-y-0 ${alignClass}`}>
      <h2 id={titleId} className={sectionTitleClass}>
        {title}
      </h2>
      {description ? <p className={sectionLeadClass}>{description}</p> : null}
    </header>
  );
}
