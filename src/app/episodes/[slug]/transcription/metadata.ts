import { Metadata } from "next";
import { getEpisodeBySlugCached } from "@/app/actions/episode";
import { SITE_URL } from "@/helpers/config";

interface GenerateMetadataProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: GenerateMetadataProps): Promise<Metadata> {
  const { slug } = await params;

  const episodeResult = await getEpisodeBySlugCached(slug);

  if (!episodeResult || !episodeResult.episode.transcription) {
    return {
      title: "Transcription non trouvée",
      description: "La transcription demandée n'existe pas.",
    };
  }

  const episode = episodeResult.episode;
  const mainFilm = episode.links[0]?.film;

  const title = mainFilm?.title || episode.title;
  const year = mainFilm?.year;
  const director = mainFilm?.director;

  return {
    title: `Transcription - ${title}${year ? ` (${year})` : ''}`,
    description: `Transcription complète de l'épisode sur ${title}${year ? ` (${year})` : ''}${director ? ` de ${director}` : ''}. Tout ce qui se dit dans le podcast La Boîte de Chocolat, à lire en ligne.`,
    openGraph: {
      title: `Transcription - ${title}${year ? ` (${year})` : ''}`,
      description: `Transcription complète de l'épisode sur ${title}${year ? ` (${year})` : ''}${director ? ` de ${director}` : ''}. À lire en ligne.`,
      type: "article",
      url: `/episodes/${slug}/transcription`,
    },
    twitter: {
      card: "summary",
      title: `Transcription - ${title}${year ? ` (${year})` : ''}`,
      description: `Transcription complète de l'épisode sur ${title}${year ? ` (${year})` : ''}${director ? ` de ${director}` : ''}. À lire en ligne.`,
    },
    alternates: {
      canonical: `${SITE_URL}/episodes/${slug}/transcription`,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}