export interface CreateItemRequest {
  name: string;
}

export interface Item {
  id: number;
  tenantId: string;
  name: string;
  memo: string;
  imageUrl: string;
  isCompleted: boolean;
}

export interface ItemListItem {
  id: number;
  name: string;
  isCompleted: boolean;
}

export interface UpdateItemRequest {
  name: string;
  memo?: string;
  imageUrl?: string;
  isCompleted: boolean;
}

export interface UploadImageResponse {
  url: string;
}