import { twMerge } from 'tailwind-merge';

/** Joins class names; later Tailwind classes override earlier ones for the same property
    (cn('mt-10 bg-cyan', 'mt-0') → 'bg-cyan mt-0'). */
export const cn = (...classes: (string | false | null | undefined)[]) => twMerge(classes.filter(Boolean).join(' '));
