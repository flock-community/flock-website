import type { ReactNode } from 'react';

/** Closing block of a page: a title, a line of text and a button (`children`) */
export default function CallToAction({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <div className="mx-auto -mt-10 mb-12.5 flex max-w-100 flex-col items-center text-center max-sm:mt-0">
      <h3 className="mt-5" data-reveal="">
        {title}
      </h3>
      <p className="my-0 max-w-125 text-[15px]" data-reveal="">
        <br />
        {text}
      </p>
      <div className="mt-10">{children}</div>
    </div>
  );
}
