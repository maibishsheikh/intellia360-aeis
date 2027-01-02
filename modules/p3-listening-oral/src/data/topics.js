export const TOPICS = [
  {
    id: 'listening',
    num: 1,
    title: 'Listening Skills',
    subtitle: 'Lessons 1 – 5',
    description:
      'Listen carefully to short stories, everyday conversations, key details, multi-step instructions, story sequences, and audio passages.',
    color: '#6A3CF0',
    darkColor: '#4C1D95',
    softBg: '#F3EEFF',
    borderColor: '#C9B8FF',
    badgeTitle: 'Listening Explorer',
    emoji: '🎧',
    lessonIds: ['lesson-01', 'lesson-02', 'lesson-03', 'lesson-04', 'lesson-05'],
  },
  {
    id: 'speaking',
    num: 2,
    title: 'Speaking Skills',
    subtitle: 'Lessons 6 – 12',
    description:
      'Practise clear pronunciation, expressive reading aloud, picture descriptions, opinions, complete sentences, and polite conversations.',
    color: '#0F766E',
    darkColor: '#0B5B55',
    softBg: '#E6F6F4',
    borderColor: '#99E2D8',
    badgeTitle: 'Speaking Superstar',
    emoji: '🎤',
    lessonIds: [
      'lesson-06',
      'lesson-07',
      'lesson-08',
      'lesson-09',
      'lesson-10',
      'lesson-11',
      'lesson-12',
    ],
  },
];

export function getTopicById(topicId) {
  return TOPICS.find((t) => t.id === topicId) || TOPICS[0];
}
