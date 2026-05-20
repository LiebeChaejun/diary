import React from "react";
import { useState, useEffect } from "react";
import type { Emotion } from "../types/dairy";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: { title: string; content: string; emotion: Emotion }) => void;
}

export function DairyForm({ isOpen, onClose, onSave }: Props) {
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

  if (!isOpen) return null; // 닫혀 있으면 아예 렌더링 안함

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        {/* {제목, 감정 선택, 내용 입력 UI} */}
        <button onClick={handleSave}>저장</button>
      </div>
    </div>
  );
}
