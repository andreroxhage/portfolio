import type { ProjectMeta } from '@/app/types';
import { FilmHeader } from '@/app/components/FilmHeader';
import { FilmPlayer } from '@/app/components/FilmPlayer';

// The Transcript page opens with its launch film.
export default function TranscriptHero({ project }: { project: ProjectMeta }) {
  return (
    <FilmHeader project={project}>
      {project.videoIdentifier && project.posterImage && (
        <FilmPlayer
          videoIdentifier={project.videoIdentifier}
          poster={project.posterImage}
          alt="The Transcript launch film: a meeting is recorded, transcribed with named speakers, anonymized and summarized, all on the Mac"
        />
      )}
    </FilmHeader>
  );
}
