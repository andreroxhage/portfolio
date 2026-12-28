import type { ExperimentMeta } from '@/app/types';
import { FilmHeader } from '@/app/components/FilmHeader';
import { FilmPlayer } from '@/app/components/FilmPlayer';

// The Transcript page opens with its launch film.
export default function TranscriptHero({
  experiment,
}: {
  experiment: ExperimentMeta;
}) {
  return (
    <FilmHeader experiment={experiment}>
      {experiment.videoIdentifier && experiment.posterImage && (
        <FilmPlayer
          videoIdentifier={experiment.videoIdentifier}
          poster={experiment.posterImage}
          alt="The Transcript launch film: a meeting is recorded, transcribed with named speakers, anonymized and summarized, all on the Mac"
        />
      )}
    </FilmHeader>
  );
}
