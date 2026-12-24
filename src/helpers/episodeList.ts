interface EpisodeSource {
  id: string;
  title: string;
  pubDate: Date;
  audioUrl: string;
  duration?: number | null;
  slug: string | null;
  genre?: string | null;
  age?: string | null;
  hasTranscription?: boolean;
  parentSaga?: { id: string; name: string; icon: string; color: string } | null;
  links: Array<{
    film: {
      id: string;
      title: string;
      slug: string;
      year: number | null;
      imgFileName: string | null;
      tmdbId?: number | null;
      age: string | null;
      saga: { id: string; name: string } | null;
    };
  }>;
}

/**
 * Ce que les listes d'épisodes affichent, et rien d'autre : tout ce qui est
 * passé à un composant client est recopié dans la page. Les descriptions
 * complètes, jamais affichées dans ces listes, pesaient près de 400 Ko.
 */
export function toEpisodeListItems(episodes: EpisodeSource[]) {
  return episodes.map((e) => ({
    id: e.id,
    title: e.title,
    pubDate: e.pubDate,
    audioUrl: e.audioUrl,
    duration: e.duration,
    slug: e.slug,
    genre: e.genre,
    age: e.age,
    hasTranscription: e.hasTranscription,
    parentSaga: e.parentSaga,
    links: e.links.map(({ film }) => ({
      film: {
        id: film.id,
        title: film.title,
        slug: film.slug,
        year: film.year,
        imgFileName: film.imgFileName,
        tmdbId: film.tmdbId,
        age: film.age,
        saga: film.saga ? { id: film.saga.id, name: film.saga.name } : null,
      },
    })),
  }));
}

export type EpisodeListItem = ReturnType<typeof toEpisodeListItems>[number];
