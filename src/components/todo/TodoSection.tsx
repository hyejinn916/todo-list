import { ItemListItem } from "@/types/item";
import TodoItem from "@/components/todo/TodoItem";

interface TodoSectionProps {
  title: "TO DO" | "DONE"; 
  items: ItemListItem[];
  emptyImageSrc: string;
  emptyMessage: string;
  emptyImageAlt: string;
  emptyText: React.ReactNode;
  onToggleComplete: (item: ItemListItem) => void;
  className?: string;
}

export default function TodoSection({
  title,
  items,
  emptyImageSrc,
  emptyImageAlt,
  emptyText,
  onToggleComplete,
  className = "",
}: TodoSectionProps) {
  const labelSrc = title === "TO DO" ? "/todo.svg" : "/done.svg";
  
  return (
    <section className={className}>
      <img
        src={labelSrc}
        alt={title}
        className="mb-4 h-8 w-auto"
      />

      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center pt-10">
          <img
            src={emptyImageSrc}
            alt={emptyImageAlt}
            className="mb-4 h-32 w-auto"
          />

          <p className="text-center text-sm font-normal leading-5 text-[#94A3B8]">
            {emptyText}
          </p>
        </div>
      ) : (

        <ul className="flex flex-col gap-3">
          {items.map((item) => (
            <TodoItem
              key={item.id}
              item={item}
              onToggleComplete={onToggleComplete}
              href={`/items/${item.id}`}
            />
          ))}
        </ul>
      )}
    </section>
  );
}