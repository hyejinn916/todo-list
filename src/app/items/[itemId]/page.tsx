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
import { Item } from "@/types/item";
import {
  isValidEnglishFileName,
  isValidFileSize,
} from "@/utils/file";
import Button from "@/components/common/Button";
import Input from "@/components/common/Input";
import TextArea from "@/components/common/TextArea";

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

  return (
    <main className="min-h-screen bg-[#F8FAFC] py-8">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4"></div>
        <div>
          <img src="/large.svg" alt="logo" className="h-10 w-auto" />
        </div>

      <div style={{ marginBottom: "16px" }}>
        <p>
          <strong>ID:</strong> {itemId}
        </p>
      </div>

      <div style={{ marginBottom: "16px" }}>
        <label>
          <strong>이름</strong>
        </label>
        <br />
        <Input
          value={name}
          onChange={setName}
          placeholder="할 일 이름을 입력하세요"
        />
      </div>

      <div style={{ marginBottom: "16px" }}>
        <label>
          <strong>상태</strong>
        </label>
        <br />
        <Button onClick={() => setIsCompleted((prev) => !prev)}>
          {isCompleted ? "✅ 완료" : "진행 중"}
        </Button>
      </div>

      <div style={{ marginBottom: "16px" }}>
        <label>
          <strong>메모</strong>
        </label>
        <br />
        <TextArea
          value={memo}
          onChange={setMemo}
          rows={6}
          cols={40}
          placeholder="메모를 입력하세요"
        />
      </div>

      <div style={{ marginBottom: "16px" }}>
        <label>
          <strong>이미지</strong>
        </label>
        <br />

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          disabled={isUploading}
          style={{ display: "none" }}
        />

        {isUploading && <p>이미지 업로드 중...</p>}

        {imageUrl ? (
          <div style={{ marginTop: "12px" }}>
            <img
              src={imageUrl}
              alt="첨부 이미지"
              style={{ width: "200px", display: "block", marginBottom: "8px" }}
            />
            <Button
              onClick={() => fileInputRef.current?.click()}
              disabled={isUploading}
            >
              이미지 수정
            </Button>
          </div>
        ) : (
          <div style={{ marginTop: "12px" }}>
            <p>첨부된 이미지가 없습니다.</p>
            <Button
              onClick={() => fileInputRef.current?.click()}
              disabled={isUploading}
            >
              이미지 추가
            </Button>
          </div>
        )}
      </div>

      <div style={{ display: "flex", gap: "8px", marginBottom: "16px" }}>
        <Button
          onClick={handleSave}
          disabled={isSaving || isUploading || isDeleting}
        >
          {isSaving ? "저장 중..." : "수정 완료"}
        </Button>

        <Button
          onClick={handleDelete}
          disabled={isSaving || isUploading || isDeleting}
        >
          {isDeleting ? "삭제 중..." : "삭제하기"}
        </Button>
      </div>
 
      <div>
        <Link href="/">목록으로 돌아가기</Link>
      </div>
    </main>
  );
}