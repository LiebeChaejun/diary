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
  diary: Diary | null;
  onClose: () => void;
}

export function DiaryDetail({ diary, onClose }: Props) {
  // diary가 null인 경우 아무것도 렌더링하지 않는다.
  if (!diary) return null;

  const emo = EMOTION_MAP[diary.emotion];
  const dateStr = new Date(diary.date).toLocaleDateString("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <span>{diary.title}</span>
          <button className="close-btn" onClick={onClose}>
            X
          </button>
        </div>
        <div className="detail-emotion">
          <span className="detail-emoji">{emo.emoji}</span>
          <span className="detail-emo-label">{emo.label}</span>
        </div>
        <p className="detail-date">{dateStr}</p>
        <hr className="detail-divider" />
        <p className="detail-content" style={{ whiteSpace: "pre-wrap" }}>
          {diary.content}
        </p>
      </div>
    </div>
  );
}
