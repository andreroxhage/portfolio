'use client';

import { useState } from 'react';
import { IconBulb, IconUser } from '@tabler/icons-react';
import {
  DURATION,
  EASING,
  STAGGER,
  BUTTON_PRESS_SCALE,
} from '@/app/lib/motion';
import { experimentRegistry } from '@/app/data/experiments';
import { projectRegistry } from '@/app/data/projects';
import { previewGallery } from '@/app/data/preview';
import { galleryItemToGridItem } from '@/app/types';
import { Badge } from '@/components/ui/badge';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  DiagramChip,
  DiagramConnector,
  DiagramFanOut,
  DiagramFrame,
  DiagramGroup,
  DiagramNode,
} from '@/app/components/Diagram';
import ImageFader from '@/app/components/ImageFader';
import { ListRow } from '@/app/components/ListRow';
import MagneticWrapper from '@/app/components/MagneticWrapper';
import MobilePhotoCollage from '@/app/components/MobilePhotoCollage';
import { FilmHeader } from '@/app/components/FilmHeader';
import { FilmPlayer } from '@/app/components/FilmPlayer';
import { PageVideo } from '@/app/components/PageVideo';
import { ProgressiveMedia } from '@/app/components/ProgressiveMedia';
import ProjectBreadcrumb from '@/app/components/ProjectBreadcrumb';
import ProjectHeader from '@/app/components/ProjectHeader';
import {
  MiddleSection,
  ProjectImage,
  SectionHeading,
  WideSection,
} from '@/app/components/ProjectLayout';
import {
  DownloadLink,
  RepoCallout,
  RepoHeaderLink,
} from '@/app/components/RepoLink';
import IsometricStack from '@/app/components/SVGgraphics/IsometricStack';
import VideoLoadingAnimation from '@/app/components/VideoLoadingAnimation';
import WorkBreadcrumb from '@/app/components/WorkBreadcrumb';
import WorkNavigation from '@/app/components/WorkNavigation';
import ProjectCard from '@/app/components/projectHoverEffect/ProjectCard';
import ProjectCardDesktop from '@/app/components/projectHoverEffect/ProjectCardDesktop';
import {
  Block,
  ExternalLink,
  ItemList,
  Lead,
  P,
  SectionHeading as ProseSectionHeading,
  SubHeading,
} from '@/components/experiment/Prose';
import { Entry, Group, Section, Swatch } from './parts';

// Every class is written out in full so Tailwind builds it; the swatch reads
// the token through its class, so no colour value is typed here.
const semantic = [
  'bg-background',
  'bg-foreground',
  'bg-card',
  'bg-card-foreground',
  'bg-primary',
  'bg-primary-hover',
  'bg-primary-foreground',
  'bg-secondary',
  'bg-secondary-foreground',
  'bg-muted',
  'bg-muted-foreground',
  'bg-accent',
  'bg-accent-foreground',
  'bg-border',
  'bg-input',
  'bg-ring',
  'bg-surface-dark',
  'bg-surface-dark-card',
  'bg-surface-dark-elevated',
  'bg-surface-dark-foreground',
  'bg-surface-dark-muted',
  'bg-surface-footer',
];
const primaryScale = [
  'bg-primary-50',
  'bg-primary-100',
  'bg-primary-200',
  'bg-primary-300',
  'bg-primary-400',
  'bg-primary-500',
  'bg-primary-600',
  'bg-primary-700',
  'bg-primary-800',
  'bg-primary-900',
  'bg-primary-950',
];
const neutralScale = [
  'bg-neutral-25',
  'bg-neutral-50',
  'bg-neutral-100',
  'bg-neutral-200',
  'bg-neutral-300',
  'bg-neutral-400',
  'bg-neutral-500',
  'bg-neutral-600',
  'bg-neutral-700',
  'bg-neutral-800',
  'bg-neutral-900',
  'bg-neutral-950',
  'bg-neutral-975',
];
const chart = [
  'bg-chart-1',
  'bg-chart-2',
  'bg-chart-3',
  'bg-chart-4',
  'bg-chart-5',
];
const tokenName = (cls: string) => cls.replace('bg-', '--color-');

const typeRoles = [
  [
    'Display hero',
    'text-6xl md:text-8xl font-medium tracking-tighter leading-snug',
  ],
  [
    'Page title',
    'text-4xl md:text-6xl font-medium tracking-tighter leading-tight',
  ],
  [
    'Section heading',
    'text-2xl md:text-4xl font-medium tracking-tight leading-tight',
  ],
  [
    'Card title',
    'text-xl md:text-2xl font-medium tracking-tight leading-tight',
  ],
  ['Body', 'text-base md:text-lg font-normal tracking-normal leading-relaxed'],
  [
    'Small / meta',
    'text-xs md:text-sm font-normal tracking-normal leading-normal',
  ],
  ['Label', 'text-xs font-normal tracking-wide leading-normal'],
];

const radii = [
  ['Hairline', 'rounded-[2px] corner-squircle'],
  ['Small', 'rounded-[8px] corner-squircle'],
  ['Base', 'rounded-[12px] corner-squircle'],
  ['Medium', 'rounded-[20px] corner-squircle'],
  ['Large', 'rounded-[28px] corner-squircle'],
  ['XL', 'rounded-[40px] corner-squircle'],
  ['2XL', 'rounded-[50px] corner-squircle'],
  ['Pill', 'rounded-[140px] corner-squircle'],
  ['Circle', 'rounded-full'],
];

const sizes = [
  ['--max-width-2.5xl', 'max-w-2.5xl'],
  ['--container-8xl', 'max-w-8xl'],
];

const depth = [
  ['inset-shadow-border-glow', 'bg-surface-dark inset-shadow-border-glow'],
  ['shadow-customShadow', 'bg-card shadow-customShadow'],
  ['shadow-soft-edge', 'bg-card shadow-soft-edge'],
  ['shadow-soft-edge-hover', 'bg-card shadow-soft-edge-hover'],
];

const motionRows: [string, string][] = [
  ['DURATION.FAST', `${DURATION.FAST}s`],
  ['DURATION.MEDIUM', `${DURATION.MEDIUM}s`],
  ['DURATION.SLOW', `${DURATION.SLOW}s`],
  ['EASING.ENTER', `[${EASING.ENTER.join(', ')}]`],
  ['EASING.EXIT', `[${EASING.EXIT.join(', ')}]`],
  ['EASING.STANDARD', `[${EASING.STANDARD.join(', ')}]`],
  ['STAGGER.DELAY', `${STAGGER.DELAY}s`],
  ['BUTTON_PRESS_SCALE', `${BUTTON_PRESS_SCALE}`],
];

const project = projectRegistry[0];
const filmExperiment =
  experimentRegistry.find(e => e.experimentSlug === 'varv') ??
  experimentRegistry[0];
const gridItem = galleryItemToGridItem(previewGallery[0]);
const nav = [
  ['colour', 'Colour'],
  ['type', 'Type'],
  ['radius', 'Radius'],
  ['size', 'Size'],
  ['depth', 'Depth'],
  ['motion', 'Motion'],
  ['components', 'Components'],
];

function Swatches({ list }: { list: string[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {list.map(cls => (
        <Swatch key={cls} className={cls} name={tokenName(cls)} />
      ))}
    </div>
  );
}

export function Showcase() {
  const [cardOpen, setCardOpen] = useState(false);

  return (
    <main className="mx-auto max-w-7xl px-4 md:px-6 pt-32 pb-24 text-foreground">
      <header className="mb-16">
        <p className="text-xs tracking-wide text-muted-foreground">
          Dev only. 404 in production.
        </p>
        <h1 className="mt-2 text-4xl md:text-6xl font-medium tracking-tighter leading-tight">
          Design system
        </h1>
        <p className="mt-4 max-w-2xl text-base md:text-lg leading-relaxed text-muted-foreground">
          Every token and component in <code>DESIGN.md</code>, live. Rules live
          in the map; this page is for looking. Switch the theme with the toggle
          at the bottom right.
        </p>
        <nav
          aria-label="Sections"
          className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm"
        >
          {nav.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className="text-primary-800 dark:text-primary-500 hover:text-primary-900 dark:hover:text-primary-400 underline decoration-primary-300 underline-offset-4"
            >
              {label}
            </a>
          ))}
        </nav>
      </header>

      <Section
        id="colour"
        title="Colour"
        note="DESIGN.md section 3. Semantic tokens flip with the theme; scale steps do not."
      >
        <Group title="Semantic">
          <Swatches list={semantic} />
        </Group>
        <Group title="Primary scale">
          <Swatches list={primaryScale} />
        </Group>
        <Group title="Neutral scale">
          <Swatches list={neutralScale} />
        </Group>
        <Group title="Chart palette (data only)">
          <Swatches list={chart} />
        </Group>
        <Group title="Always dark (surface-lock-dark)">
          <div className="surface-lock-dark bg-surface-dark rounded-[20px] corner-squircle p-4 md:p-6">
            <Swatches
              list={[
                'bg-surface-dark-card',
                'bg-surface-dark-elevated',
                'bg-surface-dark-foreground',
                'bg-surface-dark-muted',
              ]}
            />
          </div>
        </Group>
      </Section>

      <Section
        id="type"
        title="Type"
        note="DESIGN.md section 4. One sans-serif family, Tailwind's own scale."
      >
        {typeRoles.map(([role, cls]) => (
          <div key={role} className="py-4 border-t border-border">
            <p className="text-xs tracking-wide text-muted-foreground">
              {role} · <code className="break-all">{cls}</code>
            </p>
            <p className={`mt-2 ${cls}`}>The interface steps back</p>
          </div>
        ))}
      </Section>

      <Section
        id="radius"
        title="Radius"
        note="DESIGN.md section 5. Each rectangular radius pairs with corner-squircle."
      >
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {radii.map(([name, cls]) => (
            <div key={name}>
              <div
                className={`h-24 bg-secondary border border-border ${cls}`}
              />
              <p className="mt-2 text-sm text-foreground">{name}</p>
              <code className="text-xs text-muted-foreground break-all">
                {cls}
              </code>
            </div>
          ))}
        </div>
      </Section>

      <Section
        id="size"
        title="Size"
        note="DESIGN.md section 6. Spacing is Tailwind's scale; these are the theme's own widths."
      >
        <div className="space-y-4">
          {sizes.map(([name, cls]) => (
            <div key={name}>
              <div className={`h-8 bg-secondary border border-border ${cls}`} />
              <code className="mt-2 block text-xs text-muted-foreground">
                {name} · {cls} (never wider than this page)
              </code>
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-2xl text-sm text-muted-foreground">
          By name only: the 3xl: breakpoint (--breakpoint-3xl), --font-sans (the
          font of this page), and the names DESIGN.md section 10 lists as not
          used: --animate-shimmer, --animate-aurora, --radius-4xl, --radius.
          html.theme-transition runs when the theme toggle flips.
        </p>
      </Section>

      <Section
        id="depth"
        title="Depth"
        note="DESIGN.md section 7. Flat is the default; elevation comes from surface colour."
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {depth.map(([name, cls]) => (
            <div key={name}>
              <div className={`h-24 rounded-[20px] corner-squircle ${cls}`} />
              <code className="mt-2 block text-xs text-muted-foreground">
                {name}
              </code>
            </div>
          ))}
          <div>
            <div className="h-24 rounded-[20px] corner-squircle overflow-hidden image-depth-outline">
              <ProjectImage
                src="/resource/lund.jpg"
                alt="A street in Lund"
                rounded={false}
              />
            </div>
            <code className="mt-2 block text-xs text-muted-foreground">
              image-depth-outline
            </code>
          </div>
        </div>
      </Section>

      <Section
        id="motion"
        title="Motion"
        note="DESIGN.md section 8. Values read from src/app/lib/motion.ts."
      >
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-10">
          {motionRows.map(([name, value]) => (
            <div
              key={name}
              className="flex justify-between gap-4 py-3 border-t border-border"
            >
              <dt>
                <code className="text-sm">{name}</code>
              </dt>
              <dd className="text-sm text-muted-foreground tabular-nums">
                {value}
              </dd>
            </div>
          ))}
        </dl>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <div className="video-shimmer h-24 rounded-[20px] corner-squircle" />
            <code className="mt-2 block text-xs text-muted-foreground">
              .video-shimmer
            </code>
          </div>
        </div>
      </Section>

      <Section
        id="components"
        title="Components"
        note="DESIGN.md section 9. Real components; a name without a frame cannot render alone on this page."
      >
        <Group title="Primitives — src/components/ui/">
          <Entry
            name="Badge"
            file="src/components/ui/badge.tsx"
            use="Small status label."
          >
            <div className="flex flex-wrap gap-2">
              <Badge>Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="destructive">Destructive</Badge>
              <Badge variant="outline">Outline</Badge>
            </div>
          </Entry>
          <Entry
            name="Breadcrumb"
            file="src/components/ui/breadcrumb.tsx"
            use="Breadcrumb parts."
          >
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="/work">Work</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>Design system</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </Entry>
          <Entry
            name="Button"
            file="src/components/ui/button.tsx"
            use="Button with variants."
          >
            <div className="flex flex-wrap items-center gap-3">
              <Button>Default</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="link">Link</Button>
              <Button variant="destructive">Destructive</Button>
              <Button size="sm">Small</Button>
              <Button size="lg">Large</Button>
              <Button size="icon" aria-label="Person">
                <IconUser size={16} />
              </Button>
            </div>
          </Entry>
          <Entry
            name="Card"
            file="src/components/ui/card.tsx"
            use="Card with header and footer."
          >
            <Card className="max-w-sm">
              <CardHeader>
                <CardTitle>Card title</CardTitle>
                <CardDescription>A short description.</CardDescription>
              </CardHeader>
              <CardContent className="text-sm">Card content.</CardContent>
              <CardFooter>
                <Button size="sm">Action</Button>
              </CardFooter>
            </Card>
          </Entry>
          <Entry
            name="Select"
            file="src/components/ui/select.tsx"
            use="Radix select."
          >
            <Select>
              <SelectTrigger className="w-48" aria-label="Theme">
                <SelectValue placeholder="Pick a theme" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="light">Light</SelectItem>
                <SelectItem value="dark">Dark</SelectItem>
              </SelectContent>
            </Select>
          </Entry>
          <Entry
            name="Separator"
            file="src/components/ui/separator.tsx"
            use="Divider line."
          >
            <Separator />
          </Entry>
          <Entry name="Tabs" file="src/components/ui/tabs.tsx" use="Tabs.">
            <Tabs defaultValue="one" className="max-w-sm">
              <TabsList>
                <TabsTrigger value="one">One</TabsTrigger>
                <TabsTrigger value="two">Two</TabsTrigger>
              </TabsList>
              <TabsContent value="one" className="text-sm">
                First panel.
              </TabsContent>
              <TabsContent value="two" className="text-sm">
                Second panel.
              </TabsContent>
            </Tabs>
          </Entry>
        </Group>

        <Group title="Shared components — src/app/components/">
          <Entry
            name="DiagramFrame, DiagramChip, DiagramNode, DiagramConnector, DiagramGroup, DiagramFanOut"
            file="src/app/components/Diagram/index.tsx"
            use="Flow diagrams in experiment pages, with you and agent tones."
          >
            <DiagramFrame
              label="Example flow"
              caption="A caption under the diagram"
            >
              <div className="flex flex-col items-center">
                <DiagramChip tone="you" icon={IconUser}>
                  You
                </DiagramChip>
                <DiagramConnector label="asks" />
                <DiagramNode
                  step={1}
                  icon={IconBulb}
                  title="Brainstorming"
                  detail="an agent proposes options"
                />
                <DiagramConnector label="I pick" tone="you" />
                <DiagramGroup label="Agents" icon={IconBulb}>
                  <DiagramFanOut lanes={['One', 'Two', 'Three']} />
                </DiagramGroup>
              </div>
            </DiagramFrame>
          </Entry>
          <Entry
            name="ImageFader"
            file="src/app/components/ImageFader.js"
            use="Cross-fading image set inside project cards."
          >
            <div className="max-w-md">
              <ImageFader images={project.imageFader} alt={project.title} />
            </div>
          </Entry>
          <Entry
            name="ListRow"
            file="src/app/components/ListRow.tsx"
            use="Link row with a title and a description."
          >
            <ListRow
              title={project.title}
              description={project.subtitle}
              href={`/work/project/${project.projectSlug}`}
            />
          </Entry>
          <Entry
            name="MagneticWrapper"
            file="src/app/components/MagneticWrapper.js"
            use="Makes its child follow the pointer a little."
          >
            <MagneticWrapper>
              <Button>Hover me</Button>
            </MagneticWrapper>
          </Entry>
          <Entry
            name="MobilePhotoCollage"
            file="src/app/components/MobilePhotoCollage.js"
            use="Photo stack on the mobile home page. Hidden from md up, so the frame is empty on desktop."
          >
            <div className="max-w-sm">
              <MobilePhotoCollage />
            </div>
          </Entry>
          <Entry
            name="FloatingNav"
            file="src/app/components/Navbar/FloatingNav.tsx"
            use="The glass navigation pill; always dark. Rendered by the root layout at the top of this page."
          />
          <Entry
            name="OceanTransition, OceanTransitionLoader"
            file="src/app/components/OceanTransition/"
            use="three.js ocean section on the home page. A full-page scroll scene; see /."
          />
          <Entry
            name="PhotoCollage"
            file="src/app/components/PhotoCollage/PhotoCollage.tsx"
            use="Hand-placed photo collage on desktop. Scroll-driven; see / at desktop width."
          />
          <Entry
            name="ProgressiveMedia"
            file="src/app/components/ProgressiveMedia.tsx"
            use="Image or video that loads blur-up."
          >
            <ProgressiveMedia
              imageSrc="/resource/lund.jpg"
              imageAlt="A street in Lund"
              aspectRatio="3/2"
              rounded
              className="max-w-md"
            />
          </Entry>
          <Entry
            name="FilmHeader, FilmPlayer"
            file="src/app/components/FilmHeader.tsx"
            use="Header of an experiment page that opens with a film, and the film's player. The sound button shows only when the film has sound."
          >
            <FilmHeader experiment={filmExperiment}>
              <FilmPlayer
                videoSrc="/resource/projects/varv/varv-film.mp4"
                poster="/resource/projects/varv/varv-film-poster.webp"
                sound={false}
                className="bg-clip-padding"
                alt="The varv film"
              />
            </FilmHeader>
          </Entry>
          <Entry
            name="PageVideo"
            file="src/app/components/PageVideo.tsx"
            use="Looping clip with a caption on a content page. One MP4 per theme with themed; posters only with reduced motion."
          >
            <div className="max-w-md">
              <PageVideo
                src="/resource/projects/transcript/naming"
                aspectRatio="16/10"
                alt="Typing a name for a speaker in Transcript"
                caption="A caption under the clip."
              />
            </div>
          </Entry>
          <Entry
            name="ProjectBreadcrumb"
            file="src/app/components/ProjectBreadcrumb.tsx"
            use="Breadcrumb on the shadcn primitive."
          >
            <ProjectBreadcrumb title={project.title} />
          </Entry>
          <Entry
            name="ProjectHeader"
            file="src/app/components/ProjectHeader.tsx"
            use="Title block of a project page, with the brand title colour."
          >
            <ProjectHeader project={project} />
          </Entry>
          <Entry
            name="MiddleSection, WideSection, SectionHeading, ProjectImage"
            file="src/app/components/ProjectLayout.tsx"
            use="Layout parts for detail-page content."
          >
            <WideSection>
              <ProjectImage
                src="/resource/lund.jpg"
                alt="A street in Lund"
                size="md"
                caption="ProjectImage with a caption"
              />
            </WideSection>
            <MiddleSection>
              <SectionHeading>SectionHeading</SectionHeading>
              <p className="text-base leading-relaxed">
                MiddleSection holds the reading column.
              </p>
            </MiddleSection>
          </Entry>
          <Entry
            name="ProjectsPageContent"
            file="src/app/components/ProjectsPageContent.tsx"
            use="Old projects page body. Not imported; a whole page."
          />
          <Entry
            name="QueryProvider"
            file="src/app/components/QueryProvider.tsx"
            use="React Query provider in the root layout. Nothing to see."
          />
          <Entry
            name="RepoHeaderLink, RepoCallout, DownloadLink"
            file="src/app/components/RepoLink.tsx"
            use="Link to a GitHub repository: next to a title, or as a callout. DownloadLink is the primary Download button an experiment header shows when its registry entry has download."
          >
            <div className="flex flex-col gap-4">
              <RepoHeaderLink url="https://github.com/andreroxhage" />
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <DownloadLink
                    href="/api/download/transcript"
                    label="Download for Mac"
                    appName="Transcript"
                  />
                  <RepoHeaderLink url="https://github.com/andreroxhage/transcript" />
                </div>
                <p className="text-sm text-surface-dark-muted">
                  Mac with Apple silicon · macOS 26 or later
                </p>
              </div>
              <RepoCallout url="https://github.com/andreroxhage" />
            </div>
          </Entry>
          <Entry
            name="IsometricStack"
            file="src/app/components/SVGgraphics/IsometricStack.tsx"
            use="Isometric card stack with a spring hover."
          >
            <div className="max-w-md">
              <IsometricStack />
            </div>
          </Entry>
          <Entry
            name="SimpleList"
            file="src/app/components/SimpleList.tsx"
            use="The list on /work. A whole page; see /work."
          />
          <Entry
            name="ThemeToggle"
            file="src/app/components/ThemeToggle.tsx"
            use="Light and dark switch. Rendered by the root layout, bottom right of this page from md up."
          />
          <Entry
            name="VideoLoadingAnimation"
            file="src/app/components/VideoLoadingAnimation.tsx"
            use="Video loading placeholder."
          >
            <div className="relative h-40 max-w-md">
              <VideoLoadingAnimation />
            </div>
          </Entry>
          <Entry
            name="WebGLCanvas, WebGLCanvasLoader"
            file="src/app/components/WebGLCanvas/"
            use="Topographic lines in the hero. A full-section WebGL scene; see /."
          />
          <Entry
            name="WorkBreadcrumb"
            file="src/app/components/WorkBreadcrumb.tsx"
            use="Back link on detail pages."
          >
            <WorkBreadcrumb title={project.title} tags={project.tags} />
          </Entry>
          <Entry
            name="WorkNavigation"
            file="src/app/components/WorkNavigation.tsx"
            use="Previous and next links between detail pages."
          >
            <WorkNavigation currentSlug={project.projectSlug} />
          </Entry>
          <Entry
            name="ZoomParallax"
            file="src/app/components/ZoomParallax/ZoomParallax.js"
            use="Scroll-driven zoom; legacy. Needs a full scroll track."
          />
          <Entry
            name="ProjectCard"
            file="src/app/components/projectHoverEffect/ProjectCard.tsx"
            use="Mobile project card."
          >
            <ProjectCard item={gridItem} />
          </Entry>
          <Entry
            name="ProjectCardDesktop"
            file="src/app/components/projectHoverEffect/ProjectCardDesktop.tsx"
            use="Desktop project card. Click to expand."
          >
            <ProjectCardDesktop
              item={gridItem}
              isExpanded={cardOpen}
              onClick={() => setCardOpen(o => !o)}
            />
          </Entry>
          <Entry
            name="ProjectsGrid"
            file="src/app/components/projectHoverEffect/ProjectsGrid.tsx"
            use="Home project grid with a hover preview. A whole section; see / at desktop width."
          />
        </Group>

        <Group title="Experiment prose — src/components/experiment/">
          <Entry
            name="Lead, P, SectionHeading, SubHeading, Block, ItemList, ExternalLink"
            file="src/components/experiment/Prose.tsx"
            use="Text parts for the short-form experiment pages."
          >
            <Lead>Lead: the opening line of an experiment page.</Lead>
            <P>
              P: a body paragraph with an{' '}
              <ExternalLink href="https://example.com">
                ExternalLink
              </ExternalLink>
              .
            </P>
            <ProseSectionHeading>SectionHeading</ProseSectionHeading>
            <SubHeading>SubHeading</SubHeading>
            <Block title="Block">A titled block of text.</Block>
            <ItemList
              items={[
                { title: 'First', body: 'ItemList entry.' },
                { title: 'Second', body: 'Another entry.' },
              ]}
              columns={2}
            />
          </Entry>
        </Group>

        <Group title="Home sections — src/app/sections/">
          <Entry
            name="AtWorkSection"
            file="src/app/sections/AtWorkSection.tsx"
            use="“At work” introduction. A whole section; see /."
          />
          <Entry
            name="ElsewhereSection"
            file="src/app/sections/ElsewhereSection.tsx"
            use="“Elsewhere” introduction. A whole section; see /."
          />
          <Entry
            name="Footer"
            file="src/app/sections/Footer.js"
            use="Footer with links and back-to-top. A whole section; see /."
          />
          <Entry
            name="HeroSection"
            file="src/app/sections/HeroSection.tsx"
            use="Hero with WebGL lines and a photo. A whole section; see /."
          />
          <Entry
            name="RecentProjects"
            file="src/app/sections/RecentProjects.tsx"
            use="Wraps ProjectsGrid. A whole section; see /."
          />
        </Group>
      </Section>
    </main>
  );
}
