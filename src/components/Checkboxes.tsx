import Container from './Container';

/** Row of checkmarked claims */
export default function Checkboxes({ checks }: { checks: string[] }) {
  return (
    <Container size="small">
      <div className="mt-[27px] mb-[125px] flex items-center pt-[59px] max-lg:mt-0 max-lg:mb-20 max-lg:pt-0 max-md:mb-10 max-md:flex-col max-md:items-start max-sm:mb-12.5">
        {checks.map((check) => (
          <div
            key={check}
            className="mx-2 mt-5 flex items-start max-lg:pr-[5px] max-md:items-center max-md:justify-start"
            data-reveal=""
          >
            <img
              src="/assets/images/60e40e9c242bc41f4dd84f9c_Checkmark.svg"
              loading="lazy"
              alt=""
              className="mt-[13px] mr-3 max-md:mt-0 max-sm:size-6"
            />
            <div className="my-2.5 font-display text-[18px]/6 tracking-[.6px] text-fg uppercase max-sm:my-0 max-sm:text-[15px]">
              {check}
            </div>
          </div>
        ))}
      </div>
    </Container>
  );
}
