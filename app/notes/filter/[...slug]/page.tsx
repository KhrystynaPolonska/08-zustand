// app/notes/filter/[...slug]/page.tsx
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

type Props = { params: { slug?: string[] } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = params.slug ? params.slug.join('/') : 'all';
  const title = `Notes — filter: ${slug}`;
  const description = `Сторінка нотаток з фільтром: ${slug}`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `https://your-vercel-app.vercel.app/notes/filter/${slug}`,
      images: [{ url: 'https://ac.goit.global/fullstack/react/notehub-og-meta.jpg' }],
    },
  };
}

export default function FilteredNotesPage({ params }: Props) {
  return <div>Filtered notes: {params.slug?.join(' / ') ?? 'all'}</div>;
}
