// Static (no-JS) building blocks shared by the pages.
import type { ReactNode } from 'react';
import type { Feature, Story } from '../data/types';
import { Headline, Kicker } from '../ds';
import { Photo } from './Photo';

export function StoryText({ story, level }: { story: Story; level: 'xl' | 'lg' }) {
  return (
    <div className="storytext">
      <Kicker color={story.kickerColor}>{story.tag}</Kicker>
      <Headline level={level} as={level === 'xl' ? 'h1' : 'h2'}>{story.title}</Headline>
      {story.dek && <div className="dek">{story.dek}</div>}
    </div>
  );
}

/** A story in the Recent News strip: photo, section and headline. */
export function NewsCard({ story, href }: { story: Story; href: string }) {
  return (
    <a className="plainlink card card--news" href={href}>
      <Photo className="card__photo" src={story.photo} ar={story.ar} />
      <Kicker color={story.kickerColor} size={11}>{story.tag}</Kicker>
      <Headline level="sm">{story.title}</Headline>
    </a>
  );
}

export function FeatureCard({ item }: { item: Feature }) {
  return (
    <MaybeLink className="card" link={item.link}>
      <Photo className="card__photo" src={item.photo} ar={item.ar} />
      <Headline level="sm">{item.title}</Headline>
      <div className="card__dek">{item.dek}</div>
    </MaybeLink>
  );
}

/** Long-form pieces link out to Substack; headline-and-photo items with no source link stay unlinked. */
export function MaybeLink({ link, className, children }: { link?: string; className: string; children: ReactNode }) {
  if (!link) return <div className={className}>{children}</div>;
  return <a className={`plainlink ${className}`} href={link} target="_blank" rel="noopener">{children}</a>;
}
