export type Emotion = "joy" | "sad" | "surprised" | "neutral" | "etc";

export interface Diary {
  id: string;
  title: string;
  content: string;
  emotion: Emotion;
  date: string; // ISO 8501 형식
}
