"use client";

import { useEffect, useState } from "react";
import { createItem, getItems, updateItem } from "@/lib/api/items";
import { ItemListItem } from "@/types/item";
import TodoInputBar from "@/components/todo/TodoInputBar";
import TodoSection from "@/components/todo/TodoSection";

export default function HomePage() {
  const [name, setName] = useState("");
  const [items, setItems] = useState<ItemListItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadItems = async () => {
    try {
      const data = await getItems(1,100);
      setItems(data);
    } catch (error) {
      console.error(error);
      alert("목록 조회에 실패했습니다.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadItems();
  }, []);

  const handleAddItem = async () => {
    const trimmedName = name.trim();

    if (!trimmedName) {
      alert("할 일을 입력해주세요.");
      return;
    }

    try {
      await createItem({ name: trimmedName });
      alert("항목이 등록되었습니다.");
      setName("");
      await loadItems();
    } catch (error) {
      console.error(error);
      alert("항목 등록에 실패했습니다.");
    }
  };

  const handleKeyDown = async (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      await handleAddItem();
    }
  };

  const handleToggleComplete = async (item: ItemListItem) => {
    try {
      await updateItem(item.id, {
        name: item.name,
        isCompleted: !item.isCompleted,
      });
      await loadItems();
    } catch (error) {
      console.error(error);
      alert("할 일 상태 변경에 실패했습니다.");
    }
  };

  const todoItems = items.filter((item) => !item.isCompleted);
  const completedItems = items.filter((item) => item.isCompleted);

  // 전체가 비어있는지 여부 확인용 => 버튼 색상 결정 시 사용
  const isEmpty = items.length === 0;

  return (
    <main className="min-h-screen bg-[#F8FAFC] py-8">
      <div className="mx-auto w-full max-w-5xl px-4">

        {/* 로고 */}
        <div className="mb-8">
          <img src="/large.svg" alt="logo" className="h-10 w-auto" />
        </div>

        {/* 입력 영역 */}
        <div className="mb-10">
          <TodoInputBar
            value={name}
            onChange={setName}
            onKeyDown={handleKeyDown}
            onAdd={handleAddItem}
            //할 일 하나도 없을 때-> addPrimary(보라색 버튼), 있을 때-> addDefault(회색 버튼)
            buttonVariant={isEmpty ? "addPrimary" : "addDefault"}
          />
        </div>


      {isLoading ? (
        <p className="text-base text-[#64748B]">불러오는 중...</p>
      ) : (
        <div className="grid gap-8 md:grid-cols-2">
          <TodoSection
            title="TO DO"
            items={todoItems}
              emptyImageSrc="/todo-emptyLarge.svg"
              emptyImageAlt="todo empty"
              emptyText={
                <>
                  할 일이 없어요.
                  <br />
                  TODO를 새롭게 추가해주세요!
                </>
              }
            onToggleComplete={handleToggleComplete}
          />

          <TodoSection
            title="DONE"
            items={completedItems}
            emptyImageSrc="/done-emptyLarge.svg"
              emptyImageAlt="done empty"
              emptyText={
                <>
                  아직 다 한 일이 없어요.
                  <br />
                  해야 할 일을 체크해보세요!
                </>
              }
            onToggleComplete={handleToggleComplete}
          />
        </div>
      )}
      </div>
    </main>
  );
}