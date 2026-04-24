import Link from "next/link";
import { ItemListItem } from "@/types/item";

interface TodoItemProps {
  item: ItemListItem;
  onToggleComplete: (item: ItemListItem) => void;
  href?: string;
  underlineName?: boolean;
  size?: "default" | "large";
}

export default function TodoItem({
  item,
  onToggleComplete,
  href,
  underlineName = false,
  size = "default",
}: TodoItemProps) {
  const isLarge = size === "large"

  return (
<li
  className={`
    flex items-center gap-3
    rounded-full border-[3px] border-[#0F172A]
    px-4 py-3
    ${item.isCompleted ? "bg-[#EDE9FE]" : "bg-white"}
    ${isLarge ? "h-[64px] px-5" : "min-h-[56px] px-4 py-3"}
  `}
>
  <button
    type="button"
    onClick={() => onToggleComplete(item)}
    className={`${isLarge ? "h-8 w-8" : "h-7 w-7"} shrink-0`}
  >
    <img
      src={item.isCompleted ? "/ic-check-done.svg" : "/ic-check-empty.svg"}
      alt={item.isCompleted ? "완료" : "미완료"}
      className="h-full w-full"
    />
  </button>

{href ? (
        <Link
          href={href}
          className={`
            text-[#0F172A] no-underline
            ${isLarge ? "text-base font-bold" : "text-base font-medium"}
            ${underlineName ? "underline underline-offset-4" : ""}
          `}
        >
          {item.name}
        </Link>
      ) : (
        <span
          className={`
            text-[#0F172A]
            ${isLarge ? "text-base font-bold" : "text-base font-medium"}
            ${underlineName ? "underline underline-offset-4" : ""}
          `}
        >
          {item.name}
        </span>
      )}
</li>
  );
}