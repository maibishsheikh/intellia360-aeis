import Reveal from './Reveal';

type Props = {
  eyebrow: string;
  title: string;
  description?: React.ReactNode;
  align?: 'left' | 'center';
  tone?: 'light' | 'dark';
  id?: string;
  index?: string;
  className?: string;
};

/**
 * Homepage-only heading. The shared SectionHeading is left untouched so the
 * lesson routes keep rendering exactly as they did.
 */
export default function SectionHeadingHome({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'light',
  id,
  index,
  className = '',
}: Props) {
  const centered = align === 'center';
  const dark = tone === 'dark';

  return (
    <Reveal className={`${centered ? 'mx-auto max-w-3xl text-center' : ''} ${className}`}>
      <div className={`flex items-center gap-4 ${centered ? 'justify-center' : ''}`}>
        <span className={`eyebrow-x ${dark ? 'text-lavender' : 'text-royal'}`}>
          <span aria-hidden className={`h-px w-7 ${dark ? 'bg-lavender/70' : 'bg-royal/60'}`} />
          {eyebrow}
        </span>
      </div>
      <h2 id={id} className={`h2 mt-5 text-balance ${dark ? 'text-white' : 'text-ink'}`}>
        {title}
      </h2>
      {description && (
        <div className={`body-lg mt-6 ${dark ? 'text-white/70' : 'text-muted'}`}>{description}</div>
      )}
    </Reveal>
  );
}
