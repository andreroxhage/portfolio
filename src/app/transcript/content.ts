// The Transcript landing page's text. Labels inside the parts of the app are the
// app's own words and stay in their section. Every claim is checked against the
// app's README and the 1.1.1 release notes (plans/2026-12-23-transcript-landing).

export const LINKS = {
  // Always the newest release's zip
  download: 'https://www.andreroxhage.com/api/download/transcript',
  story: 'https://www.andreroxhage.com/work/experiment/transcript',
  repo: 'https://github.com/andreroxhage/transcript',
  releases: 'https://github.com/andreroxhage/transcript/releases',
  install: 'https://github.com/andreroxhage/transcript#install',
} as const;

export const MEDIA = '/resource/projects/transcript/landing';

export const HERO = {
  title: 'Some\u00a0meetings can’t\u00a0leave the\u00a0room.',
  text: 'Transcript turns client meetings and interviews into text on your Mac, with who said what. Free and open source.',
  machine: 'Transcript’s recorder at 0:00, with a microphone and a Stop button',
} as const;

export const DOWNLOAD = {
  button: 'Download for Mac',
  needs: 'M1 Mac or newer, macOS 26 or later, about 4\u00a0GB free.',
  started: 'Transcript is downloading. macOS will block it the first time.',
  install: 'How to open it',
  touch: 'This is a Mac app. Open this page on your Mac to download it.',
} as const;

export const FILM = {
  label: 'The Transcript film',
  // In the first screen the film starts here, at 0:00 on the machine's own clock.
  // The seconds before it only show the page's headline. Full screen shows it all.
  // film-start.webp is this exact frame: make a new one if this changes.
  from: 6.3,
  play: 'Play the film',
  pause: 'Pause the film',
  playSound: 'Play the film with sound',
  soundOn: 'Turn sound on',
  soundOff: 'Turn sound off',
  full: 'Watch the film full screen, with sound',
  close: 'Close',
  failed: 'The film can’t load right now.',
  elsewhere: 'Watch it on my portfolio',
} as const;

export const SECTIONS = {
  who: {
    title: 'See who said what',
    text: 'Record a meeting or a call, or open a file. You get the text, split by speaker.',
  },
  named: {
    title: 'Name them once',
    text: 'Play a few words, type the name, and it changes everywhere in the transcript.',
  },
  projects: {
    title: 'Keep\u00a0projects apart',
    text: 'Each project has its own transcripts, vocabulary and rule for AI apps.',
  },
  mac: {
    title: 'It stays on your Mac',
    text: 'Your audio and transcripts stay there unless you let an online AI app read them. No account, and every transcript is a file you can open in Finder.',
  },
  anonymize: {
    title: 'Share it without the names',
    text: 'Make a copy where Lena becomes Person\u00a0A. Read it through before you send it.',
  },
  ai: {
    title: 'Your AI app reads what you allow',
    text: 'With the local MCP server, apps like Claude Code can search your transcripts. Choose Anonymized to keep the names out. Online apps send what they read to their own model.',
  },
} as const;

export const CHOICES = ['Off', 'Anonymized', 'All'] as const;

export const QUESTIONS: { q: string; a: string; install?: boolean }[] = [
  {
    q: 'What goes online?',
    a: 'Your text goes online only if you let an online AI app read it. The first time, Transcript downloads its models from Hugging Face, 1.6 to 3.1\u00a0GB for the speech model. That sends nothing about you or your audio. If you use Ollama, it downloads a model of its own.',
  },
  {
    q: 'Can it record a call?',
    a: 'Yes. It records your microphone and the sound your Mac plays, so no bot joins the call. Ask the others before you record.',
  },
  {
    q: 'Which languages does it know?',
    a: 'Swedish, English, Norwegian, Danish, Finnish, German, French, Spanish, Italian, Dutch and Polish, or let it detect the language. Swedish has its own model, from the National Library of Sweden.',
  },
  {
    q: 'Do I need Ollama?',
    a: 'Not for the text or the speakers. Summaries, anonymizing and suggested fixes need it. Ollama is a free app that runs AI models on your Mac.',
  },
  {
    q: 'Why does macOS warn me?',
    a: 'The app is signed, but Apple hasn’t checked it. You allow it once.',
    install: true,
  },
  {
    q: 'How do I update?',
    a: 'Quit Transcript, download it here again and replace the old one. Your library, projects and settings stay. macOS may ask you to allow it again.',
  },
];

export const FINALE = {
  title: 'Free, and yours to\u00a0keep.',
  story: 'Why and how I built it',
  storyText: 'Read it on my portfolio.',
} as const;

export const FOOTER = {
  made: 'Made by André Roxhage. Ludwig Cederberg helped by testing the app and trying out an iPhone version.',
  built:
    'Built on whisper.cpp, KB-Whisper, FluidAudio, pyannote and Silero VAD.',
} as const;

// What the app parts show. Made-up people and projects.
export const DEMO = {
  project: 'Meetings',
  otherProject: 'Personal Projects',
  anonymized:
    'In this copy, Fennmark is now Company A, Marcus is Person B and Lena is Person A.',
  turns: [
    {
      voice: 1,
      who: 'Lena',
      time: '0:00',
      text: 'Did the login fix make it into the release?',
    },
    {
      voice: 2,
      who: 'Marcus',
      time: '0:08',
      text: 'Not yet. It still fails on slow networks.',
    },
    {
      voice: 1,
      who: 'Lena',
      time: '0:10',
      text: 'Okay. What do we need to do to ship it on Thursday?',
    },
  ],
} as const;
