import React from 'react';
import Image from 'next/image';
import { MiddleSection, WideSection } from '@/app/components/ProjectLayout';
import { PageVideo } from '@/app/components/PageVideo';
import { Lead, P, SectionHeading } from '@/components/experiment/Prose';
import { TranscriptAgentPath } from './TranscriptAgentPath';

// The app window on the launch film's perforated plate, one dark plate for both
// themes (round 2, compose-plate.sh in ~/Documents/transcript-footage/compose/).
// Stills keep a light and a dark window; each clip is one file. Why:
// docs/decisions/2026-12-17-transcript-showcase-film-plate.md.
const MEDIA = '/resource/projects/transcript';

// A still with a light and a dark card. The .dark class on <html> hides the
// other one, so it needs no theme state and never flashes.
function Still({
  name,
  alt,
  caption,
  priority = false,
}: {
  name: string;
  alt: string;
  caption: string;
  priority?: boolean;
}) {
  return (
    <figure>
      <div className="relative w-full overflow-hidden rounded-[20px] corner-squircle border border-foreground/10 aspect-[16/10]">
        {(['light', 'dark'] as const).map(theme => (
          <Image
            key={theme}
            src={`${MEDIA}/${name}-${theme}.webp`}
            alt={alt}
            fill
            priority={priority}
            sizes="(max-width: 896px) 100vw, 896px"
            className={theme === 'light' ? 'dark:hidden' : 'hidden dark:block'}
          />
        ))}
      </div>
      <figcaption className="mt-3 text-balance text-center text-sm text-surface-dark-muted">
        {caption}
      </figcaption>
    </figure>
  );
}

export default function TranscriptContent() {
  return (
    <>
      {/* Hook */}
      <MiddleSection className="mb-10 space-y-4">
        <Lead>
          I want my design decisions to rest on data. I collect, analyze, build
          and iterate. Transcript is a product of my own where I ran that loop
          from the first need to the release. It&apos;s an offline transcription
          app for Mac, made with Ludwig Cederberg.
        </Lead>
        <P>
          I&apos;m a fan of the meeting transcripts in Notion, Google Meet and
          Granola. But many of my meetings can&apos;t go to a cloud service.
          Client meetings and user research interviews have to stay compliant.
          It also builds trust. When I say I record a meeting only for my own
          notes, and that the transcript is anonymized and stays on my Mac,
          people find it much easier to say yes.
        </P>
        <P>
          So the text comes from Whisper, an open-source speech model that runs
          on the Mac itself. Nothing has to leave the room.
        </P>
      </MiddleSection>

      <WideSection className="mb-20">
        <Still
          name="transcript"
          alt="A meeting transcript in Transcript, with each turn under a named speaker"
          caption="A user research interview, with a starred quote and how much each person talks."
        />
      </WideSection>

      {/* The features come from research work */}
      <MiddleSection className="mb-10 space-y-4">
        <SectionHeading>Built from my research work</SectionHeading>
        <P>
          The features came from how I already work with recordings. In user
          research I go back to interviews to find what participants actually
          said, so you can star a turn and copy the starred ones as quotes. Some
          conversations have to be shared without the names of the people in
          them, so Anonymize makes a separate copy where every person becomes a
          label like Person A, and so do the companies and places you pick.
          Meetings need decisions and action items, so a local model can write a
          short summary.
        </P>
        <P>
          The accuracy isn&apos;t perfect, but a little help goes a long way.
          Telling the app how many people speak, and adding the names and terms
          Whisper should know, makes a clear difference. The coming version
          takes it further. You can give each recording a short context, like
          who takes part and what it&apos;s about. When you correct a misheard
          word, the app offers to fix it everywhere else or add it to the
          vocabulary, and after each run it suggests fixes for near misses of
          your terms that you accept or reject in one sheet. Find in Transcript
          jumps to every place a word was said.
        </P>
        <P>
          Even with a word or two wrong, it&apos;s worth it. I stay compliant, I
          don&apos;t take notes by hand, and I can give the meeting my full
          attention. I also kept the app small on purpose, because more features
          don&apos;t make a better tool. Old analog radios and vinyl players
          inspired the look, with records and microphones as metaphors for what
          the app does. That made it more fun to use, too.
        </P>
      </MiddleSection>

      <MiddleSection className="mb-20">
        <PageVideo
          src={`${MEDIA}/transcribe`}
          aspectRatio="16/10"
          alt="Transcribing a recording on the Mac: the progress, then the transcript with each turn under its speaker"
          caption="Choose a recording and Whisper writes the transcript on the Mac, speaker by speaker."
        />
      </MiddleSection>

      {/* How the work was run */}
      <MiddleSection className="mb-20 space-y-4">
        <SectionHeading>From meeting to decision</SectionHeading>
        <P>
          In my current team, every project has a docs repo. Research notes,
          user journeys, open questions and decisions live there as numbered
          items, each with its source. The whole team works from it, and so do
          our AI agents, which read the same files before they build anything.
        </P>
        <P>
          Meetings are the raw material. An interview becomes a research note
          where participants are codes like P01, and what we agree on becomes a
          decision that points back to the meeting it came from. Transcript is
          made for that step, with starred quotes, a summary of decisions and
          action items, and an anonymized copy that is safe to put in the repo.
          I built the app the same way, one written plan and decision at a time.
        </P>
      </MiddleSection>

      {/* Measuring */}
      <MiddleSection className="mb-10 space-y-4">
        <SectionHeading>Tested on real meetings</SectionHeading>
        <P>
          I ran Anonymize on my own real transcripts, in a private copy, and
          looked at what it left in. Companies, places and names in other
          spellings slipped through, so I fixed those leaks one by one.
        </P>
        <P>
          Whisper Large v3 Turbo writes the text, and a small open model writes
          the summaries. Both run on the Mac. Small, specialized models like
          these get better every few months, and each step makes every
          transcript better without changing how the app works.
        </P>
      </MiddleSection>

      <MiddleSection className="mb-20">
        <PageVideo
          src={`${MEDIA}/anonymize`}
          aspectRatio="16/10"
          alt="The same transcript before and after Anonymize, with people, companies and places replaced by labels"
          caption="Anonymize writes a separate copy that is safe to share."
        />
      </MiddleSection>

      {/* Planned: agent access over MCP (not in 1.0) */}
      <MiddleSection className="mb-10 space-y-4">
        <SectionHeading>Next, agents that read my meetings</SectionHeading>
        <P>
          My agents already read the docs repo. Meetings are the part they
          can&apos;t reach yet, so the coming version opens Transcript to them
          through MCP, the protocol that tools like Claude Code use to talk to
          other apps. In Settings you&apos;ll choose which projects an agent may
          read, and you can keep it to their anonymized copies. It isn&apos;t in
          version 1.0.
        </P>
        <P>
          An agent&apos;s model may run outside the Mac, so this is where
          Anonymize earns its place. With that setting on, the original with
          real names stays on the Mac, and the agent reads Person A and Place A
          instead.
        </P>
      </MiddleSection>

      <WideSection className="mb-20">
        <TranscriptAgentPath caption="Planned for a coming version: on the same Mac, the agent reads the anonymized copy through MCP." />
      </WideSection>

      {/* Closer */}
      <MiddleSection className="mb-20 space-y-4">
        <SectionHeading>What I learned</SectionHeading>
        <P>
          Looking back, the most useful thing I made was the context. The notes
          on who the app is for, the design rules and the written plans let
          agents build fast and still build the right thing, and I could change
          direction without losing what I had decided. That is also what the app
          is for. Transcripts of real meetings give me the full context to
          design and build from. And as local AI models get better, every
          transcript will too.
        </P>
        <P>Transcript is made by André Roxhage and Ludwig Cederberg.</P>
      </MiddleSection>
    </>
  );
}
