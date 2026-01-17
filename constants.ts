
export const COLORS = {
  primary: '#6366F1', // Indigo
  secondary: '#F59E0B', // Amber
  accent: '#10B981', // Emerald
  softBlue: '#E0F2FE',
  softPink: '#FCE7F3',
  softYellow: '#FEF3C7',
  softGreen: '#D1FAE5',
};

export const DUMMY_CHART_DATA = {
  vocabulary: [
    { day: 'Mon', words: 12 },
    { day: 'Tue', words: 18 },
    { day: 'Wed', words: 15 },
    { day: 'Thu', words: 25 },
    { day: 'Fri', words: 30 },
    { day: 'Sat', words: 22 },
    { day: 'Sun', words: 35 },
  ],
  emotions: [
    { name: 'Happy', value: 45, color: '#10B981' },
    { name: 'Curious', value: 30, color: '#6366F1' },
    { name: 'Excited', value: 20, color: '#F59E0B' },
    { name: 'Pensive', value: 5, color: '#94A3B8' },
  ],
  engagement: [
    { name: 'Story', score: 85 },
    { name: 'Games', score: 92 },
    { name: 'Learn', score: 78 },
  ]
};

export const FEATURES = [
  {
    title: "Emotion-Aware",
    desc: "Cogni understands how you feel and cheers you up!",
    icon: "😊",
    color: "bg-pink-100",
  },
  {
    title: "Interactive Stories",
    desc: "You are the hero! Decide what happens next in every tale.",
    icon: "📖",
    color: "bg-blue-100",
  },
  {
    title: "Learning Games",
    desc: "Puzzles and word games that make school work fun!",
    icon: "🎮",
    color: "bg-green-100",
  },
  {
    title: "Safe & Friendly",
    desc: "A strictly moderated, kid-safe zone for exploring ideas.",
    icon: "🛡️",
    color: "bg-yellow-100",
  }
];
