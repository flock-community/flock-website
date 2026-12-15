import type { Video } from '../lib/content';
import Button, { YOUTUBE_ICON } from '../components/Button';
import CallToAction from '../components/CallToAction';
import Container from '../components/Container';
import Hero from '../components/Hero';
import HeroVideo, { SLOMO_REVERSE } from '../components/HeroVideo';
import Section from '../components/Section';
import VideoCard from '../components/VideoCard';

export default function FlockTvPage({ videos }: { videos: Video[] }) {
  return (
    <>
      <Section variant="hero">
        <HeroVideo src={SLOMO_REVERSE} />
        <Hero title="Flock. TV" />
        <Container>
          <h2 className="sr-only">Video's</h2>
          <div role="list" className="grid grid-cols-2 gap-8 max-lg:grid-cols-1 max-lg:gap-4">
            {videos.map((video) => (
              <div key={video.id} role="listitem">
                <VideoCard video={video} />
              </div>
            ))}
          </div>
        </Container>
      </Section>
      <Section>
        <Container size="small">
          <CallToAction title="Abonneer op ons kanaal" text="om niks te missen!">
            <Button href="https://www.youtube.com/channel/UCDYeplQF72BqZuPLD57o-3Q" external label="Naar Youtube" arrow>
              <img src={YOUTUBE_ICON} loading="lazy" alt="" className="relative -bottom-0.5 ml-10 w-[23px]" />
            </Button>
          </CallToAction>
        </Container>
      </Section>
    </>
  );
}
