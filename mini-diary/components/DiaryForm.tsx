import { useState, useEffect } from "react";
import type { Emotion } from "../types/dairy";

// 감정 목록을 배열로 정의(루프로 렌더링하기 위해)
const EMOTIONS = [
  { key: "joy" as Emotion, emoji: "😊", label: "기쁨" },
  { key: "sad" as Emotion, emoji: "😢", label: "슬픔" },
  { key: "surprise" as Emotion, emoji: "😲", label: "놀람" },
  { key: "neutral" as Emotion, emoji: "😐", label: "보통" },
  { key: "etc" as Emotion, emoji: "🤔", label: "기타" },
];

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: { title: string; content: string; emotion: Emotion }) => void;
}

export function DiaryForm({ isOpen, onClose, onSave }: Props) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [emotion, setEmotion] = useState<Emotion | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setTitle("");
      setContent("");
      setEmotion(null);
    }
  }, [isOpen]);

  const handleSave = () => {
    if (!title.trim()) return alert("제목을 입력해주세요!");
    if (!content.trim()) return alert("내용을 입력해주세요!");
    if (!emotion) return alert("감정을 선택해주세요!");

    onSave({ title, content, emotion });
    onClose();
  };

  // 모달이 닫혀 있으면 아예 렌더링 안함
  if (!isOpen) return null;

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        {/* {제목, 감정 선택, 내용 입력 UI} */}
        <div className="modal-header">
          <h2>새 일기 쓰기</h2>
          <button className="close-btn" onClick={onClose}>
            X
          </button>
        </div>

        {/* 제목 입력 */}
        <div className="form-group">
          <label htmlFor="diary-title">제목</label>
          <input
            id="diary-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="오늘 하루를 한마디로 정리해주세요."
            maxLength={50}
          />
        </div>

        <div className="form-group">
          <label>오늘의 감정</label>
          <div className="emotion-grid">
            {EMOTIONS.map((emo) => (
              <button
                key={emo.key}
                className={`emotion-btn ${emotion === emo.key ? "active" : ""}`}
                onClick={() => setEmotion(emo.key)}
                type="button"
              >
                <span>{emo.emoji}</span>
                <span>{emo.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* 내용 입력 */}
        <div className="form-group">
          <label htmlFor="diary-content">내용</label>
          <textarea
            id="diary-content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="오늘은 어떤 하루였나요?"
            rows={5}
          ></textarea>
        </div>
        <div className="modal-footer">
          <button className="btn-cancel" onClick={onClose}>
            취소
          </button>
          <button className="btn-save" onClick={handleSave}>
            저장
          </button>
        </div>
      </div>
    </div>
  );
}
