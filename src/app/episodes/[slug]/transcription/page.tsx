"use server";

import { notFound } from "next/navigation";
import { getEpisodeBySlugCached, getAllEpisodeSlugsWithTranscription } from "@/app/actions/episode";
import { downloadTranscriptionContent } from "@/app/actions/transcription";
import {
  parseTranscription,
  parseWithTimeMarkers,
  srtTimeToSeconds,
} from "@/helpers/transcriptionHelpers";
import { countWords } from "@/helpers/wordStats";
import TranscriptionPage from "./TranscriptionPage";
import { generateMetadata } from "./metadata";

export { generateMetadata };

interface TranscriptionPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const result = await getAllEpisodeSlugsWithTranscription();

  if (!result.success || !result.data) {
    return [];
  }

  return result.data.map((episode) => ({
    slug: episode.slug,
  }));
}

export default async function TranscriptionPageServer({
  params,
}: TranscriptionPageProps) {
  const { slug } = await params;

  const episodeResult = await getEpisodeBySlugCached(slug);

  if (!episodeResult) {
    notFound();
  }

  const episode = episodeResult.episode;
  const mainFilmImageUrl = decodeURIComponent(episodeResult.mainFilmImageUrl);

  if (!episode.transcription) {
    notFound();
  }

  const transcriptionResult = await downloadTranscriptionContent(episode.id);

  if (!transcriptionResult.success || !transcriptionResult.transcription) {
    notFound();
  }

  const content = transcriptionResult.transcription.content;

  const parsedEntries = parseTranscription(content);

  // Une seule forme du texte part au navigateur : l'envoyer aussi brut et en
  // entrées SRT triplait le poids de la page.
  const sections =
    parsedEntries.length > 0
      ? parsedEntries.map((entry, index) => ({
          id: index + 1,
          content: entry.text,
          startSeconds: srtTimeToSeconds(entry.startTime),
          endSeconds: srtTimeToSeconds(entry.endTime),
          ...(entry.speaker_id && { speaker_id: entry.speaker_id }),
        }))
      : parseWithTimeMarkers(content).map((section) => ({
          id: section.id,
          content: section.content,
          startSeconds: section.startSeconds,
        }));

  // Mots les plus dits de cet épisode (mêmes stopwords que /transcription/stats)
  const topWords = countWords(
    parsedEntries.map((e) => e.text).join(" "),
    14
  );

  return (
    <TranscriptionPage
      episode={episode}
      sections={sections}
      mainFilmImageUrl={mainFilmImageUrl}
      topWords={topWords}
    />
  );
}
