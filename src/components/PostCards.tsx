import type { Person, Post } from '../lib/content';
import { byIds } from '../lib/content';
import { dmy } from '../lib/format';
import Button, { type Platform } from './Button';
import ContentCard, { CardColumn, CardThumbnail } from './ContentCard';
import Img from './Img';

function AuthorHeads({
  authors,
  people,
  className = '',
  centered,
}: {
  authors: string[];
  people: Person[];
  className?: string;
  centered?: boolean;
}) {
  return (
    <div className={`flex w-full flex-wrap justify-center ${className}`}>
      {authors.length > 0 && (
        <div
          role="list"
          className={`relative flex w-full flex-wrap max-lg:static ${centered ? 'items-center justify-center max-lg:flex-col max-lg:flex-nowrap max-lg:items-stretch' : 'max-lg:justify-center'}`}
        >
          {byIds(people, authors).map((person) => (
            <div key={person.id} role="listitem">
              <div className="mr-[5px] size-[45px] flex-none rounded-full border border-grey-500 p-px max-sm:mb-2.5">
                <Img src={person.data.photo} className="size-full rounded-full object-cover" sizes="41px" />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const ReadMore = ({ post, platforms }: { post: Post; platforms: Platform[] }) => (
  <Button
    href={post.data.url}
    external
    className="min-h-[45px] self-auto"
    label="Lees verder"
    platforms={platforms}
    arrow
  />
);

/** Card on /blog (all posts) */
export function PostCard({ post, people }: { post: Post; people: Person[] }) {
  const p = post.data;
  return (
    <CardColumn spaced>
      <ContentCard as="article" tag={dmy(p.date)} footer={<ReadMore post={post} platforms={p.platforms} />}>
        <div className="flex w-full flex-wrap justify-center">
          <h3 className="mx-auto text-center">{p.title}</h3>
        </div>
        <div className="flex w-full flex-wrap justify-center">
          <CardThumbnail
            src={p.image}
            alt={p.imageAlt || p.title}
            sizes="(max-width: 479px) 79vw, (max-width: 767px) 76vw, (max-width: 991px) 75vw, 21vw"
          />
          <AuthorHeads authors={p.authors} people={people} />
        </div>
      </ContentCard>
    </CardColumn>
  );
}

/** Card on /blog-persoonlijk (with summary) and /blog-technisch (without) */
export function PostCardFiltered({
  post,
  people,
  withSummary,
}: {
  post: Post;
  people: Person[];
  withSummary: boolean;
}) {
  const p = post.data;
  return (
    <CardColumn>
      <ContentCard as="article" tag={dmy(p.date)} footer={<ReadMore post={post} platforms={['medium']} />}>
        <div className="flex w-full items-start justify-center">
          <h3 className="mx-auto text-center">{p.title}</h3>
        </div>
        <CardThumbnail
          src={p.image}
          alt={p.imageAlt || p.title}
          sizes="(max-width: 479px) 79vw, (max-width: 767px) 76vw, (max-width: 991px) 78vw, 23vw"
        />
        {withSummary && p.summary && <p className="relative text-left text-body">{p.summary}</p>}
        <AuthorHeads authors={p.authors} people={people} className={withSummary ? 'mt-4' : ''} centered />
      </ContentCard>
    </CardColumn>
  );
}
