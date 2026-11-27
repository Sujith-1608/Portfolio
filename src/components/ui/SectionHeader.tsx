interface SectionHeaderProps {
  label: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeader({
  label,
  title,
  description,
  align = 'left',
}: SectionHeaderProps) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`mb-12 md:mb-16 max-w-2xl ${alignment}`}>
      <p className="text-xs font-medium tracking-[0.2em] uppercase text-accent mb-4">
        {label}
      </p>
      <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-text leading-[1.1] mb-4">
        {title}
      </h2>
      {description && (
        <p className="text-base md:text-lg text-text-secondary leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
