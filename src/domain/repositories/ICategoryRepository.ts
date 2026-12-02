import type { Category } from '../entities/Category';
import type { PaginatedResponse } from '../../core/types/common.types';

export interface CategoryFilters {
  page?:      number;
  limit?:     number;
  status?:    string;
  parent_no?: number | null;
  search?:    string;
}

export interface CreateCategoryPayload {
  category_name: string;
  slug:          string;
  details?:      string;
  parent_id?:    string | null;
}

export interface UpdateCategoryPayload {
  category_name?: string;
  slug?:          string;
  details?:       string;
  parent_id?:     string | null;
}

export interface ICategoryRepository {
  getAll(filters?: CategoryFilters): Promise<PaginatedResponse<Category>>;
  getById(id: string): Promise<Category>;
  create(payload: CreateCategoryPayload): Promise<Category>;
  update(id: string, payload: UpdateCategoryPayload): Promise<Category>;
  uploadImage(id: string, file: File): Promise<Category>;
  delete(id: string): Promise<void>;
}