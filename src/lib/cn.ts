import { extendTailwindMerge } from 'tailwind-merge';

// project utilities (src/styles/tailwind.css) that tailwind-merge can't infer
const twMerge = extendTailwindMerge({
  extend: { classGroups: { 'font-size': ['text-body'], 'bg-image': ['bg-pattern'] } },
});

/** Joins class names; later Tailwind classes override earlier ones for the same property
    (cn('mt-10 bg-cyan', 'mt-0') → 'bg-cyan mt-0'). */
export const cn = (...classes: (string | false | null | undefined)[]) => twMerge(classes.filter(Boolean).join(' '));
