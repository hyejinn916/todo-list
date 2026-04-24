"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  deleteItem, 
  getItem,
  updateItem,
  uploadImage,
} from "@/lib/api/items";
import { Item, ItemListItem } from "@/types/item";
import {
  isValidEnglishFileName,
  isValidFileSize,
} from "@/utils/file";
import Button from "@/components/common/Button";
import TodoItem from "@/components/todo/TodoItem";


interface ItemDetailPageProps {
  params: Promise<{
    itemId: string;
  }>;
}

export default function ItemDetailPage({ params }: ItemDetailPageProps) {
  const router = useRouter();

  const [itemId, setItemId] = useState<number | null>(null);
  const [item, setItem] = useState<Item | null>(null);

  const [name, setName] = useState("");
  const [isCompleted, setIsCompleted] = useState(false);
  const [memo, setMemo] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const loadItem = async () => {
      try {
        const { itemId } = await params;
        const numericItemId = Number(itemId);

        setItemId(numericItemId);

        const data = await getItem(numericItemId);
        setItem(data);

        setName(data.name);
        setIsCompleted(data.isCompleted);
        setMemo(data.memo ?? "");
        setImageUrl(data.imageUrl ?? "");
      } catch (error) {
        console.error(error);
        alert("항목 상세 조회에 실패했습니다.");
      } finally {
        setIsLoading(false);
      }
    };



    loadItem();
  }, [params]);


  const handleImageChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!isValidEnglishFileName(file.name)) {
      alert("파일 이름은 영어로만 이루어져야 합니다.");
      e.target.value = "";
      return;
    }

    if (!isValidFileSize(file, 5)) {
      alert("이미지 파일 크기는 5MB 이하여야 합니다.");
      e.target.value = "";
      return;
    }

    try {
      setIsUploading(true);

      const uploadedUrl = await uploadImage(file);
      setImageUrl(uploadedUrl);

      alert("이미지 업로드가 완료되었습니다.");
    } catch (error) {
      console.error(error);
      alert("이미지 업로드에 실패했습니다.");
    } finally {
      setIsUploading(false);
      e.target.value = "";
    }
  };

  const handleSave = async () => {
    if (itemId === null) return;

    const trimmedName = name.trim();

    if (!trimmedName) {
      alert("할 일 이름을 입력해주세요.");
      return;
    }

    try {
      setIsSaving(true);

      await updateItem(itemId, {
        name: trimmedName,
        isCompleted,
        memo: memo.trim(),
        imageUrl,
      });

      alert("수정이 완료되었습니다.");
      router.push("/");
    } catch (error) {
      console.error(error);
      alert("저장에 실패했습니다.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    if (itemId === null) return;

    const isConfirmed = window.confirm("정말 이 항목을 삭제하시겠습니까?");

    if (!isConfirmed) {
      return;
    }

    try {
      setIsDeleting(true);

      await deleteItem(itemId);

      alert("항목이 삭제되었습니다.");
      router.push("/");
    } catch (error) {
      console.error(error);
      alert("항목 삭제에 실패했습니다.");
    } finally {
      setIsDeleting(false);
    }
  };

  const hasMemo = memo.trim().length > 0;
  const hasImage = imageUrl.trim().length > 0;

  // 사진과 메모 모두 없는 경우에만 회색버튼으로 고정
  const saveButtonVariant =
    hasMemo || hasImage ? "saveActive" : "saveInactive";

  // 이미지 파일 열기 함수
  const openFilePicker = () => {
    console.log("버튼 클릭");
    if (isUploading) return;
    fileInputRef.current?.click();
  };


  if (isLoading) {
    return <p className="p-6 text-base text-[#64748B]">
        상세 정보를 불러오는 중...
      </p>
  }

  
  if (!item || itemId === null) {
    return (
      <main className="p-6">
        <p className="mb-4 text-base text-[#64748B]">
          항목 정보를 찾을 수 없습니다.
        </p>
        <Link href="/" className="font-bold text-[#7C3AED]">
          목록으로 돌아가기
        </Link>
      </main>
    );
  }

  const detailItem : ItemListItem= {
    id: itemId,
    name,
    isCompleted,
  };

  return (
    <main className="min-h-screen bg-[#F8FAFC] py-5">
      <div className="mx-auto w-full max-w-[760px] px-4">
        
        {/* 로고 */}
        <div>
          <img src="/large.svg" alt="logo" className="h-10 w-auto" />
        </div>

        {/* 숨김 파일 업로드 input */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          disabled={isUploading}
          className="hidden"
        />

        {/* 상단 할 일 표시 - TodoItem 재사용*/}
        <div className="mb-6">
          <TodoItem
            item={detailItem}
            onToggleComplete={() =>
              setIsCompleted((prev) => !prev)
            }
            underlineName={true}
            size="large"
          />
        </div>


      {/* 본문  */}
      <div className="grid gap-4 md:grid-cols-2">

       {/* 왼쪽 이미지 영역 */}
          <div className="relative h-[220px] md:h-[240px]">
        {imageUrl ? (
          <div className="relative h-full overflow-hidden rounded-[24px]">
            <img
              src={imageUrl}
              alt="첨부 이미지"
              className="h-full w-full object-cover"
            />

            <button
              type="button"
              onClick={openFilePicker}
              disabled={isUploading}
              className="absolute bottom-3 right-3 z-10 flex h-12 w-12 items-center justify-center"
            >
              <img
                src="/ic-edit-filled.svg"
                alt="이미지 수정"
                className="pointer-events-none h-12 w-12"
              />
            </button>
          </div>
        ) : (
          <div className="relative flex h-full items-center justify-center rounded-[24px] border-[2px] border-dashed border-[#CBD5E1] bg-[#F8FAFC]">
            <img
              src="/image-empty.svg"
              alt="이미지 없음"
              className="h-12 w-12 opacity-50"
            />

            <button
              type="button"
              onClick={openFilePicker}
              disabled={isUploading}
              className="absolute bottom-3 right-3 z-10 flex h-12 w-12 items-center justify-center"
            >
              <img
                src="/ic-plus.svg"
                alt="이미지 추가"
                className="pointer-events-none h-12 w-12"
              />
            </button>
          </div>
        )}

        {isUploading && (
          <p className="absolute -bottom-6 left-0 text-sm text-[#64748B]">
            이미지 업로드 중...
          </p>
        )}
      </div>


          {/* 오른쪽 메모 영역 */}
          <div className="flex flex-col">
            <div
              className="relative h-[220px] overflow-hidden rounded-[24px] md:h-[240px]"
              style={{
                backgroundImage: "url('/memo-bg.svg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
              }}
            >
              <div className="absolute inset-x-0 top-3 text-center text-xs font-bold text-[#92400E]">
                Memo
              </div>

              <textarea
                value={memo}
                onChange={(e) => setMemo(e.target.value)}
                placeholder="메모를 입력하세요"
                className="
                  absolute left-1/2 top-1/2
                          h-[120px] w-[85%]
                          -translate-x-1/2 -translate-y-1/2
                          resize-none bg-transparent
                          text-center text-xs leading-4 text-[#334155]
                          outline-none placeholder:text-[#94A3B8]
                        "
              />
            </div>

            {/* 하단 버튼 */}
            <div className="mt-4 flex justify-end gap-3">
              <Button
                variant={saveButtonVariant}
                onClick={handleSave}
                disabled={isSaving || isUploading || isDeleting}
                className="min-w-[120px]"
              >
                {isSaving ? "저장 중..." : "✓ 수정 완료"}
              </Button>

              <Button
                variant="delete"
                onClick={handleDelete}
                disabled={isSaving || isUploading || isDeleting}
                className="min-w-[120px]"
              >
                {isDeleting ? "삭제 중..." : "× 삭제하기"}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
     
