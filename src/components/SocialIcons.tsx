import navigation from '../data/navigation.json';
import Icon, { type IconName } from './Icon';

/** LinkedIn / GitHub / Instagram / Medium links */
export default function SocialIcons() {
  return (
    <div className="flex flex-wrap pt-2.5 max-sm:mb-5">
      {navigation.social.map((item) => (
        <a
          key={item.icon}
          href={item.url}
          target="_blank"
          className="relative mr-2.5 mb-2.5 flex items-center justify-center border border-grey-800 bg-page px-3 pt-2.5 pb-[9px] -skew-x-9 transition-[translate,border-color,color] duration-200 hover:-translate-y-0.5 hover:border-yellow hover:text-yellow"
          aria-label={item.title}
        >
          <Icon name={item.icon as IconName} className="relative z-2 block size-[30px] flex-none skew-x-9" />
        </a>
      ))}
    </div>
  );
}
