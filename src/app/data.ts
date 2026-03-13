export type LessonType = 'concept' | 'example' | 'practice' | 'quiz';

export interface LessonContent {
  id: string;
  type: LessonType;
  title: string;
  description?: string;
  content?: string[];
  options?: string[];
  correctOption?: number;
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  type: 'video' | 'reading' | 'interactive';
  status: 'locked' | 'available' | 'completed';
  contentBlocks: LessonContent[];
}

export interface Module {
  id: string;
  title: string;
  description: string;
  lessons: Lesson[];
}

export interface Topic {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  color: string;
  modules: Module[];
  progress: number;
}

export const topicsData: Topic[] = [
  {
    id: "ui-design",
    title: "UI Design Principles",
    subtitle: "Master visual harmony",
    description: "Learn the foundational principles of user interface design, from color theory to typography.",
    iconName: "Palette",
    color: "#F5AFAF",
    progress: 35,
    modules: [
      {
        id: "ui-m1",
        title: "Module 1: Visual Hierarchy",
        description: "Understanding how to guide the user's eye.",
        lessons: [
          {
            id: "l1",
            title: "The Power of Scale",
            duration: "5 min",
            type: "reading",
            status: "completed",
            contentBlocks: [
              { id: "cb1", type: "concept", title: "Scale dictates importance", content: ["Larger elements immediately draw attention.", "Use scale to differentiate between primary content (like headers) and secondary details."] },
              { id: "cb2", type: "example", title: "Real-world scale", content: ["Think of a newspaper headline versus the article text."] },
              { id: "cb3", type: "quiz", title: "Knowledge Check", description: "Which element should generally be the largest on a mobile screen?", options: ["The primary call to action", "The copyright text", "The secondary navigation"], correctOption: 0 }
            ]
          },
          {
            id: "l2",
            title: "Using White Space",
            duration: "8 min",
            type: "interactive",
            status: "completed",
            contentBlocks: [
              { id: "cb4", type: "concept", title: "Breathing Room", content: ["White space (or negative space) isn't empty space; it's a powerful design tool."] },
              { id: "cb5", type: "practice", title: "Identify the margin", description: "Select the option with better white space balance.", options: ["Option A (Cramped)", "Option B (Balanced)"], correctOption: 1 }
            ]
          },
          {
            id: "l3",
            title: "Color Contrast",
            duration: "10 min",
            type: "reading",
            status: "available",
            contentBlocks: [
              { id: "cb6", type: "concept", title: "Accessibility First", content: ["High contrast ensures readability for everyone.", "WCAG guidelines recommend a 4.5:1 ratio for normal text."] },
              { id: "cb7", type: "quiz", title: "Contrast Rule", description: "What is the minimum recommended contrast ratio for standard text?", options: ["2.1:1", "3.0:1", "4.5:1"], correctOption: 2 }
            ]
          }
        ]
      },
      {
        id: "ui-m2",
        title: "Module 2: Typography",
        description: "Choosing and pairing fonts effectively.",
        lessons: [
          {
            id: "l4",
            title: "Serif vs Sans-Serif",
            duration: "6 min",
            type: "reading",
            status: "locked",
            contentBlocks: []
          },
          {
            id: "l5",
            title: "Font Weights & Styles",
            duration: "7 min",
            type: "video",
            status: "locked",
            contentBlocks: []
          }
        ]
      }
    ]
  },
  {
    id: "flutter-dev",
    title: "Flutter Fundamentals",
    subtitle: "Build native mobile apps",
    description: "Dive into Dart programming and Flutter widgets to create beautiful, fast mobile applications.",
    iconName: "Smartphone",
    color: "#B4C5E4", // A soft blue to contrast with the pink, but still pastel
    progress: 10,
    modules: [
      {
        id: "fl-m1",
        title: "Module 1: Dart Basics",
        description: "The language behind Flutter.",
        lessons: [
          {
            id: "fl-l1",
            title: "Variables & Types",
            duration: "12 min",
            type: "reading",
            status: "completed",
            contentBlocks: [
              { id: "fcb1", type: "concept", title: "Strongly Typed", content: ["Dart is a statically typed language.", "Use 'String', 'int', or 'var' for inference."] }
            ]
          },
          {
            id: "fl-l2",
            title: "Functions & Scope",
            duration: "15 min",
            type: "interactive",
            status: "available",
            contentBlocks: [
              { id: "fcb2", type: "concept", title: "First-class Functions", content: ["Functions can be assigned to variables or passed as arguments."] }
            ]
          }
        ]
      }
    ]
  }
];

export const achievements = [
  { id: "a1", title: "First Steps", description: "Completed your first lesson", icon: "Award", unlocked: true },
  { id: "a2", title: "Quiz Master", description: "Scored 100% on 3 quizzes", icon: "Star", unlocked: true },
  { id: "a3", title: "Seven Day Streak", description: "Learned for 7 days in a row", icon: "Flame", unlocked: false },
  { id: "a4", title: "UI Scholar", description: "Completed the UI Design module", icon: "BookOpen", unlocked: false },
];
