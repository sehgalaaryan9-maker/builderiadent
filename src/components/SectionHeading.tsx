interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
  titleId?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  theme = 'light',
  titleId,
}: SectionHeadingProps) {
  const isCentered = align === 'center';
  const isDark = theme === 'dark';

  return (
    <div className={isCentered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <p
        className={`text-xs font-semibold uppercase tracking-[0.2em] ${
          isDark ? 'text-[#C5AE87]' : 'text-[#6C8070]'
        }`}
      >
        {eyebrow}
      </p>
      <h2
        id={titleId}
        className={`mt-3 font-serif text-3xl font-medium leading-[1.15] sm:text-4xl lg:text-[2.75rem] ${
          isDark ? 'text-[#FAF8F4]' : 'text-[#1A3429]'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-[1.0625rem] ${
            isDark ? 'text-[#E7ECE7]/85' : 'text-[#4C5650]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
