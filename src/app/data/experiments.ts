import type { ExperimentMeta } from '@/app/types';

export const experimentRegistry: ExperimentMeta[] = [
  {
    id: 'i9',
    experimentSlug: 'transcript',
    title: 'Transcript',
    subtitle:
      "An offline transcription app I designed for meetings I can't upload.",
    previewSubtitle:
      'Client meetings and research interviews should never leave my Mac. So I designed my own transcription app around how I do research, and shipped it one written plan at a time',
    date: '2026',
    tags: ['Design Engineering', 'On-device AI'],
    // The launch film, the same R2 video as the page header
    videoIdentifier: 'transcript-film',
    posterImage: '/resource/projects/transcript/film-poster.webp',
    repoUrl: 'https://github.com/andreroxhage/transcript',
    download: {
      label: 'Download for Mac',
    },
    order: 0,
    type: 'experiment',
    showInPreview: true,
  },
  {
    id: 'i2',
    experimentSlug: 'malmo-museum-3d-map',
    title: 'Malmö museum 3D map',
    subtitle: 'Interactive 3D wayfinding for museum visitors.',
    previewSubtitle:
      'Museum maps are flat and confusing. This concept reimagines wayfinding with an interactive 3D navigator that helps visitors explore exhibits spatially',
    date: '2025',
    posterImage: '/resource/projects/i2_poster.jpg',
    tags: ['Interaction Design', 'Spatial UX'],
    order: 8,
    type: 'experiment',
    hidden: true,
    showInPreview: false,
  },
  {
    id: 'i3',
    experimentSlug: 'readiness',
    title: 'Readiness',
    subtitle: 'HRV-based recovery tracking built with SwiftUI.',
    previewSubtitle:
      "Knowing whether you're overtrained or ready for a workout shouldn't be a guess. This SwiftUI project uses HRV data from Apple Health to help you understand your body's response to stress and activity",
    date: '2025',
    posterImage: '/resource/projects/i3_poster.jpg',
    tags: ['iOS Engineering', 'Health Tech'],
    order: 3,
    type: 'experiment',
    showInPreview: false,
    hidden: true,
  },
  {
    id: 'i4',
    experimentSlug: 'meal-planning-agents',
    title: 'Meal planning with AI agents',
    subtitle: 'Agents plan our meals, from recipes to grocery cart.',
    previewSubtitle:
      'Planning a week of food used to take me an hour. Now Claude Code agents research the recipes and write the shopping list, and I make the decisions',
    date: '2026',
    posterImage: '/resource/projects/meal-planning-agents-preview.webp',
    tags: ['System Design', 'Automation'],
    repoUrl: 'https://github.com/andreroxhage/meal-prep-agents',
    order: 2,
    type: 'experiment',
    showInPreview: false,
  },
  {
    id: 'i5',
    experimentSlug: 'varv',
    title: 'Varv',
    subtitle: 'An AI coach that adjusts my training every morning.',
    previewSubtitle:
      'An AI running coach that keeps a marathon plan in step with real training. Every morning it reads the latest runs, adjusts the week ahead and sends the next workouts to the phone',
    date: '2025 – 2026',
    // The film, the same R2 video as the page header
    videoIdentifier: 'varv-film',
    posterImage: '/resource/projects/varv/varv-film-poster.webp',
    tags: ['System Design', 'Agentic AI'],
    order: 4,
    type: 'experiment',
  },
  {
    id: 'i6',
    experimentSlug: 'spotify-events',
    title: 'Spotify events',
    subtitle: 'Turning event invitations into personalized music experiences.',
    previewSubtitle:
      'What if event invitations felt like Spotify Wrapped? This concept turns invites into personalized music experiences, using data and design to build excitement before the party even starts',
    date: '2025',
    videoIdentifier: 'spotify-events',
    posterImage: '/resource/projects/p4_poster.jpg',
    tags: ['UX Research', 'Consumer Product'],
    order: 5,
    type: 'experiment',
  },
  {
    id: 'i7',
    experimentSlug: 'usability-evaluation-of-microsoft-teams-calendar-feature',
    title: 'Usability evaluation',
    subtitle: 'Finding the friction in Microsoft Teams calendar.',
    previewSubtitle:
      "Where does Microsoft Teams' free calendar fall short? Through hands-on testing with new users, this evaluation uncovers friction points and offers practical improvements for scheduling and RSVP tracking",
    date: '2024',
    videoIdentifier: 'usability-evaluation-of-microsoft-teams-calendar-feature',
    posterImage: '/resource/projects/p1_poster.jpg',
    tags: ['UX Research', 'Productivity Tools'],
    order: 6,
    type: 'experiment',
    hidden: true,
    showInPreview: false,
  },
  {
    id: 'i8',
    experimentSlug: 'login-experience-in-vr',
    title: 'Login experience in VR',
    subtitle: 'A novel login method that keeps you in the action.',
    previewSubtitle:
      "Typing passwords in VR breaks immersion. This project introduces Scroll Select Authentication, a novel login method designed for GAIM's VR shooting platform that keeps users in the action",
    date: '2024',
    videoIdentifier: 'login-experience-in-vr',
    posterImage: '/resource/projects/p2_poster.jpg',
    tags: ['UX Research', 'Spatial UX'],
    order: 7,
    type: 'experiment',
    hidden: true,
    showInPreview: false,
  },
];

// Backward-compatible alias for existing consumers (ProjectsGrid, etc.)
export const experiments = experimentRegistry;
