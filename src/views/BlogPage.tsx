import type { Person, Post } from '../lib/content';
import Container from '../components/Container';
import Hero, { HeroIntro } from '../components/Hero';
import HeroVideo, { SLOMO_REVERSE } from '../components/HeroVideo';
import { PostCard, PostCardFiltered } from '../components/PostCards';
import Section from '../components/Section';

export type BlogCategory = 'persoonlijk' | 'technisch';

const TABS: { url: string; label: string; id: BlogCategory }[] = [
  { url: '/blog-technisch', label: 'Technisch', id: 'technisch' },
  { url: '/blog-persoonlijk', label: 'Persoonlijk', id: 'persoonlijk' },
];

/** Blog overview; `category` narrows the list (/blog-persoonlijk, /blog-technisch) */
export default function BlogPage({
  posts,
  people,
  category,
}: {
  posts: Post[];
  people: Person[];
  category?: BlogCategory;
}) {
  return (
    <Section variant="hero">
      <HeroVideo src={SLOMO_REVERSE} />
      <Hero
        title={
          <>
            Information <br />
            overload
          </>
        }
        intro={<HeroIntro>Benieuwd naar meer? Lees onze blogs.</HeroIntro>}
      >
        <div
          className="relative mt-5 flex justify-center text-[15px] text-fg uppercase italic max-sm:static max-sm:mb-3"
          data-reveal=""
        >
          Filter
        </div>
        <div className="my-5 flex flex-wrap justify-center" data-reveal="">
          {TABS.map((tab) => (
            <a
              key={tab.id}
              href={tab.url}
              className="mx-[5px] mb-2.5 -skew-x-9 border border-cyan pt-[5px] pr-[45px] pb-[7px] pl-11.5 text-[15px] tracking-[.6px] text-cyan uppercase no-underline hover:text-green aria-[current=page]:bg-cyan aria-[current=page]:text-[#000]"
              aria-current={tab.id === category ? 'page' : undefined}
            >
              {tab.label}
            </a>
          ))}
        </div>
      </Hero>
      <Container>
        <h2 className="sr-only">Blogs</h2>
        <div role="list" className="relative flex w-full flex-wrap max-lg:static max-lg:justify-center">
          {category
            ? posts
                .filter((p) => p.data.category === category)
                .map((post) => (
                  <PostCardFiltered
                    key={post.id}
                    post={post}
                    people={people}
                    withSummary={category === 'persoonlijk'}
                  />
                ))
            : posts.map((post) => <PostCard key={post.id} post={post} people={people} />)}
        </div>
      </Container>
    </Section>
  );
}
