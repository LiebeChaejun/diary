import { useState } from "react";
import { useDiaries } from "../hooks/useDiaries";
import { DiaryCard } from "../components/DiaryCard";
import { DiaryForm } from "../components/DiaryForm";
import { DiaryDetail } from "../components/DiaryDetail";
import type { Diary } from "../types/dairy";

function App() {
  const { diaries, addDiary } = useDiaries();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedDiary, setSelectedDiary] = useState<Diary | null>(null);

  const sorted = [...diaries].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <main>
      <header>
        <h1>📔 나의 일기</h1>
        <button onClick={() => setIsFormOpen(true)}>새 일기 쓰기</button>
      </header>

      <div className="card-flex">
        {sorted.map((d) => (
          <DiaryCard key={d.id} diary={d} onClick={setSelectedDiary} />
        ))}
      </div>
      <DiaryForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSave={addDiary}
      />
      <DiaryDetail
        diary={selectedDiary}
        onClose={() => setSelectedDiary(null)}
      />
    </main>
  );
}

export default App;
