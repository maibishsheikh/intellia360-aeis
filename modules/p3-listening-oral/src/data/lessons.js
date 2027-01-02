import { lesson01 } from '../lessons/listening/lesson01.js';
import { lesson02 } from '../lessons/listening/lesson02.js';
import { lesson03 } from '../lessons/listening/lesson03.js';
import { lesson04 } from '../lessons/listening/lesson04.js';
import { lesson05 } from '../lessons/listening/lesson05.js';
import { lesson06 } from '../lessons/speaking/lesson06.js';
import { lesson07 } from '../lessons/speaking/lesson07.js';
import { lesson08 } from '../lessons/speaking/lesson08.js';
import { lesson09 } from '../lessons/speaking/lesson09.js';
import { lesson10 } from '../lessons/speaking/lesson10.js';
import { lesson11 } from '../lessons/speaking/lesson11.js';
import { lesson12 } from '../lessons/speaking/lesson12.js';

export const LESSONS = [
  lesson01,
  lesson02,
  lesson03,
  lesson04,
  lesson05,
  lesson06,
  lesson07,
  lesson08,
  lesson09,
  lesson10,
  lesson11,
  lesson12,
];

export const LISTENING_LESSONS = LESSONS.filter((l) => l.topicId === 'listening');
export const SPEAKING_LESSONS = LESSONS.filter((l) => l.topicId === 'speaking');

export function getLessonById(lessonId) {
  return LESSONS.find((l) => l.id === lessonId) || LESSONS[0];
}
