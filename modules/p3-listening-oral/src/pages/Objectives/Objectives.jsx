import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { LISTENING_LESSONS, SPEAKING_LESSONS } from '../../data/lessons.js';
import { OwlCompanionBar } from '../../components/OwlMascot/OwlMascot.jsx';

export default function Objectives({ muted, onOpenLessons }) {
  const sections = [
    { title: 'Topic 1 · Listening Skills (Lessons 1–5)', color: '#6A3CF0', list: LISTENING_LESSONS },
    { title: 'Topic 2 · Speaking Skills (Lessons 6–12)', color: '#0F766E', list: SPEAKING_LESSONS },
  ];

  return (
    <div style={{ maxWidth: 980, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 18 }}>
      <OwlCompanionBar
        mood="explaining"
        message="Here are all twelve listening and speaking skills you will master! Every lesson includes an Introduction mini-game, a 4-scene animated Story, and 6 Practice challenges."
        autoPlay={true}
        muted={muted}
        resetKey="p3-objectives"
        accentColor="#6a3cf0"
      />

      {sections.map((sec) => (
        <div key={sec.title} className="learn-card" style={{ padding: 22 }}>
          <div style={{ fontSize: 13, fontWeight: 800, color: sec.color, textTransform: 'uppercase', marginBottom: 4 }}>
            Curriculum Goals
          </div>
          <h2 className="lesson-heading" style={{ marginBottom: 14 }}>{sec.title}</h2>
          <div className="grid-2" style={{ gap: 12 }}>
            {sec.list.map((lesson) => (
              <div
                key={lesson.id}
                style={{
                  padding: 15,
                  borderRadius: 16,
                  background: `${lesson.color}0d`,
                  border: `1.5px solid ${lesson.color}30`,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                }}
              >
                <div style={{ fontSize: 13.5, fontWeight: 800, color: lesson.color }}>
                  Lesson {lesson.num} · {lesson.title}
                </div>
                {lesson.objectives.map((obj) => (
                  <div key={obj} style={{ display: 'flex', alignItems: 'flex-start', gap: 7, fontSize: 14 }}>
                    <CheckCircle2 size={15} color={lesson.color} style={{ flexShrink: 0, marginTop: 3 }} />
                    <span style={{ fontWeight: 700 }}>{obj}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button type="button" className="btn-main" onClick={onOpenLessons}>
          <span>Explore All 12 Lessons</span>
          <ArrowRight size={17} />
        </button>
      </div>
    </div>
  );
}
