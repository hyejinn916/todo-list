import { CreateItemRequest, 
          Item, 
          ItemListItem, 
          UpdateItemRequest, 
          UploadImageResponse,
        } from "@/types/item";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
const TENANT_ID = process.env.NEXT_PUBLIC_TENANT_ID;

export async function createItem(payload: CreateItemRequest): Promise<Item> {
  const response = await fetch(`${BASE_URL}/${TENANT_ID}/items`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error("항목 등록에 실패했습니다.");
  }

  return response.json();
}

export async function getItems(
  page: number = 1,
  pageSize: number = 10
): Promise<ItemListItem[]> {
  const response = await fetch(
    `${BASE_URL}/${TENANT_ID}/items?page=${page}&pageSize=${pageSize}`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error("항목 목록 조회에 실패했습니다.");
  }

  return response.json();
}

export async function getItem(itemId: number): Promise<Item> {
  const response = await fetch(`${BASE_URL}/${TENANT_ID}/items/${itemId}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("항목 상세 조회에 실패했습니다.");
  }

  return response.json();
}

export async function updateItem(
  itemId: number,
  payload: UpdateItemRequest
): Promise<Item> {
  const response = await fetch(`${BASE_URL}/${TENANT_ID}/items/${itemId}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error("항목 수정에 실패했습니다.");
  }

  return response.json();
}

export async function uploadImage(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("image", file);

  const response = await fetch(`${BASE_URL}/${TENANT_ID}/images/upload`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error("이미지 업로드에 실패했습니다.");
  }

  const data: UploadImageResponse = await response.json();
  return data.url;
}

export async function deleteItem(itemId: number): Promise<void> {
  const response = await fetch(`${BASE_URL}/${TENANT_ID}/items/${itemId}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("항목 삭제에 실패했습니다.");
  }
}

