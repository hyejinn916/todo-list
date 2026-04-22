import Input from "@/components/common/Input";
import Button from "@/components/common/Button";

interface TodoInputBarProps {
  value: string;
  onChange: (value: string) => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  onAdd: () => void | Promise<void>;
  buttonVariant: "addPrimary" | "addDefault";
}

export default function TodoInputBar({
  value,
  onChange,
  onKeyDown,
  onAdd,
  buttonVariant,
}: TodoInputBarProps) {
  return (
    <div className="flex w-full items-center gap-3">
      <Input
        value={value}
        onChange={onChange}
        onKeyDown={onKeyDown}
        placeholder="할 일을 입력해주세요"
        className="flex-1"
      />
    <Button
        variant={buttonVariant}
        onClick={() => {
          void onAdd();
        }}
        className="shrink-0 min-w-[120px]"
      >
        + 추가하기
      </Button>
    </div>
  );
}