import HeroVideo from '../components/HeroVideo';

const CONTENT = `<img src="/assets/images/page-not-found.211a85e40c.svg" alt="" class="mx-auto w-[110px] brightness-[2000%]"><h1 class="mt-5 mb-2.5 font-display text-[3vw]/none font-normal tracking-normal text-white uppercase max-lg:text-[6vw] max-sm:text-center max-sm:text-[32px]">Page Not Found</h1><div class="text-cyan">The page you are looking for doesn't exist or has been moved</div>`;

export default function NotFoundPage() {
  return (
    <div className="flex max-h-full w-screen max-w-full items-center justify-center py-50">
      {/* written as HTML: React would add a <link rel="preload"> for the (non-lazy) image */}
      <div
        className="relative z-2 mb-[15px] flex w-65 flex-col text-center"
        dangerouslySetInnerHTML={{ __html: CONTENT }}
      />
      <HeroVideo />
    </div>
  );
}
