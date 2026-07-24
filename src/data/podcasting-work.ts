export type PodcastingWork = {
  title: string;
  slug: string;
  description: string;
  imageSrc: string;
  tags: string[];
  testimonialId: string;
  testimonialIdx: number;
};

export const podcastingWork: PodcastingWork[] = [
  {
    title: 'Applied AI',
    slug: 'applied-ai',
    description:
      'Keeping a remotely recorded deep tech show stay clear, consistent, and publish-ready.',
    imageSrc: '/cover-images/applied-ai.webp',
    tags: ['podcast edit', 'audio mix'],
    testimonialId: 'justin-grammens-applied-ai',
    testimonialIdx: 2,
  },
  {
    title: 'Create Brand NV',
    slug: 'create-brand-nv',
    description:
      'Trailers that help the right moments from each episode reach more people.',
    imageSrc: '/cover-images/cbnv.webp',
    tags: ['podcast promo', 'episode trailers'],
    testimonialId: 'nicole-valentin-cbnv',
    testimonialIdx: 0,
  },
];

export const getPodcastingWork = (slug: string) =>
  podcastingWork.find((work) => work.slug === slug);
