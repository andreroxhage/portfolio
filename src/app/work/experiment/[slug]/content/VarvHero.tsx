import type { ExperimentMeta } from '@/app/types';
import { FilmHeader } from '@/app/components/FilmHeader';
import { FilmPlayer } from '@/app/components/FilmPlayer';

const FILM = '/resource/projects/varv/varv-film';

// The varv page opens with its film, which has no sound. Not the clip in the
// registry: that one is the preview on the work grid.
export default function VarvHero({
  experiment,
}: {
  experiment: ExperimentMeta;
}) {
  return (
    <FilmHeader experiment={experiment}>
      <FilmPlayer
        videoSrc={`${FILM}.mp4`}
        poster={`${FILM}-poster.webp`}
        sound={false}
        // The film is light: keep the player's dark ground from under its border
        className="bg-clip-padding"
        alt="Animation of varv: a run arrives from the watch, takes its place in a twelve week plan, the coach compares heart rate with last time and adds a rep, the next workout is on the phone at 06:00, strength is logged, a trip moves the hard session to Friday, and a review comes every Monday"
      />
    </FilmHeader>
  );
}
