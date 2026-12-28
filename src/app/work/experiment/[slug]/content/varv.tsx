import React from 'react';
import { getImageProps } from 'next/image';
import { MiddleSection, WideSection } from '@/app/components/ProjectLayout';
import { PageVideo } from '@/app/components/PageVideo';
import { Lead, P, SectionHeading } from '@/components/experiment/Prose';

// One film and three pictures in one style, light only on both themes. Why:
// docs/decisions/2026-12-28-varv-film-and-three-pictures.md.
const MEDIA = '/resource/projects/varv';

type Size = { width: number; height: number };

// A picture with its own layout for narrow screens. A real <picture>, so the
// browser downloads only the file it shows. Each file carries its own size,
// which holds the space before it loads. Lazy by default.
function Picture({
  name,
  wide,
  phone,
  alt,
  caption,
}: {
  name: string;
  wide: Size;
  phone: Size;
  alt: string;
  caption: string;
}) {
  const { props: phoneProps } = getImageProps({
    src: `${MEDIA}/${name}-phone.webp`,
    alt,
    sizes: '100vw',
    ...phone,
  });
  const { props: wideProps } = getImageProps({
    src: `${MEDIA}/${name}-wide.webp`,
    alt,
    sizes: '(max-width: 896px) 100vw, 896px',
    className: 'block h-auto w-full',
    ...wide,
  });

  return (
    <figure>
      <div className="relative w-full overflow-hidden rounded-[20px] corner-squircle border border-foreground/10">
        <picture>
          <source
            media="(max-width: 600px)"
            srcSet={phoneProps.srcSet}
            sizes={phoneProps.sizes}
            width={phone.width}
            height={phone.height}
          />
          <img {...wideProps} alt={alt} />
        </picture>
      </div>
      <figcaption className="mt-3 text-balance text-center text-sm text-surface-dark-muted">
        {caption}
      </figcaption>
    </figure>
  );
}

export default function VarvContent() {
  return (
    <>
      {/* Hook */}
      <MiddleSection className="mb-10 space-y-4">
        <Lead>
          I am training for a marathon, and coaching apps kept giving me the
          same generic plan regardless of what my body or calendar was doing. I
          wanted a coach that reads my recent training, respects my schedule and
          adjusts when life happens. So I built one, with Claude as the coach.
        </Lead>
        <P>
          It started in June 2025 as a folder of markdown training plans. Today
          varv reads my training every morning, puts the next workouts on my
          phone and writes me a review every week.
        </P>
      </MiddleSection>

      {/* The whole loop in one film */}
      <WideSection className="mb-20">
        <PageVideo
          src={`${MEDIA}/varv-film`}
          aspectRatio="16/9"
          priority
          alt="Animation of varv: a run arrives from the watch, takes its place in a twelve week plan, the coach compares heart rate with last time and adds a rep, the next workout is on the phone at 06:00, strength is logged, a trip moves the hard session to Friday, and a review comes every Monday"
          caption="Every run shapes the next."
        />
      </WideSection>

      {/* From a run to the next workout */}
      <MiddleSection className="mb-10 space-y-4">
        <SectionHeading>From a run to the next workout</SectionHeading>
        <P>
          Every run starts on my Apple Watch, gets logged in intervals.icu and
          ends up in my own database. Every morning a server processes the
          latest data, so each day&apos;s workout is planned from real numbers.
        </P>
        <P>
          A few minutes later Claude runs on its own, with no chat window open.
          It writes a note about yesterday and updates the coming week of
          workouts in Todoist, each at a time that fits my calendar. My
          readiness that morning can adjust the session slightly, but only in
          ways the training plan allows.
        </P>
      </MiddleSection>

      <WideSection className="mb-12">
        <Picture
          name="varv-steps"
          wide={{ width: 2240, height: 1140 }}
          phone={{ width: 1170, height: 2268 }}
          alt="One run in four steps. Run, from the watch: 10.2 km. Goal, fits your profile: twelve weeks in three phases, Base, Build and Race, with 3 weeks to race. Coach, personal AI advice: six reps at a heart rate 4 bpm lower than last time, so one more rep on Thursday. Plan, ready at 06:00: 9 km easy on the phone. A line leads back to the first step."
          caption="A run goes in. Tomorrow's plan comes out."
        />
      </WideSection>

      <MiddleSection className="mb-10">
        <P>
          When I&apos;m sick, tired, travelling or busy, I tell the coach in the
          Log. During the night it answers, and the plan adjusts by removing,
          moving or easing sessions in the current week.
        </P>
      </MiddleSection>

      <WideSection className="mb-20">
        <Picture
          name="varv-life"
          wide={{ width: 2240, height: 1200 }}
          phone={{ width: 1170, height: 1950 }}
          alt="The Log with Travel chosen, the coach's answer Threshold moves to Friday, and the week's plan: Thursday is now Rest, and Friday is Threshold, 11 km"
          caption="Travel is logged, and the hard session moves from Thursday to Friday."
        />
      </WideSection>

      {/* Keeping the coach's numbers honest */}
      <MiddleSection className="mb-20 space-y-4">
        <SectionHeading>Keeping the coach&apos;s numbers honest</SectionHeading>
        <P>
          An AI coach is only as good as the numbers it reads, so I kept the
          maths away from the model. All my training zones come from one profile
          file. Change it once, and every number downstream follows.
        </P>
        <P>
          Scripts build the weekly stats, and the app and Claude both quote them
          as they are. If a chart tries to do its own maths, an automated test
          fails.
        </P>
        <P>
          Every review follows the same four parts: the data, an analysis, a
          recommendation and the reasoning behind it.
        </P>
      </MiddleSection>

      {/* Letting it run without me */}
      <MiddleSection className="mb-20 space-y-4">
        <SectionHeading>Letting it run without me</SectionHeading>
        <P>
          The jobs run on a schedule with nobody watching. Each one has a fixed
          list of tools, a time limit and a budget, and the daily job can&apos;t
          edit files at all. If something breaks, I get a task telling me what.
          If a job never starts, I get a notification.
        </P>
        <P>
          The weekly stats should only ever come from a script. Writing that in
          Claude&apos;s instructions wasn&apos;t enough, so a hook, a small
          automatic check, now blocks any hand edit to them and points to the
          script that rebuilds them.
        </P>
      </MiddleSection>

      {/* The app */}
      <MiddleSection className="mb-10">
        <SectionHeading>The app</SectionHeading>
        <P>
          The app is where I look at all of it: the plan, every session,
          recovery, the reviews and the workout library. Gym sets I log there
          save straight to the database.
        </P>
      </MiddleSection>

      {/* The phone file shows only the middle phone, so the alt says both */}
      <WideSection className="mb-20">
        <Picture
          name="varv-app"
          wide={{ width: 2240, height: 1320 }}
          phone={{ width: 1170, height: 1812 }}
          alt="The varv app on a phone: today's threshold run with seven 3 minute reps and a heart rate never above 180 bpm. On wide screens two more phones stand beside it, with the week plan and the strength log with sets of back squat."
          caption="The week, the day and the set, all on one plan."
        />
      </WideSection>

      {/* Closer */}
      <MiddleSection className="mb-20 space-y-4">
        <SectionHeading>What I learned</SectionHeading>
        <P>
          A lot of varv is there to stop the coach from guessing. The biggest
          lesson was that a prompt only asks. If something has to happen every
          time, a hook or a test has to enforce it. Building everything around
          the prompt, like hooks, rules, tool lists and scheduled jobs, was a
          great way to learn how AI workflows are built. I get to redesign the
          system every time it lets me down, and that&apos;s the part I enjoy
          most.
        </P>
      </MiddleSection>
    </>
  );
}
