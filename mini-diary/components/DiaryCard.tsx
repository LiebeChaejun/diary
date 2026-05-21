import React from "react";
import type { Diary } from "../types/dairy";

const EMOTION_MAP = {
  joy: { emoji: "😊", label: "기쁨" },
  sad: { emoji: "😢", label: "슬픔" },
  surprise: { emoji: "😲", label: "놀람" },
  angry: { emoji: "😡", label: "화남" },
  neutral: { emoji: "😐", label: "보통" },
  etc: { emoji: "🤔", label: "기타" },
};

interface Props {
  diary: Diary;
  onClick: (diary: Diary) => void;
}

export function DiaryCard({ diary, onClick }: Props) {
  const emo = EMOTION_MAP[diary.emotion];
  const dateStr = new Date(diary.date).toLocaleDateString("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="diary-card" onClick={() => onClick(diary)}>
      <div className="card-top">
        <span className="card-title">{diary.title}</span>
        <span className="card-emoji">{emo.emoji}</span>
      </div>
      <p className="card-body">{diary.content}</p>
      <p className="card-date">{dateStr}</p>
    </div>
  );
}
