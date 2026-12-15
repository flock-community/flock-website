import type { ReactNode } from 'react';
import Icon from './Icon';
import platformIcons from '../data/platformIcons.json';
import { cn } from '../lib/cn';

export type Platform = keyof typeof platformIcons;
export type ButtonVariant = keyof typeof VARIANTS;

const VARIANTS = {
  cyan: 'bg-cyan hover:bg-green',
  green: 'bg-green hover:bg-cyan hover:-translate-y-[5px]',
  yellow: 'bg-yellow hover:bg-green',
};

/** Classes of the standard (skewed) button. It has no outer margin: place it with
    `className` (e.g. 'mt-10 self-start'). Buttons in cards use 'min-h-[45px] self-auto'. */
export const buttonClass = (variant: ButtonVariant = 'cyan', className?: string) =>
  cn(
    'relative flex max-w-full items-center justify-center self-center overflow-hidden px-[21px] pt-2.5 pb-[11px] text-center text-[15px]/[16px] tracking-[.6px] text-black uppercase no-underline -skew-x-9 transition-[translate,background-color] duration-200 hover:-translate-y-0.5 max-sm:mx-10 max-sm:px-2.5',
    VARIANTS[variant],
    className,
  );

type Props = {
  href: string;
  label: string;
  variant?: ButtonVariant;
  /** placement: margins, alignment */
  className?: string;
  /** background colour (cases have their own colour); replaces the variant's */
  color?: string;
  external?: boolean;
  /** small platform logos (LinkedIn, Medium, Meetup) after the label */
  platforms?: Platform[];
  /** show the small arrow icon */
  arrow?: boolean;
  /** extra content after the label (e.g. a YouTube logo) */
  children?: ReactNode;
};

/** The site's standard button link */
export default function Button({
  href,
  label,
  variant,
  className,
  color,
  external,
  platforms = [],
  arrow,
  children,
}: Props) {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      style={color ? { backgroundColor: color } : undefined}
      className={buttonClass(variant, className)}
    >
      <ButtonContent label={label}>
        {platforms.map((p) => (
          <img key={p} src={platformIcons[p]} loading="lazy" alt="" className="relative -bottom-0.5 ml-10 w-[23px]" />
        ))}
        {children}
        {arrow && <Icon name="arrow-small" className="relative bottom-2 left-0.5 w-[11px] flex-none max-lg:w-2" />}
      </ButtonContent>
    </a>
  );
}

/** The inside of a button: an icon, the label, then other icons */
export function ButtonContent({ label, icon, children }: { label: string; icon?: ReactNode; children?: ReactNode }) {
  return (
    <div className="flex size-full items-center justify-center">
      {icon}
      <div className="max-sm:whitespace-nowrap">{label}</div>
      {children}
    </div>
  );
}

export const YOUTUBE_ICON = '/assets/images/62cfcd5261dae945f48c4aea_youtube-icon%201.svg';
