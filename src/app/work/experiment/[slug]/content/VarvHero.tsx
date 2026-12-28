import type { ExperimentMeta } from '@/app/types';
import { FilmHeader } from '@/app/components/FilmHeader';
import { FilmPlayer } from '@/app/components/FilmPlayer';

// The varv page opens with its film, which has no sound.
export default function VarvHero({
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
          sound={false}
          // The film is light: keep the player's dark ground from under its border
          className="bg-clip-padding"
          alt="Animation of Varv: a run arrives from the watch, takes its place in a twelve week plan, the coach compares heart rate with last time and adds a rep, the next workout is on the phone at 06:00, strength is logged, a trip moves the hard session to Friday, and a review comes every Monday"
        />
      )}
    </FilmHeader>
  );
}
