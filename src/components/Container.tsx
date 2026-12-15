import type { ElementType, ReactNode } from 'react';
import { cn } from '../lib/cn';

const SIZES = {
  wide: '',
  medium: 'max-w-300 max-lg:max-w-300',
  small: 'max-w-210 max-lg:max-w-210',
};

/** Overlap: pulled 50px up into the section above (desktop) */
const OVERLAP = {
  wide: '-mt-12.5 px-[25px] max-lg:mt-0 max-lg:px-[25px] max-md:px-[25px]',
  medium: '-mt-12.5 px-[25px] max-lg:mt-0 max-lg:px-[25px] max-md:px-[25px]',
  small: '-mt-12.5 px-[25px] max-lg:mt-0 max-lg:px-10 max-md:px-5 max-sm:px-0',
};

export type ContainerSize = keyof typeof SIZES;

export const containerClass = (size: ContainerSize = 'wide', overlap = false, className?: string) =>
  cn(
    'relative z-2 mx-auto w-full max-w-400 px-12.5 max-lg:max-w-none max-lg:px-5 max-md:px-0',
    SIZES[size],
    overlap && OVERLAP[size],
    className,
  );

type Props = { as?: ElementType; size?: ContainerSize; overlap?: boolean; className?: string; children: ReactNode };

/** Centered content column: wide (1600px), medium (1200px) or small (840px) */
export default function Container({ as: Tag = 'div', size, overlap, className, children }: Props) {
  return <Tag className={containerClass(size, overlap, className)}>{children}</Tag>;
}
