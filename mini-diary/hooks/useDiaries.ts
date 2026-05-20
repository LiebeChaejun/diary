// localStorage 읽기 / 쓰기 로직을 커스텀 훅으로 분리한다. App.tsx가 깔끔해지고, 나중에 로직을 바꿀때 한 곳만 수정하면 된다.

import { useState } from "react";
import type { Diary } from "../types/dairy";

const STORAGE_KEY = "mini-diary";

function load(): Diary[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (error) {
    return [];
  }
}

function save(diaries: Diary[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(diaries));
}

export function useDiaries() {
  const [diaries, setDiaries] = useState<Diary[]>(load); // 첫 렌더 1회에만 실행

  const addDiary = (entry: Omit<Diary, "id" | "date">) => {
    const next = [
      ...diaries,
      { ...entry, id: crypto.randomUUID(), date: new Date().toISOString() },
    ];

    setDiaries(next);
    save(next);
  };

  return { diaries, addDiary };
}
