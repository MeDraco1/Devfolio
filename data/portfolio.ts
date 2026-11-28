export type Project = {
  number: string;
  visual: "game" | "type" | "vision" | "music";
  name: string;
  category: string;
  description: string;
  technologies: string[];
};

export const portfolio = {
  name: "Draco",
  title: "Full-Stack Developer",
  shortIntroduction:
    "I build software across web applications, games, and desktop tools, with a focus on understanding the systems behind them.",
  introduction:
    "I’m an independent developer with a broad interest in software. My work so far includes a 2D game engine, a font-design tool, and an object-detection prototype.",
  approach:
    "I learn by building. I begin with a focused prototype, identify what needs to improve, and refine it step by step.",
  socialProfiles: [
    { label: "GitHub", username: "Medraco1", url: "https://github.com/Medraco1" },
    { label: "X", username: "Dracogamer32", url: "https://x.com/Dracogamer32" },
  ],
  focusAreas: ["Web applications", "Games & desktop tools", "Computer vision"],
  skillGroups: [
    { title: "Web", items: ["HTML", "CSS", "JavaScript", "TypeScript", "React"] },
    {
      title: "Languages & data",
      items: ["C++", "C#", "Java", "Kotlin", "Python", "SQL"],
    },
    {
      title: "Project areas",
      items: [
        "Web applications",
        "Desktop software",
        "Game development",
        "Computer vision",
      ],
    },
  ],
  projects: [
    {
      number: "01",
      visual: "game",
      name: "2D Game Engine",
      category: "Game development",
      description:
        "I developed this 2D game engine in C++ and SDL to explore the systems that bring a game together.",
      technologies: ["C++", "SDL"],
    },
    {
      number: "02",
      visual: "type",
      name: "Font Design Tool",
      category: "Creative software",
      description:
        "A desktop tool for designing typefaces and previewing them in context.",
      technologies: [],
    },
    {
      number: "03",
      visual: "vision",
      name: "Object Detection Application",
      category: "Computer vision",
      description:
        "A real-time prototype that identifies selected objects in images.",
      technologies: [],
    },
    {
      number: "04",
      visual: "music",
      name: "Music Editor",
      category: "Audio software",
      description:
        "A music-editing workspace for arranging tracks, refining audio, and reviewing edits with clear visual feedback.",
      technologies: [],
    },
  ] satisfies Project[],
};
