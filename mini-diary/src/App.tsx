import { useState } from "react";
import { useDiaries } from "../hooks/useDiaries";
import { DiaryCard } from "../components/DiaryCard";
import { DiaryForm } from "../components/DiaryForm";
import { DiaryDetail } from "../components/DiaryDetail";
import type { Diary } from "../types/dairy";
import "./App.css";

function App() {
  //  데이터 상태: useDiaries 훅에서 가져온다.
  const { diaries, addDiary } = useDiaries();

  // UI 상태: 어떤 모달이 열려있는지.
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedDiary, setSelectedDiary] = useState<Diary | null>(null);

  // 최신 일기가 위로 오도록 날짜 내림차순 정렬
  const sortedDiaries = [...diaries].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <main className="app">
      <header className="app-header">
        <h1>📔 나의 일기</h1>
        <button className="btn-new" onClick={() => setIsFormOpen(true)}>
          새 일기 쓰기
        </button>
      </header>

      {/* 일기가 없을 때 빈 상태 표시 */}
      {sortedDiaries.length === 0 ? (
        <div className="empty-state">
          <p>아직 작성된 일기가 없어요.</p>
          <p>오늘 하루를 기록해보세요!</p>
        </div>
      ) : (
        <div className="card-flex">
          {sortedDiaries.map((d) => (
            <DiaryCard key={d.id} diary={d} onClick={setSelectedDiary} />
          ))}
        </div>
      )}

      {/* 다이어리 작성 모달 */}
      <DiaryForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSave={addDiary}
      />

      {/* 다이어리 상세보기 모달 */}
      <DiaryDetail
        diary={selectedDiary}
        onClose={() => setSelectedDiary(null)}
      />
    </main>
  );
}

export default App;
