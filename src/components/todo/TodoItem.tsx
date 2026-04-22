import Link from "next/link";
import Button from "@/components/common/Button";
import { ItemListItem } from "@/types/item";

interface TodoItemProps {
  item: ItemListItem;
  onToggleComplete: (item: ItemListItem) => void;
}

export default function TodoItem({
  item,
  onToggleComplete,
}: TodoItemProps) {
  return (
<li
  className={`
    flex items-center gap-3
    rounded-full border-[3px] border-[#0F172A]
    px-4 py-3
    ${item.isCompleted ? "bg-[#EDE9FE]" : "bg-white"}
  `}
>
  <button
    onClick={() => onToggleComplete(item)}
    className="flex h-6 w-6 items-center justify-center rounded-full border border-black"
  >
    {item.isCompleted && "✓"}
  </button>

  <Link
    href={`/items/${item.id}`}
    className="font-medium text-[#0F172A]"
  >
    {item.name}
  </Link>
</li>
  );
}