import React from 'react';
import Image from 'next/image';
import { MiddleSection, WideSection } from '@/app/components/ProjectLayout';
import { PageVideo } from '@/app/components/PageVideo';
import { Lead, P, SectionHeading } from '@/components/experiment/Prose';

// The app window on a warm card, one per theme (unit 05, compose script in
// ~/Documents/transcript-footage/compose/). Why the gradients are baked in:
// docs/decisions/2026-12-14-transcript-showcase-backgrounds.md.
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
          I design by writing things down: who a product is for, what each
          screen has to do, and the rules the build must follow. Transcript is
          where I tried that on a whole product of my own, with me as its only
          user. It&apos;s an offline transcription app for Mac, made with Ludwig
          Cederberg.
        </Lead>
        <P>
          It started with a need from my own work. I record client meetings,
          user research interviews and conversations with advisers, and none of
          that audio should go to a cloud service. I needed transcripts I could
          trust and share, made without anything leaving my Mac. The first
          commit landed on 6 November 2026.
        </P>
      </MiddleSection>

      <WideSection className="mb-20">
        <Still
          name="transcript"
          priority
          alt="A meeting transcript in Transcript, with each turn under a named speaker"
          caption="A transcript with named speakers, made on the Mac."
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
          Being right mattered more than being fast. Transcript writes the text
          after the recording ends, not live, and every view is there to help me
          check and fix what was heard.
        </P>
      </MiddleSection>

      <MiddleSection className="mb-20 space-y-12">
        <PageVideo
          src={`${MEDIA}/transcribe`}
          themed
          aspectRatio="16/10"
          alt="Transcribing a recording on the Mac: the progress, then the transcript with each turn under its speaker"
          caption="Pick a recording and the transcript is written on the Mac, offline."
        />
        <Still
          name="summary"
          alt="A short local summary above the transcript"
          caption="The summary comes from a model that runs on the Mac too."
        />
      </MiddleSection>

      {/* How the work was run */}
      <MiddleSection className="mb-20 space-y-4">
        <SectionHeading>Working from written plans</SectionHeading>
        <P>
          I ran the project as sprints. Each one began as a written plan with
          the goal, the decisions and what done looks like. Agent sessions built
          from that plan, and I reviewed what came back. By the release the repo
          held 444 commits.
        </P>
        <P>
          I tried a look called Aurora, with gradients and glows, and threw it
          away. On a design canvas I picked another direction, the Instrument: a
          quiet machine where what you press stands up and what you read sits on
          paper. Every screen became a board, and a script checks the built app
          against 79 of them, one to one.
        </P>
        <P>
          I also wrote my taste down as rules. When I caught the app
          overexplaining itself, one rule became &ldquo;Show, don&apos;t
          explain&rdquo;. A screen has to be clear from its controls and labels
          alone, without hint lines that teach the flow.
        </P>
      </MiddleSection>

      {/* Measuring */}
      <MiddleSection className="mb-10 space-y-4">
        <SectionHeading>Measuring instead of guessing</SectionHeading>
        <P>
          Naming a speaker was slow on long meetings, so I measured it before
          changing anything. Each key took 85 ms. Now it takes 6 ms, and a check
          keeps it there.
        </P>
        <P>
          Privacy got the same treatment. I ran Anonymize on my own real
          transcripts, in a private copy, and looked at what it left in.
          Companies, places and names in other spellings slipped through, so I
          fixed those leaks one by one.
        </P>
      </MiddleSection>

      <MiddleSection className="mb-20 space-y-12">
        <PageVideo
          src={`${MEDIA}/naming`}
          themed
          aspectRatio="16/10"
          alt="Typing a name for a speaker, and every turn of that speaker updating"
          caption="Name a speaker once and the whole transcript follows."
        />
        <PageVideo
          src={`${MEDIA}/anonymize`}
          themed
          aspectRatio="16/10"
          alt="The same transcript before and after Anonymize, with people, companies and places replaced by labels"
          caption="Anonymize writes a separate copy that is safe to share."
        />
      </MiddleSection>

      {/* Shipping */}
      <MiddleSection className="mb-10 space-y-4">
        <SectionHeading>Cutting to ship</SectionHeading>
        <P>
          Shipping meant cutting. I deleted the iPhone app and renamed the app
          from Transcribe to Transcript.
        </P>
        <P>
          Version 1.0 came out on 13 December 2026. It&apos;s a signed zip on
          GitHub, not notarized by Apple. That was a choice, so the first time
          you open it you click Open Anyway once. It needs a Mac with Apple
          silicon and macOS 26 or later.
        </P>
      </MiddleSection>

      <MiddleSection className="mb-20">
        <PageVideo
          src={`${MEDIA}/sample`}
          themed
          aspectRatio="16/10"
          alt="Try a Sample on the start screen, then the sample meeting transcribed with its speakers"
          caption="Try a Sample shows what it does before you record anything."
        />
      </MiddleSection>

      {/* Closer */}
      <MiddleSection className="mb-20 space-y-4">
        <SectionHeading>What I learned</SectionHeading>
        <P>
          Looking back, the most useful thing I made was the context: the notes
          on who the app is for, the design rules and the written plans. With
          that written down, agents could build fast and still build the right
          thing, and I could change direction without losing what I had decided.
          When AI does more of the building, that context is where my design
          work goes. I&apos;m curious how far it carries on a product with more
          users than me.
        </P>
        <P>Transcript is made by André Roxhage and Ludwig Cederberg.</P>
      </MiddleSection>
    </>
  );
}
