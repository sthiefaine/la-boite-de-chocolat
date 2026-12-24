import { Metadata } from "next";
import Link from "next/link";
import {
  SITE_URL,
  PODCAST_URLS,
  SOCIAL_URLS,
  CONTACT_URLS,
} from "@/helpers/config";
import { prisma } from "@/lib/prisma";
import styles from "./AboutPage.module.css";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "À propos",
    description:
      "Découvrez La Boîte de Chocolat, le podcast cinéma francophone animé par Thomas, Charlie et Thomas. Critiques, analyses et débats sur le cinéma avec humour et mauvaise foi.",
    alternates: {
      canonical: `${SITE_URL}/about`,
    },
    openGraph: {
      title: "À propos | La Boîte de Chocolat",
      description:
        "Découvrez La Boîte de Chocolat, le podcast cinéma francophone animé par Thomas, Charlie et Thomas. Critiques, analyses et débats sur le cinéma avec humour et mauvaise foi.",
      type: "website",
      url: `${SITE_URL}/about`,
    },
    twitter: {
      card: "summary_large_image",
      title: "À propos | La Boîte de Chocolat",
      description:
        "Découvrez La Boîte de Chocolat, le podcast cinéma francophone animé par Thomas, Charlie et Thomas. Critiques, analyses et débats sur le cinéma avec humour et mauvaise foi.",
    },
  };
}

async function getStats() {
  const [episodeCount, filmCount, sagaCount] = await Promise.all([
    prisma.podcastEpisode.count(),
    prisma.film.count(),
    prisma.saga.count(),
  ]);
  return { episodeCount, filmCount, sagaCount };
}

export default async function AboutPage() {
  const { episodeCount, filmCount, sagaCount } = await getStats();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "À propos de La Boîte de Chocolat",
    description:
      "Découvrez La Boîte de Chocolat, le podcast cinéma francophone animé par Thomas, Charlie et Thomas.",
    url: `${SITE_URL}/about`,
    mainEntity: {
      "@type": "Organization",
      name: "La Boîte de Chocolat",
      url: SITE_URL,
      description:
        "Podcast francophone dédié au cinéma. Critiques, analyses et débats sur le cinéma avec humour et mauvaise foi.",
      founder: [
        { "@type": "Person", name: "Thomas" },
        { "@type": "Person", name: "Charlie" },
        { "@type": "Person", name: "Thomas" },
      ],
      knowsAbout: [
        "Cinéma",
        "Critique de film",
        "Podcast",
        "Analyse cinématographique",
      ],
      sameAs: [
        `${SOCIAL_URLS.instagramBase}${SOCIAL_URLS.instagram1}`,
        PODCAST_URLS.spotify,
        PODCAST_URLS.apple,
        PODCAST_URLS.deezer,
      ],
    },
  };

  return (
    <div className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className={styles.hero}>
        <h1 className={styles.title}>
          La Boîte de Chocolat
        </h1>
        <p className={styles.tagline}>
          Le podcast cinéma avec mauvaise foi, humour et passion.
        </p>
      </section>

      <div className={styles.content}>
        {/* Qui sommes-nous ? */}
        <section>
          <h2 className={styles.sectionTitle}>
            Qui sommes-nous ?
          </h2>
          <p className={styles.text}>
            La Boîte de Chocolat est un podcast francophone dédié au cinéma.
            Animé par Thomas, Charlie et Thomas, chaque épisode propose une
            analyse détaillée d&apos;un film — du blockbuster hollywoodien au
            film d&apos;auteur, en passant par les classiques et les nanars. Le
            ton est humoristique, décalé et volontairement de mauvaise foi.
          </p>
        </section>

        {/* Notre mission */}
        <section>
          <h2 className={styles.sectionTitle}>
            Notre mission
          </h2>
          <p className={styles.text}>
            Décortiquer le cinéma avec passion et humour. Que vous soyez
            cinéphile averti ou simple amateur de bons films, on vous promet des
            débats enflammés, des avis tranchés et une bonne dose de mauvaise
            foi assumée.
          </p>
        </section>

        {/* Stats */}
        <section>
          <h2 className={styles.sectionTitle}>
            En quelques chiffres
          </h2>
          <div className={styles.stats}>
            <div className={styles.stat}>
              <p className={styles.statValue}>
                {episodeCount}
              </p>
              <p className={styles.statLabel}>épisodes</p>
            </div>
            <div className={styles.stat}>
              <p className={styles.statValue}>{filmCount}</p>
              <p className={styles.statLabel}>films analysés</p>
            </div>
            <div className={styles.stat}>
              <p className={styles.statValue}>{sagaCount}</p>
              <p className={styles.statLabel}>sagas couvertes</p>
            </div>
          </div>
        </section>

        {/* Où nous écouter ? */}
        <section>
          <h2 className={styles.sectionTitle}>
            Où nous écouter ?
          </h2>
          <div className={styles.links}>
            <Link
              href={PODCAST_URLS.spotify}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.link} ${styles.spotify}`}
            >
              Spotify
            </Link>
            <Link
              href={PODCAST_URLS.apple}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.link} ${styles.apple}`}
            >
              Apple Podcasts
            </Link>
            <Link
              href={PODCAST_URLS.deezer}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.link} ${styles.deezer}`}
            >
              Deezer
            </Link>
            <Link
              href={PODCAST_URLS.rss}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.link} ${styles.rss}`}
            >
              Flux RSS
            </Link>
          </div>
        </section>

        {/* Nous contacter */}
        <section>
          <h2 className={styles.sectionTitle}>
            Nous contacter
          </h2>
          <div className={styles.links}>
            <Link
              href={CONTACT_URLS.email}
              className={`${styles.link} ${styles.email}`}
            >
              Email
            </Link>
            <Link
              href={`${SOCIAL_URLS.instagramBase}${SOCIAL_URLS.instagram1}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.link} ${styles.instagram}`}
            >
              Instagram
            </Link>
          </div>
        </section>

        {/* Mesure d'audience : information des visiteurs (UmamiAnalytics) */}
        <section>
          <h2 className={styles.sectionTitle}>
            Mesure d&apos;audience
          </h2>
          <p className={styles.text}>
            Pour compter les visites, ce site utilise Umami, un outil sans
            cookie installé sur notre propre serveur. Il enregistre la page vue,
            le site de provenance, le type d&apos;appareil, le navigateur, la
            langue et une localisation approximative. L&apos;adresse IP sert à
            estimer cette localisation et n&apos;est pas conservée dans les
            statistiques. Aucune de ces données n&apos;est vendue ni partagée.
            Pour ne pas être compté, activez « Ne pas me suivre » (Do Not Track)
            dans votre navigateur.
          </p>
        </section>
      </div>
    </div>
  );
}
