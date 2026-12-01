export const friends = [
  {
    name: "Doraemon",
    label: "The friend from the future",
    initial: "D",
    tone: "blue",
    icon: "bell",
    description:
      "A pocket full of wonders. A heart even bigger. Doraemon always finds a way to turn Nobita’s impossible days into unforgettable adventures.",
    quote: "The best gadget? A friend who believes in you.",
  },
  {
    name: "Shizuka",
    label: "A little kindness, every day",
    initial: "S",
    tone: "pink",
    icon: "music",
    description:
      "Thoughtful, bright, and always ready to lend a hand. Shizuka reminds Nobita that small acts of kindness can make the biggest difference.",
    quote: "Every adventure is better with a kind heart.",
  },
  {
    name: "Gian",
    label: "A big voice. A bigger heart.",
    initial: "G",
    tone: "orange",
    icon: "mic",
    description:
      "Loud songs, bold dreams, and an unmistakable presence. Beneath Gian’s tough exterior is a loyal friend who shows up when it matters.",
    quote: "Real friends stand together when things get tough.",
  },
  {
    name: "Suneo",
    label: "Never a dull moment",
    initial: "S",
    tone: "mint",
    icon: "sparkles",
    description:
      "A storyteller with a flair for the extraordinary. Suneo brings a little mischief, a little style, and plenty of surprises to the gang.",
    quote: "There’s always another story waiting to happen.",
  },
] as const;
export const wonders = [
  {
    name: "Anywhere Door",
    icon: "door",
    color: "pink",
    text: "Open the door to your next daydream.",
    result:
      "The door opens onto a quiet hill in Japan. The grass is soft, the sky is endless, and your friends are waiting with a picnic.",
  },
  {
    name: "Take-copter",
    icon: "wind",
    color: "blue",
    text: "A little lift. A whole new perspective.",
    result:
      "Up, up, and away! The rooftops turn tiny beneath your feet. Nobita waves from a passing cloud. Today, the sky belongs to you.",
  },
  {
    name: "Time Machine",
    icon: "clock",
    color: "mint",
    text: "Some memories are worth visiting again.",
    result:
      "You arrive on a warm afternoon after school. There’s no homework due tomorrow, your favorite show is about to start, and someone just called you outside to play.",
  },
] as const;
export const notes = [
  "You don’t have to be the best at everything to be someone’s favorite person.",
  "A difficult day isn’t the end of your story. Tomorrow still has room for a little magic.",
  "Being kind is a superpower. And you don’t need a gadget for that.",
  "Some of the biggest adventures begin with a small, brave step.",
];
export function nextNote(current: number) {
  return (current + 1) % notes.length;
}
export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} · Nobita’s World` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} · Nobita’s World` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
