import type { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";
import { SITE_URL } from "@/helpers/config";

// Mise en cache ISR : le sitemap exécute plusieurs requêtes Prisma.
// Le régénérer 1x/jour évite les "Erreur de traitement temporaire" vues par
// Googlebot quand la DB est sous charge, et garantit une réponse rapide.
export const revalidate = 86400;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_URL || "http://localhost:3000";

  // Récupérer les épisodes avec transcriptions
  const episodes = await prisma.podcastEpisode.findMany({
    where: {
      slug: { not: null },
    },
    include: {
      links: {
        include: {
          film: {
            select: {
              age: true,
            },
          },
        },
      },
      transcription: {
        select: {
          id: true,
          updatedAt: true,
        },
      },
    },
    orderBy: {
      pubDate: "desc",
    },
  });

  const nonAdultEpisodes = episodes.filter((episode) => {
    const mainFilm = episode.links[0]?.film;
    const isAdult = mainFilm?.age === "18+" || mainFilm?.age === "adult";
    return !isAdult;
  });

  const episodePages = nonAdultEpisodes.map((episode) => ({
    url: `${baseUrl}/episodes/${episode.slug}`,
    lastModified: episode.updatedAt,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  // Pages de transcription (contenu textuel riche = haute valeur SEO)
  const transcriptionPages = nonAdultEpisodes
    .filter((episode) => episode.transcription)
    .map((episode) => ({
      url: `${baseUrl}/episodes/${episode.slug}/transcription`,
      lastModified: episode.transcription!.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));

  // Récupérer les sagas
  const sagas = await prisma.saga.findMany({
    select: {
      slug: true,
      updatedAt: true,
    },
    orderBy: {
      updatedAt: "desc",
    },
  });

  const sagaPages = sagas.map((saga) => ({
    url: `${baseUrl}/sagas/${saga.slug}`,
    lastModified: saga.updatedAt,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // Récupérer les films (hors contenu adulte)
  const films = await prisma.film.findMany({
    where: {
      // `age: null` explicite : en SQL, NOT (age = '18+') écarte aussi les
      // valeurs vides, et presque aucun film n'a d'âge renseigné. Le sitemap
      // n'annonçait donc aucune page de film.
      OR: [{ age: null }, { age: { notIn: ["18+", "adult"] } }],
    },
    select: {
      slug: true,
      updatedAt: true,
    },
    orderBy: {
      updatedAt: "desc",
    },
  });

  const filmPages = films.map((film) => ({
    url: `${baseUrl}/films/${film.slug}`,
    lastModified: film.updatedAt,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  // Récupérer les personnes (réalisateurs, acteurs)
  const people = await prisma.person.findMany({
    where: {
      slug: { not: null },
    },
    select: {
      slug: true,
      updatedAt: true,
    },
    orderBy: {
      updatedAt: "desc",
    },
  });

  const peoplePages = people.filter((person) => person.slug).map((person) => ({
    url: `${baseUrl}/people/${person.slug}`,
    lastModified: person.updatedAt,
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  // Utiliser les dates réelles de la DB pour les pages statiques
  const latestEpisodeDate = episodes[0]?.updatedAt ?? new Date("2026-04-01");

  const staticPages = [
    {
      url: baseUrl,
      lastModified: latestEpisodeDate,
      changeFrequency: "daily" as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/episodes`,
      lastModified: latestEpisodeDate,
      changeFrequency: "daily" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/sagas`,
      lastModified: sagas[0]?.updatedAt ?? latestEpisodeDate,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/films`,
      lastModified: films[0]?.updatedAt ?? latestEpisodeDate,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/episodes/top`,
      lastModified: latestEpisodeDate,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/people`,
      lastModified: people[0]?.updatedAt ?? latestEpisodeDate,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date("2026-01-01"),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    },
    {
      url: `${baseUrl}/plan-du-site`,
      lastModified: latestEpisodeDate,
      changeFrequency: "daily" as const,
      priority: 0.5,
    },
    {
      url: `${baseUrl}/transcription/stats`,
      lastModified: latestEpisodeDate,
      changeFrequency: "weekly" as const,
      priority: 0.5,
    },
  ];

  return [
    ...staticPages,
    ...episodePages,
    ...transcriptionPages,
    ...sagaPages,
    ...filmPages,
    ...peoplePages,
  ];
}
