import navigation from '../data/navigation.json';

const LOGO =
  '<img src="/assets/images/60e1f22ee2f4771c5ab683c4_Logo.svg" loading="eager" alt="Flock" class="w-full max-sm:mt-1.5">';
const BAR = '/assets/images/60e1f6729d6c023faa8ebe17_Rectangle%2098.svg';

const current = (url: string, path: string) => (url === path ? 'page' : undefined);

/** Top navigation; `path` is the clean URL of the current page ("/", "/contact", …).
    nav.js sets .is-open / .is-visible on [data-nav] (the nav-open: / nav-visible: variants). */
export default function Nav({ path }: { path: string }) {
  return (
    <header className="fixed inset-x-0 top-0 z-20000 transition-opacity duration-100 popup-open:pointer-events-none popup-open:opacity-0 max-lg:bg-[linear-gradient(#000,#0000_90%)]">
      <div
        className="relative z-1000 flex items-start justify-between px-8 pt-8 pb-2.5 max-sm:pt-2 max-sm:pr-3.5 max-sm:pl-3.75"
        data-nav=""
      >
        {/* written as HTML: React would add a <link rel="preload"> for this eager image */}
        <a
          href="/"
          className="relative mt-2.5 w-[170px] no-underline transition-transform duration-200 hover:scale-98 aria-[current=page]:mt-0 max-lg:w-[130px] max-md:pl-2.5"
          aria-current={current('/', path)}
          dangerouslySetInnerHTML={{ __html: LOGO }}
        />
        <nav
          id="nav-menu"
          className="absolute inset-0 z-1 hidden h-screen w-screen translate-x-full overflow-hidden transition-transform duration-400 ease-[ease] nav-open:block nav-visible:translate-x-0"
        >
          <div className="absolute inset-y-0 right-0 w-2/5 bg-cyan bg-[url(/assets/images/60e2bb2a0bb6ad3a9295aff1_Pattern.svg)] bg-contain bg-top-left px-[5vw] pt-[8vh] max-lg:w-[70%] max-md:w-full max-sm:px-0">
            {navigation.main.map((item) => (
              <a
                key={item.title}
                href={item.url}
                className="block p-5 font-display text-[60px]/[40px] text-[#0db3aa] uppercase no-underline transition-colors duration-200 hover:text-black aria-[current=page]:text-black max-md:text-[40px]/[20px] max-sm:text-[35px]/[15px]"
                aria-current={current(item.url, path)}
              >
                {item.title}
                {'badge' in item && (
                  <span className="ml-3 inline-block -skew-x-9 bg-black px-2 py-1 align-top font-body text-[13px]/[16px] font-bold tracking-[1px] text-yellow">
                    {item.badge}
                  </span>
                )}
              </a>
            ))}
          </div>
          <div
            className="h-full w-3/5 bg-black/80 opacity-0 transition-opacity duration-300 ease-out-cubic nav-visible:opacity-100 nav-visible:duration-600 max-md:hidden"
            data-nav-close=""
          />
        </nav>
        <div
          className="relative z-1000 flex size-14 cursor-pointer items-center justify-center rounded-full bg-cyan transition-colors duration-300 select-none nav-visible:bg-black max-sm:size-10"
          role="button"
          tabIndex={0}
          aria-label="menu"
          aria-controls="nav-menu"
          aria-expanded="false"
          data-nav-toggle=""
        >
          <img
            src="/assets/images/60e2bc9ce3e9657c8827c2cd_menu-kruis.svg"
            loading="lazy"
            alt=""
            className="absolute w-6 -rotate-45 opacity-0 transition-[opacity,rotate] duration-500 nav-visible:rotate-0 nav-visible:opacity-100 nav-visible:duration-[300ms,600ms] nav-visible:ease-[ease-out,var(--ease-back)]"
          />
          <div className="absolute flex flex-col items-center transition-[rotate] duration-500 ease-back nav-visible:rotate-45 nav-visible:ease-out max-sm:w-[22px]">
            {[1, 2, 3].map((i) => (
              <img
                key={i}
                src={BAR}
                loading="lazy"
                alt=""
                className="my-[3px] w-8 transition-opacity duration-500 nav-visible:opacity-0 nav-visible:duration-300 max-sm:my-0.5 max-sm:w-7"
              />
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
